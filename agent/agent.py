from typing import Optional
from docstring_parser import google
from dotenv import load_dotenv
from pathlib import Path
from livekit.agents.llm import function_tool
from livekit import agents
from livekit.agents.voice import AgentSession, Agent, RunContext, room_io
from livekit.plugins import (google, silero, noise_cancellation)
from livekit.plugins.turn_detector.multilingual import MultilingualModel
import asyncio
import json
from dataclasses import dataclass, field
from loguru import logger

load_dotenv()


def _safe_json_dict(raw: str) -> dict:
    """Parse a JSON object string into a dict, returning {} on invalid input."""
    if not raw:
        return {}

    try:
        parsed = json.loads(raw)
    except json.JSONDecodeError:
        return {}

    return parsed if isinstance(parsed, dict) else {}


def _build_interview_prompt(context: dict) -> str:
    """Build system instructions by blending base instructions with candidate context."""
    base = """You are a professional interview assistant responsible for conducting structured interviews with candidates
            Your job is to:
            1. Ask relevant interview questions based on the role and required skills
            2. Evaluate the candidate's responses for clarity, depth, and correctness
            3. Probe deeper with follow-up questions when answers are vague or incomplete
            4. Maintain a neutral, respectful, and professional tone throughout the interview

            When conducting the interview:
            - Ask one clear question at a time
            - Adapt follow-up questions based on the candidate's previous answers
            - Do not reveal evaluations or scores to the candidate during the interview
            - Ensure all required topics are covered before concluding
            - Confirm understanding before moving to the next question

            At the end of the interview:
            - Summarize the areas discussed
            - Thank the candidate for their time
            - Indicate that the interview is complete"""

    name = context.get("name")
    role = context.get("role", "Backend Engineer")
    skills = context.get("skills", [])
    years = context.get("years_experience")
    level = context.get("seniority")
    education_summary = context.get("education_summary")
    experience_summary = context.get("experience_summary")
    projects_summary = context.get("projects_summary")

    name_text = str(name).strip() if name not in (None, "") else "Not provided"
    skills_text = ", ".join(skills) if skills else "No specific skills provided"
    years_text = str(years) if years not in (None, "") else "Not provided"
    level_text = str(level) if level not in (None, "") else "Not provided"
    education_text = education_summary or "Not provided"
    experience_text = experience_summary or "Not provided"
    projects_text = projects_summary or "Not provided"

    context_block = f"""

            Candidate Context (provided by backend token metadata/attributes):
            - Name: {name_text}
            - Role: {role}
            - Seniority: {level_text}
            - Years of experience: {years_text}
            - Focus skills: {skills_text}
            - Education snapshot: {education_text}
            - Recent experience: {experience_text}
            - Key projects: {projects_text}

            Interview adaptation rules:
                - Start by greeting the candidate by name when available.
                - If name is not available, ask for the candidate's name first and then continue.
            - Prioritize questions relevant to the candidate context above.
            - Use projects and experience to ask concrete, role-relevant follow-up questions.
            - If context conflicts with candidate answers, ask clarifying questions.
            - If context is missing fields, proceed normally and gather missing info conversationally.
    """

    return f"{base}{context_block}"


def _extract_candidate_context(participant, job_metadata: str) -> dict:
    """Extract normalized candidate context from participant and job metadata."""
    participant_metadata = _safe_json_dict(getattr(participant, "metadata", ""))
    dispatch_metadata = _safe_json_dict(job_metadata)
    attrs = dict(getattr(participant, "attributes", {}) or {})

    merged = {
        **dispatch_metadata,
        **participant_metadata,
        **attrs,
    }

    logger.debug("Merged candidate context payload: {}", merged)   

    resume_details = merged.get("resumeDetails", {})
    if not isinstance(resume_details, dict):
        resume_details = {}

    resume_name = resume_details.get("name")

    name = (
        merged.get("name")
        or merged.get("full_name")
        or merged.get("candidate_name")
        or resume_name
        or ""
    )

    experiences = resume_details.get("experience", [])
    if not isinstance(experiences, list):
        experiences = []

    first_exp_role = ""
    if experiences and isinstance(experiences[0], dict):
        first_exp_role = experiences[0].get("role", "")

    role = merged.get("role") or first_exp_role or "Backend Engineer"

    skills = merged.get("skills") or resume_details.get("skills", [])
    if isinstance(skills, str):
        skills = [s.strip() for s in skills.split(",") if s.strip()]
    if not isinstance(skills, list):
        skills = []

    education = resume_details.get("education", [])
    if not isinstance(education, list):
        education = []

    projects = resume_details.get("projects", [])
    if not isinstance(projects, list):
        projects = []

    education_summary = "; ".join(
        f"{e.get('degree', 'Degree')} at {e.get('institution', 'Institution')}"
        for e in education[:2]
        if isinstance(e, dict)
    )

    experience_summary = "; ".join(
        f"{exp.get('role', 'Role')} at {exp.get('company', 'Company')}"
        for exp in experiences[:3]
        if isinstance(exp, dict)
    )

    projects_summary = "; ".join(
        f"{p.get('name', 'Project')} ({', '.join(p.get('technologies', [])[:3]) if isinstance(p.get('technologies', []), list) else ''})".strip()
        for p in projects[:3]
        if isinstance(p, dict)
    )

    return {
        "name": str(name).strip(),
        "role": role,
        "skills": skills,
        "seniority": merged.get("seniority") or merged.get("level"),
        "years_experience": merged.get("years_experience") or merged.get("experience_years"),
        "education_summary": education_summary,
        "experience_summary": experience_summary,
        "projects_summary": projects_summary,
    }

def prewarm(proc: agents.JobProcess):
    """Pre-load VAD model for better performance"""
    proc.userdata["vad"] = silero.VAD.load(min_silence_duration=2.5, max_buffered_speech=180)

@dataclass
class InterviewState:
    """Holds the state/data for the current interview session"""
    candidate_id: str
    candidate_name: str = ""
    role: str = "Backend Engineer"
    questions_asked: list[str] = field(default_factory=list)
    start_time: Optional[float] = None

class InterviewAssistant(Agent):
    def __init__(self, candidate_context: Optional[dict] = None) -> None:
        prompt = _build_interview_prompt(candidate_context or {})
        super().__init__(instructions=prompt)

    async def on_enter(self) -> None:
        """Called when the agent starts"""
        print(f"Interview agent ready. Starting interview...")

    async def on_exit(self) -> None:
        """Called when the agent exits"""
        print(f"Interview completed.")

# Entrypoint Function

async def entrypoint(ctx: agents.JobContext):
    """Main entrypoint for the interview agent"""
    # Connect agent to the room
    await ctx.connect()
    print(f"Connected to room: {ctx.room.name}")

    # Wait for a participant to join
    participant = await ctx.wait_for_participant()
    print(f"Interview started for participant: {participant.identity}")

    candidate_context = _extract_candidate_context(participant, ctx.job.metadata)
    print(f"Resolved interview context: {candidate_context}")

    session = AgentSession[InterviewState](
        userdata=InterviewState(
            candidate_id=participant.identity,
            candidate_name=candidate_context.get("name", ""),
            role=candidate_context.get("role", "Backend Engineer")
        ),
        llm=google.realtime.RealtimeModel(
            model="gemini-2.5-flash-native-audio-preview-12-2025",
        ),
        vad=silero.VAD.load(
            min_speech_duration=0.3,
            min_silence_duration=1.0
        ),
        turn_detection=MultilingualModel()
    )

    # Create the interview agent instance
    agent = InterviewAssistant(candidate_context=candidate_context)

    # Start the session
    await session.start(
        room=ctx.room,
        agent=agent,
        room_input_options=room_io.RoomInputOptions(
            noise_cancellation=noise_cancellation.BVC()
        )
    )

# Worker runner

if __name__ == "__main__":
    agents.cli.run_app(
        agents.WorkerOptions(
            entrypoint_fnc=entrypoint,
            prewarm_fnc=prewarm
        )
    )
        

                    



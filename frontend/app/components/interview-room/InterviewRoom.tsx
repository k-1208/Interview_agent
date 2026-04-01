"use client";

import { useVoiceAssistant, useRoomContext } from "@livekit/components-react";
import { AgentAudioVisualizerAura } from "@/components/agent-audio-visualizer-aura";
import { Mic, MicOff, MonitorUp, PhoneOff, Sparkles } from "lucide-react";
import { useState, useCallback } from "react";
import { Track } from "livekit-client";

interface InterviewRoomContentProps {
  jobTitle: string;
  campaignName: string;
}

export function InterviewRoomContent({
  jobTitle,
  campaignName,
}: InterviewRoomContentProps) {
  const { audioTrack, state } = useVoiceAssistant();
  const room = useRoomContext();
  const [isMicEnabled, setIsMicEnabled] = useState(true);
  const [isScreenSharing, setIsScreenSharing] = useState(false);

  const toggleMic = useCallback(async () => {
    const localParticipant = room.localParticipant;
    if (isMicEnabled) {
      await localParticipant.setMicrophoneEnabled(false);
    } else {
      await localParticipant.setMicrophoneEnabled(true);
    }
    setIsMicEnabled(!isMicEnabled);
  }, [room, isMicEnabled]);

  const toggleScreenShare = useCallback(async () => {
    const localParticipant = room.localParticipant;
    if (isScreenSharing) {
      await localParticipant.setScreenShareEnabled(false);
    } else {
      await localParticipant.setScreenShareEnabled(true);
    }
    setIsScreenSharing(!isScreenSharing);
  }, [room, isScreenSharing]);

  const handleDisconnect = useCallback(() => {
    room.disconnect();
  }, [room]);

  // Get state label for display
  const getStateLabel = () => {
    switch (state) {
      case "connecting":
      case "initializing":
        return "Connecting...";
      case "listening":
        return "Listening";
      case "thinking":
        return "Thinking...";
      case "speaking":
        return "Speaking";
      default:
        return "Ready";
    }
  };

  return (
    <div className="h-full flex flex-col overflow-hidden">
      {/* Header */}
      <div className="bg-[#1a1a1a] border-b border-gray-700 px-6 py-3 flex-shrink-0">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 bg-purple-500/10 border border-purple-500/20 rounded-lg flex items-center justify-center">
              <Sparkles size={18} className="text-purple-400" />
            </div>
            <div>
              <h2 className="text-gray-100 text-sm font-medium">{jobTitle}</h2>
              <p className="text-gray-500 text-xs">{campaignName}</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <span className="flex items-center gap-1.5 bg-green-500/10 border border-green-500/20 px-2.5 py-1 rounded-full">
              <span className="w-1.5 h-1.5 bg-green-400 rounded-full animate-pulse"></span>
              <span className="text-xs text-green-400">Live</span>
            </span>
            <span className="bg-purple-500/10 border border-purple-500/20 px-2.5 py-1 rounded-full text-xs text-purple-400">
              {getStateLabel()}
            </span>
          </div>
        </div>
      </div>

      {/* Main Content - Audio Visualizer */}
      <div className="flex-1 flex items-center justify-center bg-[#0f0f0f] min-h-0">
        <div className="text-center">
          <AgentAudioVisualizerAura
            size="xl"
            state={state}
            color="#a855f7"
            colorShift={0.15}
            themeMode="dark"
            audioTrack={audioTrack}
            className="mx-auto mb-4"
          />
          <h3 className="text-lg font-medium text-gray-100 mb-1">
            Interview in Progress
          </h3>
          <p className="text-xs text-gray-500">
            Speak clearly and take your time with each answer
          </p>
        </div>
      </div>

      {/* Footer Controls */}
      <div className="bg-[#1a1a1a] border-t border-gray-700 py-3 px-4 flex-shrink-0">
        <div className="flex items-center justify-center gap-2">
          {/* Microphone Button */}
          <button
            onClick={toggleMic}
            className={`flex items-center gap-2 px-3 py-2 rounded-lg text-xs font-medium transition-all ${
              isMicEnabled
                ? "bg-gray-700 hover:bg-gray-600 text-white"
                : "bg-red-500/20 border border-red-500/30 text-red-400 hover:bg-red-500/30"
            }`}
          >
            {isMicEnabled ? <Mic size={16} /> : <MicOff size={16} />}
            <span>Microphone</span>
          </button>

          {/* Screen Share Button */}
          <button
            onClick={toggleScreenShare}
            className={`flex items-center gap-2 px-3 py-2 rounded-lg text-xs font-medium transition-all ${
              isScreenSharing
                ? "bg-blue-500/20 border border-blue-500/30 text-blue-400 hover:bg-blue-500/30"
                : "bg-gray-700 hover:bg-gray-600 text-white"
            }`}
          >
            <MonitorUp size={16} />
            <span>Share Screen</span>
          </button>

          {/* Leave Button */}
          <button
            onClick={handleDisconnect}
            className="flex items-center gap-2 px-3 py-2 bg-red-500/10 border border-red-500/30 text-red-400 hover:bg-red-500/20 rounded-lg text-xs font-medium transition-all"
          >
            <PhoneOff size={16} />
            <span>Leave</span>
          </button>
        </div>
      </div>
    </div>
  );
}

const API_BASE_URL =
	process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:4000";

const getErrorMessage = async (response: Response, fallback: string) => {
	try {
		const data = await response.json();
		return data.error || data.message || fallback;
	} catch {
		return fallback;
	}
};

export const resolveInterviewToken = async (
	token: string,
) => {
	if (!token) {
		throw new Error("Interview token is required");
	}

	const response = await fetch(
		`${API_BASE_URL}/api/interviews/resolve-token/${token}`,
		{
			method: "POST",
			headers: {
				"Content-Type": "application/json",
			},
		},
	);

	if (!response.ok) {
		const fallback =
			response.status === 404
				? "Invalid interview link"
				: response.status === 410
					? "Interview link expired"
					: "Failed to resolve interview token";
		throw new Error(await getErrorMessage(response, fallback));
	}

	return response.json();
};

export const createLivekitToken = async (
	payload: {
		interviewDetails?: {
			candidateId?: string;
			campaignId?: string;
		};
		roomName?: string;
		resumeDetails?: unknown;
		[key: string]: unknown;
	},
) => {
	if (!payload?.interviewDetails?.candidateId || !payload?.interviewDetails?.campaignId) {
		throw new Error(
			"interviewDetails with candidateId and campaignId is required",
		);
	}

	const response = await fetch(`${API_BASE_URL}/api/interviews/livekit-token`, {
		method: "POST",
		headers: {
			"Content-Type": "application/json",
		},
		body: JSON.stringify(payload),
	});

	if (!response.ok) {
		throw new Error(
			await getErrorMessage(response, "Failed to create LiveKit access token"),
		);
	}

	return response.json();
};

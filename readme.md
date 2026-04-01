

This is a recruiter workflow platform for creating hiring campaigns, managing candidates and resumes, and running LiveKit-based interview sessions with an AI agent.

## Project Layout

- `frontend`: Next.js application
- `backend`: Express + Prisma API
- `agent`: LiveKit-based Python interview agent

## Prerequisites

- Node.js 20+ and npm
- Python 3.11+ and pip
- A MariaDB/MySQL database
- LiveKit credentials
- Google API key for the agent and LLM features
- SMTP credentials if you want email delivery enabled

## 1) Frontend setup

Install dependencies and start the web app:

```bash
cd frontend
npm install
npm run dev
```

Default development URL:

- `http://localhost:3000`

## 2) Backend setup

Install dependencies:

```bash
cd backend
npm install
```

Create a `.env` file in `backend/` with the following sample values:

```env
PORT=4000
DATABASE_HOST=localhost
DATABASE_USER=root
DATABASE_PASSWORD=your_database_password
DATABASE_NAME=your_database_name

FRONTEND_URL=http://localhost:3000

LIVEKIT_URL=wss://your-livekit-url
LIVEKIT_API_KEY=your_livekit_api_key
LIVEKIT_API_SECRET=your_livekit_api_secret

GOOGLE_API_KEY=your_google_api_key

SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your_smtp_user
SMTP_PASS=your_smtp_password
SMTP_FROM_EMAIL=your_from_email@example.com
```

Some frontend helpers also look for these public variables. You can set them in `frontend/.env.local` if needed:

```env
NEXT_PUBLIC_API_BASE_URL=http://localhost:4000
NEXT_PUBLIC_API_URL=http://localhost:4000
NEXT_PUBLIC_BACKEND_API_URL=http://localhost:4000
```

Initialize Prisma and push the schema:

```bash
npx prisma generate
npx prisma db push
```

Start the backend:

```bash
npm run dev
```

Default backend URL:

- `http://localhost:4000`

## 3) Database init

The backend uses Prisma with a MySQL/MariaDB datasource. Run these commands from `backend/` after the environment variables are in place:

```bash
npx prisma generate
npx prisma db push
```

## 4) Agent setup

Install Python dependencies:

```bash
cd agent
pip install -r requirements.txt
```

Create a `.env` file in `agent/` with the required runtime values:

```env
LIVEKIT_URL=wss://your-livekit-url
LIVEKIT_API_KEY=your_livekit_api_key
LIVEKIT_API_SECRET=your_livekit_api_secret

GOOGLE_API_KEY=your_google_api_key
OPENAI_API_KEY=your_openai_api_key
OPENAI_ORG_ID=your_openai_org_id
OPENAI_PROJ_ID=your_openai_project_id
```

Download the required agent assets and VAD/model files:

```bash
python3 agent.py download-files
```

If your local script exposes a slightly different download subcommand, use that exact command name.

Start the agent in development mode:

```bash
python3 agent.py dev
```

## 5) Create the first user

After the backend is running, create a recruiter user by calling:

`POST http://localhost:4000/api/users/create`

Raw JSON payload:

```json
{
	"email": "epicboy1208@gmail.com",
	"password": "kugu1208",
	"name": "Kunal Gupta",
	"role": "recruiter",
	"companyName": "randomcompany"
}
```

Example with `curl`:

```bash
curl -X POST http://localhost:4000/api/users/create \
	-H "Content-Type: application/json" \
	-d '{
		"email": "epicboy1208@gmail.com",
		"password": "kugu1208",
		"name": "Kunal Gupta",
		"role": "recruiter",
		"companyName": "randomcompany"
	}'
```

Once the user exists, you can log in from the frontend and use the platform normally.

## 6) Recommended start order

1. Start the backend and make sure Prisma is synced.
2. Start the frontend.
3. Download agent assets and start the agent.
4. Create the first user and log in.

## Notes

- Backend server default port is `4000`.
- Frontend default port is `3000`.
- Keep secrets out of GitHub and use local `.env` files for private values.

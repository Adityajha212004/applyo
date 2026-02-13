# Applyo - AI Job Application Assistant

An intelligent platform that helps job seekers generate tailored resumes and cover letters using AI, while tracking all their job applications in one place.

## Features

- **Auth0 Authentication** - Secure login and user management
- **AI-Powered Resume Generation** - Generate tailored resumes using Google Gemini API
- **AI-Powered Cover Letter Generation** - Create compelling cover letters for specific positions
- **Job Application Tracking** - Track all applications with status updates
- **Individual Document Storage** - Save and manage generated resumes and cover letters
- **Beautiful UI** - Modern dark interface with shader effects on landing page

## Tech Stack

- **Frontend**: Next.js 16, React, TypeScript, Tailwind CSS
- **Backend**: Next.js API Routes, Server Actions
- **Authentication**: Auth0
- **Database**: Supabase (PostgreSQL with Row Level Security)
- **AI**: Google Gemini API via Vercel AI SDK
- **Visual Effects**: @paper-design/shaders-react (MeshGradient)

## Environment Variables

### Required Environment Variables

Add these to your `.env.local` file:

\`\`\`env
# Supabase
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key

# Auth0
NEXT_PUBLIC_AUTH0_DOMAIN=your_auth0_domain
NEXT_PUBLIC_AUTH0_CLIENT_ID=your_auth0_client_id
AUTH0_CLIENT_SECRET=your_auth0_client_secret
AUTH0_BASE_URL=http://localhost:3000

# Gemini API
GOOGLE_GENERATIVE_AI_API_KEY=your_gemini_api_key
\`\`\`

## Setup Instructions

### 1. Clone and Install

\`\`\`bash
npm install
# or
yarn install
\`\`\`

### 2. Setup Supabase

1. Create a new Supabase project
2. Run the SQL migration script in `scripts/001_create_tables.sql`:
   - Copy the SQL and execute it in Supabase SQL editor
   - This creates tables with RLS policies for security

3. Get your Supabase credentials:
   - `NEXT_PUBLIC_SUPABASE_URL` from Settings > API
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY` from Settings > API > anon

### 3. Setup Auth0

1. Create an Auth0 application
2. Configure your Auth0 application:
   - **Allowed Callback URLs**: `http://localhost:3000/api/auth/callback`
   - **Allowed Logout URLs**: `http://localhost:3000`
   - **Application Type**: Regular Web Application

3. Get your Auth0 credentials:
   - `NEXT_PUBLIC_AUTH0_DOMAIN`: Your Auth0 domain
   - `NEXT_PUBLIC_AUTH0_CLIENT_ID`: Your Application ID
   - `AUTH0_CLIENT_SECRET`: Your Client Secret

### 4. Setup Gemini API

1. Get your API key from [Google AI Studio](https://aistudio.google.com/app/apikey)
2. Add it as `GOOGLE_GENERATIVE_AI_API_KEY` to your environment

### 5. Run Development Server

\`\`\`bash
npm run dev
# or
yarn dev
\`\`\`

Open [http://localhost:3000](http://localhost:3000) to see the app.

## Project Structure

\`\`\`
app/
  ├── page.tsx                    # Landing page with shader effects
  ├── layout.tsx                  # Root layout with providers
  ├── dashboard/
  │   ├── page.tsx               # Main dashboard
  │   ├── resumes/page.tsx        # Saved resumes view
  │   └── cover-letters/page.tsx  # Saved cover letters view
  ├── api/
  │   └── auth/
  │       ├── login/route.ts
  │       ├── logout/route.ts
  │       └── callback/route.ts
  └── globals.css                # Global styles

components/
  ├── header.tsx                  # Navigation header
  ├── hero-content.tsx            # Hero section
  ├── shader-background.tsx       # Background shader effects
  ├── pulsing-circle.tsx          # Animated circle effect
  ├── dashboard-layout.tsx        # Dashboard wrapper
  ├── job-applications-section.tsx
  ├── application-card.tsx
  ├── new-application-modal.tsx
  ├── generator-section.tsx
  ├── resume-generator.tsx
  ├── cover-letter-generator.tsx
  ├── resume-card.tsx
  └── cover-letter-card.tsx

lib/
  ├── supabase/
  │   ├── client.ts               # Browser Supabase client
  │   └── server.ts               # Server Supabase client
  ├── auth0.ts                    # Auth0 configuration
  ├── auth-context.tsx            # Auth context provider
  └── gemini/
      └── client.ts               # Gemini API functions

scripts/
  └── 001_create_tables.sql       # Database setup script
\`\`\`

## Database Schema

### Tables

- **resumes** - User's saved resumes
- **cover_letters** - User's saved cover letters
- **job_applications** - Tracked job applications
- **user_profiles** - User profile information

All tables use Row Level Security (RLS) to ensure users can only access their own data.

## How It Works

### Authentication Flow
1. User clicks "Get Started" on landing page
2. Redirected to Auth0 login
3. Auth0 redirects back to callback endpoint
4. Session token stored in secure cookie
5. User directed to dashboard

### Resume Generation
1. User provides job description and background
2. Sends request to Gemini API via AI SDK
3. Generated resume displayed in preview
4. User can save to Supabase
5. Saved resume appears in "Saved Resumes" section

### Job Application Tracking
1. User adds new job application
2. Application stored in Supabase with RLS
3. User can update status (applied, interviewed, rejected, accepted)
4. View all applications in dashboard

## Deployment

### Deploy to Vercel

1. Push code to GitHub
2. Connect repository to Vercel
3. Add environment variables in Vercel project settings
4. Deploy

### Update Auth0 Callback URL

After deploying to Vercel, update your Auth0 application:
- **Allowed Callback URLs**: `https://your-vercel-url.vercel.app/api/auth/callback`
- **Allowed Logout URLs**: `https://your-vercel-url.vercel.app`

## Security Notes

- All user data is protected with Row Level Security (RLS)
- Auth tokens are stored in httpOnly cookies
- API keys are environment variables (never exposed to client)
- User can only access their own data

## Contributing

Feel free to submit issues and enhancement requests!

## License

MIT License - see LICENSE file for details

# ApplyTrack

ApplyTrack is a student placement companion built with React, Express and MongoDB.

## Features in this update

- Student registration with profile details captured in the same flow.
- Login and logout with hashed passwords and signed JWT sessions.
- Account-specific applications and workspace records (server-side ownership checks).
- Editable student profile after registration.
- Interactive rule-based TrackBot for app guidance and placement workflow help.
- Account-saved Light/Dark appearance preference.
- Notification and privacy preferences, plus authenticated password change.
- My Applications stores application deadline, assessment date and interview date; Recruitment Timeline is generated automatically from these dates.

## Setup

1. Keep your existing `server/.env` file. Do not commit or share it.
2. Add a strong random `JWT_SECRET` value to `server/.env`:

   `JWT_SECRET=use-a-long-random-secret-value-here`

3. In a terminal:

   ```bash
   cd server
   npm install
   npm run dev
   ```

4. In a second terminal:

   ```bash
   cd client
   npm install
   npm run dev
   ```

5. Open `http://localhost:5173` and create a new account.

## Important notes

- Passwords are hashed with bcryptjs. API endpoints for applications and workspace items require a valid JWT and scope records to the signed-in account.
- Existing records created before account authentication have no owner and will not be shown to newly registered accounts. Export any data you need before migrating it.
- Recruitment dates must be entered from official company communications. The timeline does not scrape company websites or invent dates.
- TrackBot is a local rule-based assistant. It does not call an external AI service.
- Job cards are sample opportunities. Verify eligibility and availability on the employer's official careers site.
- Browser notifications and email delivery are not implemented as a notification delivery service in this version; Settings stores notification preferences and the timeline highlights upcoming/overdue dates.
- Use HTTPS, a strong unique JWT secret, secure deployment configuration and appropriate privacy/legal review before public production deployment.

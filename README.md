# ApplyTrack – Student Placement & Career Management Platform

**Discover Opportunities. Track Your Journey. Prepare Smarter.**

## 1. Project Name and Description

ApplyTrack is a student-focused placement and career management platform developed using the MERN stack.

The platform helps students manage their placement journey in one place. Students can discover job opportunities, save opportunities, track application status, monitor recruitment events, prepare for interviews, improve technical skills and plan their career goals.

The main objective of ApplyTrack is to simplify placement preparation and help students stay organised throughout the recruitment process.

## 2. Features and Functionality

### Authentication and Student Profile
- Student registration and login.
- Secure password hashing.
- Student profile creation during registration.
- Edit and update personal and educational details.
- Account-specific data management.

### Discover Opportunities
- Browse available job opportunities.
- Search opportunities by company or role.
- Save opportunities using the bookmark option.

### My Applications
- View only saved opportunities.
- Unsave opportunities.
- Track application status using two options:
  - Applied
  - Not Applied
- Maintain application deadlines and recruitment dates.

### Recruitment Timeline
- Automatically displays recruitment events based on saved applications.
- Tracks application deadlines, assessment dates and interview dates.
- Highlights upcoming and overdue events.
- Helps students stay aware of important recruitment dates.

### Preparation Centre
- Track coding and Data Structures and Algorithms topics.
- Practise SQL concepts and queries.
- Prepare aptitude topics.
- Monitor learning progress.
- Maintain preparation goals and completion status.

### Interview Preparation
- HR interview questions.
- Technical interview questions.
- Coding and programming questions.
- SQL interview questions.
- Aptitude questions.
- Project-related and behavioural questions.
- Practice guidance for interview preparation.

### Career Planner
- Set career goals.
- Organise preparation milestones.
- Track progress towards career objectives.
- Monitor target dates and completed tasks.

### TrackBot – Interactive Assistant
- Interactive chatbot with a message input.
- Answers common questions about using ApplyTrack.
- Guides students through application tracking and preparation features.
- Provides contextual help and navigation guidance.

### Settings
- Light and dark theme preferences.
- Account settings.
- Password management.
- Notification preferences.
- Privacy settings.

### Career Analytics
- Monitor application progress.
- View application status summaries.
- Track preparation progress.

## 3. Technologies Used

| Technology | Purpose |
|---|---|
| React.js | Frontend user interface |
| Node.js | Backend runtime |
| Express.js | REST API development |
| MongoDB | Database |
| Mongoose | MongoDB object modelling |
| JavaScript | Application logic |
| CSS | Styling and responsive layouts |
| Axios | Frontend API communication |
| JWT | Authentication |
| bcryptjs | Password hashing |
| Git and GitHub | Version control and source code management |
| Vite | Frontend development and build tooling |

## 4. Application Architecture

ApplyTrack follows a client-server architecture using the MERN stack.

### Architecture Overview

```text
              STUDENT
                 |
                 v
       React.js Frontend
        (Vite Development)
                 |
                 v
          Axios API Calls
                 |
                 v
       Node.js + Express.js
          Backend Server
                 |
          Authentication
          and API Routes
                 |
                 v
          Mongoose Models
                 |
                 v
             MongoDB
```

### Project Structure

```text
ApplyTrack/
│
├── client/
│   ├── public/
│   ├── src/
│   │   ├── assets/
│   │   ├── App.jsx
│   │   ├── App.css
│   │   ├── index.css
│   │   ├── api.js
│   │   └── main.jsx
│   ├── package.json
│   └── vite.config.js
│
├── server/
│   ├── config/
│   │   └── db.js
│   ├── middleware/
│   │   ├── auth.js
│   │   └── errorHandler.js
│   ├── models/
│   │   ├── Application.js
│   │   ├── user.js
│   │   └── WorkspaceItem.js
│   ├── routes/
│   │   ├── authRoutes.js
│   │   ├── applicationRoutes.js
│   │   ├── healthRoutes.js
│   │   └── workspaceRoutes.js
│   ├── app.js
│   ├── index.js
│   └── package.json
│
├── .gitignore
└── README.md
```

## 5. Setup and Installation Instructions

### Prerequisites

Install the following:
- Node.js
- npm
- MongoDB Atlas account or a MongoDB instance
- Git
- Visual Studio Code

### Clone the Repository

```bash
git clone https://github.com/Jahnavi504/ApplyTrack.git
```

Navigate into the project:

```bash
cd ApplyTrack
```

### Configure Environment Variables

Create a `.env` file inside the `server` folder.

Add the following configuration:

```env
PORT=5000
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_secure_random_secret
```

Replace the placeholder values with your own configuration.

**Important:** Never upload `.env` files or database credentials to GitHub.

## 6. Instructions to Run the Application

### Start the Backend

Open a terminal:

```bash
cd server
npm install
npm run dev
```

The backend runs at:

`http://localhost:5000`

### Start the Frontend

Open another terminal:

```bash
cd client
npm install
npm run dev
```

Open the frontend in your browser:

`http://localhost:5173`

Register a new student account to begin using ApplyTrack.

## 7. Screenshots and Demonstration

The following screenshots demonstrate the main application workflows.

Add screenshots of:

1. Registration and Login.
2. Main Dashboard.
3. Discover Opportunities.
4. My Applications.
5. Recruitment Timeline.
6. Preparation Centre.
7. Interview Preparation.
8. Career Planner.
9. TrackBot.
10. Light and Dark themes.

**Live Demonstration:** Add your deployed application URL here, if available.

## 8. AI Development Experience – Code0

Code0 was explored as an AI-assisted development tool during the development of ApplyTrack.

The intended use of Code0 was to assist with understanding the existing project structure, planning backend implementation, and improving the development workflow.

The project implementation and testing were reviewed independently. Any Code0 suggestions were treated as development assistance rather than accepted without verification.

**Development transparency:** Code0 authentication issues limited the extent to which its assistance could be completed. The project should not be interpreted as having been entirely generated or tested by Code0.

## 9. Development Activities and AI Tool Usage

The following activities describe the Code0-assisted workflow and the independent work performed.

### Activity 1 – Project Structure Understanding
- **Task:** Understand the existing React frontend and backend project structure.
- **Code0 assistance:** Used its workspace understanding/planning capability to identify missing backend components.
- **Independent verification:** Reviewed the actual project folders and package configuration.
- **Outcome:** Identified the frontend and backend structure and the missing server foundation.

### Activity 2 – Backend Architecture Planning
- **Task:** Plan the Express backend structure.
- **Code0 assistance:** Suggested a backend foundation with database configuration, API routes, server entry point and error handling.
- **Independent verification:** Reviewed the proposed file structure and implemented the required backend files.
- **Outcome:** Established the Express and MongoDB backend foundation.

### Activity 3 – Database Integration
- **Task:** Connect the application to MongoDB.
- **Code0 assistance:** Backend architecture suggestions informed the implementation approach.
- **Independent verification:** Tested the MongoDB connection and checked the health API response.
- **Outcome:** Confirmed the backend database connection.

### Activity 4 – Application Workflow Development
- **Task:** Implement opportunity saving and application tracking.
- **Code0 assistance:** Used AI-assisted development planning where available.
- **Independent verification:** Tested saving opportunities, changing application status and refreshing the application.
- **Outcome:** Verified the main opportunity-tracking workflow.

### Activity 5 – Testing and Debugging
- **Task:** Verify the application's major workflows.
- **Code0 assistance:** Explored AI-assisted debugging and development support; authentication limitations prevented completing all intended Code0 actions.
- **Independent verification:** Manually tested the frontend, backend, database connection and application workflows.
- **Outcome:** Identified and addressed issues during development.

## Known Limitations

- Opportunity listings are sample opportunities and should be verified on official employer career websites.
- Recruitment dates need to be entered from official company communications.
- TrackBot is a rule-based assistant, not an external generative AI service.
- Email and push notification delivery are not implemented as a notification service.
- A deployed public demonstration should be added separately if available.

## Future Enhancements

- Integration with live job opportunity APIs.
- Automated recruitment notifications.
- AI-powered interview practice.
- Resume analysis and skill-gap recommendations.
- More advanced career analytics.

## GitHub Repository

[https://github.com/Jahnavi504/ApplyTrack](https://github.com/Jahnavi504/ApplyTrack)

---

**Developed by:** Jahnavi Sai Malireddy

**Project:** ApplyTrack

**Technology:** MERN Stack

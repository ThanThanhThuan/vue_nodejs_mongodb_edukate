# Edukate - Online Education Platform

A full-stack web application converted from a static HTML template into a dynamic Single Page Application (SPA). The project facilitates browsing educational courses, searching for specific topics, 
viewing course details, and registering for classes.
Many thanks to the author of the template: https://themewagon.com/themes/edukate/

<img width="1827" height="1092" alt="image" src="https://github.com/user-attachments/assets/95138b9e-f366-4725-b525-cabb47086829" />

🛠 Tech Stack
Frontend (Client)

    Framework: Vue.js 3 (Composition API)

    Build Tool: Vite

    Routing: Vue Router 4

    HTTP Client: Axios

    Styling: Bootstrap 4 (Customized via template CSS), FontAwesome

    Legacy Integration: jQuery / OwlCarousel (inherited from template)

Backend (Server)

    Runtime: Node.js

    Framework: Express.js

    Database: MongoDB

    ORM: Mongoose

    Cors: Cross-Origin Resource Sharing enabled

📂 Folder Structure
code Text

edukate-app/
├── client/                 # Vue.js Frontend
│   ├── public/             # Static assets (css, img, js, lib)
│   ├── src/
│   │   ├── components/     # Reusable UI blocks
│   │   │   ├── common/     # Nav, Footer, Headers
│   │   │   └── sections/   # Home page sections (About, Team, Signup)
│   │   ├── views/          # Page views (Home, Courses, Details)
│   │   ├── router.js       # Route definitions
│   │   └── main.js         # Entry point
│   └── index.html
│
└── server/                 # Node.js Backend
    ├── models/             # Mongoose Schemas (Course, Signup)
    ├── server.js           # API Routes & Server Config
    └── .gitignore

🚀 Key Features Implemented

    Dynamic Course Listing:

        Fetches course data (Title, Image, Instructor, Rating, Price) from MongoDB.

    Search Functionality:

        Real-time keyword search filtering on both the Home page and Courses page.

    Course Detail View:

        Dynamic routing (/course/:id) to display specific information about a selected course.

    Student Registration (Sign Up):

        A promotional form that fetches course titles dynamically for a dropdown menu.

        Submits user data (Name, Email, Selected Course) to the backend database.

    Component Architecture:

        Modularized the original monolithic HTML into reusable Vue components (NavBar, Footer, TeamSection, etc.).

🔌 API Endpoints

Method	Endpoint	Description
GET	/api/seed	Seeds the database with dummy course data.
GET	/api/courses	Fetches all courses. Supports ?keyword= query param.
GET	/api/courses/:id	Fetches a single course by ID.
POST	/api/signup	Registers a new student. Expects JSON { name, email, courseId }.

🏃‍♂️ How to Run

    Start Database: Ensure MongoDB is running locally or provide a connection string.

    Start Backend:
    code Bash

    cd server
    npm install
    node server.js

    Start Frontend:
    code Bash

    cd client
    npm install
    npm run dev

    Visit: http://localhost:5173 (or port shown in terminal).

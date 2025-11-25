"# country" 
Getting Started
Prerequisites

Node.js 
npm

Installation

Clone the repository

bashgit clone [<your-repo-url>](https://github.com/munna98/country.git)
cd country-app

Install backend dependencies

npm install

Install frontend dependencies

npm install
Running the App

Start the backend server

bashcd backend
npm run dev
Backend runs on http://localhost:5000

Start the frontend (in a new terminal)

bashcd frontend
npm start
Frontend runs on http://localhost:3000
Project Structure
country-app/
├── backend/
│   ├── server.js
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── App.js
│   │   └── index.js
│   └── package.json
└── README.md
API Endpoints

GET /api/countries - Fetch all countries
GET /api/countries/:name - Fetch country by name
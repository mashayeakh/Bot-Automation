# Bot Automation

Bot Automation is a Node.js project designed to automate the process of booking appointments on [VistosOnline](https://pedidodevistos.mne.gov.pt/VistosOnline/). The system allows an Admin to add client data, after which a bot automatically performs the appointment booking without any manual intervention.

## Features

- **Admin Responsibilities**
  - Add client data (CRUD operations)
  - Monitor appointment booking status

- **Client Data**
  - Name
  - Passport number
  - Date of birth
  - Email
  - Phone number
  - Status (Pending, In Progress, Success, Failed)
  - Appointment details (date, time, confirmation ID)

- **Automated Bot**
  - Automatically fills client info on the VistosOnline site
  - Checks for available appointment slots
  - Books appointment if available
  - Updates client record with confirmation or failure status

## Project Structure

Bot-Automation/
├─ client/ # Frontend (React) for Admin interface
├─ server/ # Backend (Node.js + Express + Puppeteer)
└─ README.md

shell
Copy code

## Installation & Setup

### Backend

1. Navigate to the server folder:
```bash
cd server
Initialize project and install dependencies:

bash
Copy code
npm init -y
npm install express mongoose puppeteer dotenv cors
Create a .env file with MongoDB connection string:

ini
Copy code
MONGO_URI=<your_mongodb_connection_string>
Start the Express server:

bash
Copy code
node index.js
Frontend (Optional)
Navigate to the client folder:

bash
Copy code
cd client
Initialize React app (Vite recommended):

bash
Copy code
npm create vite@latest ./
npm install
npm run dev
Backend API Endpoints
POST /clients → Add a new client (triggers bot automatically)

GET /clients → Get all clients

GET /clients/:id → Get a single client

PUT /clients/:id → Update client information

DELETE /clients/:id → Delete a client

Bot Automation
Puppeteer script interacts with VistosOnline to:

Fill client details

Search and book appointments

Return confirmation ID and appointment details

Update MongoDB client record

Runs automatically when a new client is added or via a scheduled cron job.

Logging & Status
Client records in MongoDB store the current status: Pending, In Progress, Success, or Failed.

Retry logic for failed attempts

Admin can monitor bot activity and appointment results

Deployment
Backend + Puppeteer: Deploy on VPS or cloud (DigitalOcean, Render, Railway, AWS)

MongoDB: Host on MongoDB Atlas

Ensure headless Chrome is supported on the server for Puppeteer automation

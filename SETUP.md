# Setup Instructions

## Smart Healthcare Appointment System

This is a full-stack MERN application. Because `npm` might not be available in your immediate powershell environment depending on your configuration, here are the exact steps to install and run the application locally.

### Prerequisites
- [Node.js](https://nodejs.org/) installed on your machine.
- Optional: MongoDB running locally, or a MongoDB Atlas URI (if you want default settings, `mongodb://127.0.0.1:27017/smart-healthcare` will be used which requires a local MongoDB server).
- Optional: OpenAI API Key for real AI Symptom insights (otherwise a mock version runs).

### 1. Setup Backend
1. Open a terminal and navigate to the `backend` folder:
   ```bash
   cd backend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Ensure the `.env` file exists in the `backend` directory with the following variables:
   ```env
   PORT=5000
   MONGO_URI=mongodb://127.0.0.1:27017/smart-healthcare
   JWT_SECRET=your_super_secret_jwt_key_here
   OPENAI_API_KEY=your_openai_api_key_here
   ```
   *(Note: Replace `OPENAI_API_KEY` with your actual key if you have one, or leave it as `your_openai_api_key_here` to use the fallback mock AI response).*
4. Start the backend development server:
   ```bash
   npm run dev
   ```
   *The server should now be running on `http://localhost:5000`.*

### 2. Setup Frontend
1. Open a new terminal and navigate to the `frontend` folder:
   ```bash
   cd frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Ensure the `.env` file exists in the `frontend` directory with the following variables:
   ```env
   VITE_API_URL=http://localhost:5000/api
   ```
4. Start the frontend development server:
   ```bash
   npm run dev
   ```
   *The frontend should now be running on `http://localhost:5173` or similar. The exact link will be in your terminal.*

### Next Steps to Test
1. Open up the local frontend link in your browser.
2. Sign Up as a **Patient** and then log out.
3. Sign Up as a **Doctor** (ensure you fill in specialization and experience) and then log out.
4. Log back in as the Patient. Use the "AI Checker" to predict diseases and find a doctor specialization.
5. Go to "Find Doctors", select your created doctor, and book an appointment.
6. Log out, then log in as the Doctor you created.
7. Navigate to your dashboard and Accept or Reject the appointment.

# 🎉 Event Management API

A secure and fully functional **Event Management REST API** built with **Node.js**, **Express**, and **MongoDB**.  
Users can register/login, create events, register for events, cancel registrations, and view event statistics.

---

Features

- User registration and authentication (JWT + cookies)
- Create, view, and list upcoming events
- Register/cancel event participation
- Event capacity validation
- Event statistics (registrations, remaining spots, % filled)
- Protected routes using authentication middleware

---

Tech Stack

- **Backend:** Node.js, Express.js  
- **Database:** MongoDB (Mongoose ODM)  
- **Auth:** JWT (JSON Web Tokens) + Cookie-based storage  
- **Logging:** Morgan  
- **Environment Management:** dotenv  



-------------------------------------------------------------------------------------------------------------

Install Dependencies
    
   "npm install"  Or   "npm i"


-------------------------------------------------------------------------------------------------------------

Create .env File in the Project Root
    PORT=5000
    MONGODB_URI=mongodb+srv://<your_mongodb_connection_string>
    JWT_SECRET=your_secret_key
    NODE_ENV=development

-------------------------------------------------------------------------------------------------------------

Start the Server

    npm run dev


You should see:

    MongoDB connected successfully.
    Server running on port 5000

-------------------------------------------------------------------------------------------------------------


Example Requests & Responses

1. Register User

    POST /api/users/register

Request Body:
{
  "username": "Jamil",
  "email": "jamil@example.com",
  "password": "securepassword"
}


Response:
{
  "message": "User registered successfully"
}


2. Login User

POST /api/users/login

Request Body:
{
  "email": "jamil@example.com",
  "password": "securepassword"
}

Response:
{
  "success": true,
  "message": "Login successful",
  "user": {
    "id": "670d31b8b47a2c1234567890",
    "username": "Jamil",
    "email": "jamil@example.com"
  }
}


A secure JWT token will be sent as an HTTP-only cookie.


3. Create Event

POST /api/events/
Headers: Authorization: Bearer <token>

Request Body:
{
  "title": "Tech Meetup 2025",
  "date": "2025-11-20T18:00:00.000Z",
  "location": "Delhi",
  "capacity": 100
}

Response:
{
  "eventId": "670d33e8c47a2c9876543210"
}


4. List Upcoming Events

GET /api/events/upcoming/list

Response:
[
  {
    "_id": "670d33e8c47a2c9876543210",
    "title": "Tech Meetup 2025",
    "date": "2025-11-20T18:00:00.000Z",
    "location": "Delhi",
    "capacity": 100,
    "createdBy": "670d31b8b47a2c1234567890",
    "registrations": []
  }
]


5. Register for an Event

POST /api/events/:id/register
Headers: Authorization: Bearer <token>

Response:
{
  "message": "Registration successful"
}


6. Cancel Registration

DELETE /api/events/:id/cancel
Headers: Authorization: Bearer <token>

Response:
{
  "message": "Registration cancelled"
}


7. Get Event Stats

GET /api/events/:id/stats

Response:
{
  "totalRegistrations": 20,
  "remainingCapacity": 80,
  "percentageUsed": "20.00%"
}


# ThaparKart Backend

## Tech Stack
- **Node.js** with Express 5
- **MongoDB** with Mongoose
- **JWT** for authentication
- **bcrypt** for password hashing
- **Socket.io** for real-time chat
- **Nodemailer** for emails
<!-- - **OTP Generator** for verification -->

## Project Structure
```
backend/
├── server.js              # Express server entry point
├── config/
│   └── database.js        # MongoDB connection
├── models/
│   ├── User.js           # User schema
│   ├── Listing.js        # Listing schema
│   └── Order.js          # Order schema
├── controllers/
│   ├── authController.js      # Auth logic
│   ├── userController.js      # User logic
│   ├── listingController.js   # Listing logic
│   └── reservationController.js
├── routes/
│   ├── auth/             # Auth routes
│   ├── user/             # User routes
│   └── listing/          # Listing routes
├── middleware/           # Auth middleware
└── package.json          # Dependencies
```

## Installation

```bash
npm install
```

## Environment Variables

Create a `.env` file in the backend directory:

```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/thaparkart
JWT_SECRET=your_secret_key_here
EMAIL_USER=your_email@gmail.com
EMAIL_PASS=your_email_password
```

## Development

```bash
npm run dev
```

Runs on `http://localhost:5000`

## Production

```bash
npm start
```

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `POST /api/auth/logout` - Logout user

### User
- `GET /api/profile` - Get user profile
- `PUT /api/profile` - Update user profile

### Listings
- `GET /api/listings` - Get all listings
- `GET /api/listings/:id` - Get single listing
- `POST /api/listings` - Create listing (protected)
- `PUT /api/listings/:id` - Update listing (protected)
- `DELETE /api/listings/:id` - Delete listing (protected)

## Database Models

### User
- name (String, required)
- email (String, required, unique)
- passwordHash (String, required)
- timestamps

### Listing
- user (ObjectId, ref: User)
- title (String, required)
- description (String)
- price (Number)
- imageUrls (Array of Strings)
- category (String)
- condition (String)
- status (String, default: "active")
- timestamps

## Features
- JWT-based authentication
- Password hashing with bcrypt
- Cookie-based sessions
- CORS enabled for frontend
- 10MB JSON body limit (for base64 images)
- Real-time chat with Socket.io
- Email notifications

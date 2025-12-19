# Quick Setup Guide

## Step 1: Install Dependencies

```bash
npm run install-all
```

This will install dependencies for:
- Root project (concurrently for running both servers)
- Backend server (Express, MongoDB, etc.)
- Frontend client (React, Recharts, etc.)

## Step 2: Configure MongoDB

### Option A: Local MongoDB
1. Make sure MongoDB is installed and running on your system
2. The default connection string is: `mongodb://localhost:27017/venue-booking`

### Option B: MongoDB Atlas (Cloud)
1. Create a free account at https://www.mongodb.com/cloud/atlas
2. Create a cluster and get your connection string
3. Update `server/.env` with your MongoDB Atlas connection string

### Create .env file
Create a file `server/.env` with the following content:
```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/venue-booking
NODE_ENV=development
```

Replace `MONGODB_URI` with your MongoDB connection string if using Atlas.

## Step 3: Seed the Database

```bash
npm run seed
```

This will populate your MongoDB database with:
- 5 Venues
- 8 Members
- 8 Bookings
- 8 Transactions

## Step 4: Start the Application

### Development Mode (Both servers)
```bash
npm run dev
```

This starts:
- Backend server on http://localhost:5000
- Frontend React app on http://localhost:3000

### Or run separately:

**Backend only:**
```bash
npm run server
```

**Frontend only:**
```bash
npm run client
```

## Step 5: Access the Dashboard

Open your browser and navigate to:
```
http://localhost:3000
```

You should see the dashboard with all the statistics and charts!

## Troubleshooting

### MongoDB Connection Error
- Make sure MongoDB is running
- Check your connection string in `server/.env`
- For local MongoDB: `mongodb://localhost:27017/venue-booking`
- For Atlas: Use the connection string from your Atlas dashboard

### Port Already in Use
- Backend: Change `PORT` in `server/.env`
- Frontend: React will prompt to use a different port

### Dependencies Not Installing
- Make sure you have Node.js v14 or higher
- Try deleting `node_modules` folders and running `npm run install-all` again

## API Testing

You can test the API endpoints using:
- Browser: http://localhost:5000/api/dashboard/stats
- Postman or any REST client
- curl: `curl http://localhost:5000/api/dashboard/stats`

## Project Structure

```
venue-booking-system/
├── server/              # Backend (Node.js/Express)
│   ├── models/         # MongoDB schemas
│   ├── routes/         # API endpoints
│   ├── scripts/        # Database seeding
│   └── index.js        # Server entry
├── client/             # Frontend (React)
│   ├── src/
│   │   └── components/ # React components
│   └── public/
└── package.json        # Root package.json
```


# Venue Booking System

A full-stack application for managing venue bookings with comprehensive dashboard analytics.

## Tech Stack

- **Backend**: Node.js, Express.js
- **Frontend**: React.js
- **Database**: MongoDB
- **Charts**: Recharts

## Features

- Venue management
- Booking management
- Transaction tracking
- Member management
- Comprehensive dashboard with analytics:
  - **Tabbed Interface**: General, Booking, Coaching, and Dashboard views
  - Active/Inactive members
  - Trial conversion rate
  - Coaching and booking revenue
  - Venue utilization
  - Coupon redemption
  - Repeat booking rate
  - Total revenue
  - Refunds & disputes
  - Revenue by venues (interactive chart visualization)

## Prerequisites

- Node.js (v14 or higher)
- MongoDB (local or MongoDB Atlas)
- npm or yarn

## Installation

1. Clone the repository
2. Install dependencies:
   ```bash
   npm run install-all
   ```

3. Set up environment variables:
   - Create a file `server/.env` with the following content:
     ```
     MONGODB_URI=mongodb://localhost:27017/venue-booking
     PORT=5000
     ```
   - Update `MONGODB_URI` with your MongoDB connection string (local or MongoDB Atlas)

4. Seed the database:
   ```bash
   npm run seed
   ```

## Running the Application

### Development Mode

Run both server and client concurrently:
```bash
npm run dev
```

Or run them separately:

**Backend:**
```bash
npm run server
```

**Frontend:**
```bash
npm run client
```

The application will be available at:
- Frontend: http://localhost:3000
- Backend API: http://localhost:5000

## API Endpoints

### Venues
- `GET /api/venues` - Get all venues
- `GET /api/venues/:id` - Get venue by ID

### Bookings
- `GET /api/bookings` - Get all bookings
- `GET /api/bookings/:id` - Get booking by ID
- `POST /api/bookings` - Create new booking

### Transactions
- `GET /api/transactions` - Get all transactions
- `GET /api/transactions/:id` - Get transaction by ID

### Members
- `GET /api/members` - Get all members
- `GET /api/members/:id` - Get member by ID

### Dashboard
- `GET /api/dashboard/stats` - Get dashboard statistics
- `GET /api/dashboard/revenue-venues` - Get revenue by venues

## Project Structure

```
venue-booking-system/
├── server/
│   ├── models/          # MongoDB models
│   ├── routes/          # API routes
│   ├── scripts/         # Database seeding script
│   ├── index.js         # Server entry point
│   └── package.json
├── client/
│   ├── public/
│   ├── src/
│   │   ├── components/  # React components
│   │   ├── App.js
│   │   └── index.js
│   └── package.json
├── package.json
└── README.md
```

## Database Schema

### Venues
- venue_id (Number, unique)
- name (String)
- location (String)

### Bookings
- booking_id (Number, unique)
- venue_id (Number)
- sport_id (Number)
- member_id (Number)
- booking_date (Date)
- amount (Number)
- coupon_code (String)
- status (String: Confirmed, Completed, Cancelled)

### Transactions
- transaction_id (Number, unique)
- booking_id (Number)
- type (String: Booking, Coaching)
- amount (Number)
- status (String: Success, Dispute, Refunded)
- transaction_date (Date)

### Members
- member_id (Number, unique)
- name (String)
- status (String: Active, Inactive)
- is_trial_user (Boolean)
- converted_from_trial (Boolean)
- join_date (Date)

## License

ISC


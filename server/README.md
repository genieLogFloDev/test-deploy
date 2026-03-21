# Madagascar Travel Agency - Node.js Server

## Installation

1. Install dependencies:
```bash
npm install
```

2. Set up the database:
```bash
mysql -u root -p < database.sql
```

3. Configure environment variables:
```bash
cp .env.example .env
# Edit .env with your database credentials
```

4. Create uploads directory:
```bash
mkdir uploads
```

## Usage

### Development
```bash
npm run dev
```

### Production
```bash
npm start
```

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user

### Circuits
- `GET /api/circuits` - Get all circuits
- `GET /api/circuits/:id` - Get specific circuit
- `POST /api/circuits` - Create circuit (admin only)
- `PUT /api/circuits/:id` - Update circuit (admin only)
- `DELETE /api/circuits/:id` - Delete circuit (admin only)

### Bookings
- `GET /api/bookings` - Get bookings (authenticated users)
- `POST /api/bookings` - Create booking (authenticated users)
- `PUT /api/bookings/:id/status` - Update booking status (admin only)

### Contact
- `POST /api/contact` - Send contact message

## Database Schema

### Users
- `id` - Primary key
- `email` - Unique email address
- `password` - Hashed password
- `full_name` - User's full name
- `phone` - Phone number (optional)
- `role` - 'admin' or 'client'
- `created_at` - Timestamp
- `updated_at` - Timestamp

### Circuits
- `id` - Primary key
- `name` - Circuit name
- `description` - Circuit description
- `price` - Circuit price
- `duration_days` - Duration in days
- `max_participants` - Maximum participants
- `featured_image` - Image URL
- `difficulty` - 'easy', 'medium', or 'hard'
- `status` - 'active' or 'inactive'
- `created_at` - Timestamp
- `updated_at` - Timestamp

### Bookings
- `id` - Primary key
- `user_id` - Foreign key to users
- `circuit_id` - Foreign key to circuits
- `start_date` - Booking start date
- `num_participants` - Number of participants
- `total_price` - Total price
- `status` - 'pending', 'confirmed', or 'cancelled'
- `notes` - Additional notes
- `created_at` - Timestamp
- `updated_at` - Timestamp

### Booking Participants
- `id` - Primary key
- `booking_id` - Foreign key to bookings
- `full_name` - Participant's full name
- `email` - Participant's email
- `phone` - Participant's phone
- `created_at` - Timestamp

### Contact Messages
- `id` - Primary key
- `name` - Sender's name
- `email` - Sender's email
- `phone` - Sender's phone
- `subject` - Message subject
- `message` - Message content
- `status` - 'new', 'read', or 'replied'
- `created_at` - Timestamp
- `updated_at` - Timestamp

## Security Features

- JWT authentication
- Password hashing with bcrypt
- Rate limiting
- CORS protection
- Helmet security headers
- Input validation
- SQL injection prevention

## Default Admin User

Email: admin@madagascartravel.mg
Password: admin123

## Testing

```bash
npm test
```

## License

MIT

/*
  # Create Bookings Management Schema

  1. New Tables
    - `user_profiles` - User information and roles
      - `id` (uuid, primary key)
      - `email` (text, unique)
      - `role` ('admin' | 'client')
      - `full_name` (text)
      - `phone` (text)
      - `created_at` (timestamp)

    - `circuits` - Tour circuits catalog
      - `id` (uuid, primary key)
      - `name` (text)
      - `description` (text)
      - `price` (numeric)
      - `duration_days` (integer)
      - `max_participants` (integer)
      - `featured_image` (text)
      - `created_at` (timestamp)

    - `bookings` - Reservation records
      - `id` (uuid, primary key)
      - `user_id` (uuid, foreign key)
      - `circuit_id` (uuid, foreign key)
      - `start_date` (date)
      - `num_participants` (integer)
      - `total_price` (numeric)
      - `status` ('pending' | 'confirmed' | 'cancelled')
      - `notes` (text)
      - `created_at` (timestamp)
      - `updated_at` (timestamp)

    - `booking_participants` - Participant details per booking
      - `id` (uuid, primary key)
      - `booking_id` (uuid, foreign key)
      - `full_name` (text)
      - `email` (text)
      - `phone` (text)
      - `created_at` (timestamp)

  2. Security
    - Enable RLS on all tables
    - Admin can view all bookings and manage status
    - Clients can only view their own bookings
    - All users can view circuits

  3. Indexes
    - user_id on bookings (for filtering client bookings)
    - circuit_id on bookings (for analytics)
    - status on bookings (for filtering by status)
*/

CREATE TABLE IF NOT EXISTS user_profiles (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  email text UNIQUE NOT NULL,
  role text DEFAULT 'client' CHECK (role IN ('admin', 'client')),
  full_name text NOT NULL,
  phone text,
  created_at timestamptz DEFAULT now()
);

CREATE TABLE IF NOT EXISTS circuits (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  description text,
  price numeric NOT NULL DEFAULT 0,
  duration_days integer NOT NULL DEFAULT 1,
  max_participants integer,
  featured_image text,
  created_at timestamptz DEFAULT now()
);

CREATE TABLE IF NOT EXISTS bookings (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES user_profiles(id) ON DELETE CASCADE,
  circuit_id uuid NOT NULL REFERENCES circuits(id) ON DELETE RESTRICT,
  start_date date NOT NULL,
  num_participants integer NOT NULL CHECK (num_participants > 0),
  total_price numeric NOT NULL DEFAULT 0,
  status text DEFAULT 'pending' CHECK (status IN ('pending', 'confirmed', 'cancelled')),
  notes text,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

CREATE TABLE IF NOT EXISTS booking_participants (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  booking_id uuid NOT NULL REFERENCES bookings(id) ON DELETE CASCADE,
  full_name text NOT NULL,
  email text NOT NULL,
  phone text,
  created_at timestamptz DEFAULT now()
);

CREATE INDEX idx_bookings_user_id ON bookings(user_id);
CREATE INDEX idx_bookings_circuit_id ON bookings(circuit_id);
CREATE INDEX idx_bookings_status ON bookings(status);
CREATE INDEX idx_booking_participants_booking_id ON booking_participants(booking_id);

ALTER TABLE user_profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE circuits ENABLE ROW LEVEL SECURITY;
ALTER TABLE bookings ENABLE ROW LEVEL SECURITY;
ALTER TABLE booking_participants ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can view circuits"
  ON circuits FOR SELECT
  TO public
  USING (true);

CREATE POLICY "Admins can insert circuits"
  ON circuits FOR INSERT
  TO authenticated
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM user_profiles
      WHERE user_profiles.id = auth.uid()
      AND user_profiles.role = 'admin'
    )
  );

CREATE POLICY "Admins can update circuits"
  ON circuits FOR UPDATE
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM user_profiles
      WHERE user_profiles.id = auth.uid()
      AND user_profiles.role = 'admin'
    )
  );

CREATE POLICY "Users can view own profile"
  ON user_profiles FOR SELECT
  TO authenticated
  USING (id = auth.uid() OR EXISTS (
    SELECT 1 FROM user_profiles
    WHERE user_profiles.id = auth.uid()
    AND user_profiles.role = 'admin'
  ));

CREATE POLICY "Admins can view all bookings"
  ON bookings FOR SELECT
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM user_profiles
      WHERE user_profiles.id = auth.uid()
      AND user_profiles.role = 'admin'
    )
  );

CREATE POLICY "Clients can view own bookings"
  ON bookings FOR SELECT
  TO authenticated
  USING (user_id = auth.uid());

CREATE POLICY "Clients can create bookings"
  ON bookings FOR INSERT
  TO authenticated
  WITH CHECK (user_id = auth.uid());

CREATE POLICY "Clients can update own bookings"
  ON bookings FOR UPDATE
  TO authenticated
  USING (user_id = auth.uid())
  WITH CHECK (user_id = auth.uid());

CREATE POLICY "Admins can update all bookings"
  ON bookings FOR UPDATE
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM user_profiles
      WHERE user_profiles.id = auth.uid()
      AND user_profiles.role = 'admin'
    )
  );

CREATE POLICY "Anyone can view booking participants"
  ON booking_participants FOR SELECT
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM bookings
      WHERE bookings.id = booking_participants.booking_id
      AND (
        bookings.user_id = auth.uid()
        OR EXISTS (
          SELECT 1 FROM user_profiles
          WHERE user_profiles.id = auth.uid()
          AND user_profiles.role = 'admin'
        )
      )
    )
  );

CREATE POLICY "Users can insert booking participants"
  ON booking_participants FOR INSERT
  TO authenticated
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM bookings
      WHERE bookings.id = booking_participants.booking_id
      AND bookings.user_id = auth.uid()
    )
  );

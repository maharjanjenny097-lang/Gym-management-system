BEGIN;

-- Create membership_types table
CREATE TABLE IF NOT EXISTS membership_types (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  description TEXT,
  price DECIMAL(10, 2) NOT NULL,
  duration_months INTEGER NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

-- Create subscriptions table
CREATE TABLE IF NOT EXISTS subscriptions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  member_id UUID REFERENCES profiles(id) ON DELETE CASCADE NOT NULL,
  membership_type_id UUID REFERENCES membership_types(id) ON DELETE RESTRICT NOT NULL,
  start_date DATE NOT NULL DEFAULT CURRENT_DATE,
  end_date DATE NOT NULL,
  status TEXT CHECK (status IN ('active', 'expired', 'cancelled', 'pending')) DEFAULT 'active',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

-- Create payments table
CREATE TABLE IF NOT EXISTS payments (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  subscription_id UUID REFERENCES subscriptions(id) ON DELETE CASCADE NOT NULL,
  amount DECIMAL(10, 2) NOT NULL,
  payment_method TEXT CHECK (payment_method IN ('cash', 'card', 'online_wallet')) NOT NULL,
  payment_date TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL,
  invoice_number SERIAL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

-- Enable RLS
ALTER TABLE membership_types ENABLE ROW LEVEL SECURITY;
ALTER TABLE subscriptions ENABLE ROW LEVEL SECURITY;
ALTER TABLE payments ENABLE ROW LEVEL SECURITY;

-- Policies for membership_types
CREATE POLICY "Membership types are viewable by everyone." ON membership_types FOR SELECT USING (true);
CREATE POLICY "Only admins can manage membership types." ON membership_types FOR ALL USING (
  EXISTS (SELECT 1 FROM profiles WHERE id = auth.uid() AND role = 'admin')
);

-- Policies for subscriptions
CREATE POLICY "Members can view their own subscriptions." ON subscriptions FOR SELECT USING (auth.uid() = member_id);
CREATE POLICY "Staff and admins can view all subscriptions." ON subscriptions FOR SELECT USING (
  EXISTS (SELECT 1 FROM profiles WHERE id = auth.uid() AND role IN ('admin', 'staff'))
);
CREATE POLICY "Staff and admins can manage subscriptions." ON subscriptions FOR ALL USING (
  EXISTS (SELECT 1 FROM profiles WHERE id = auth.uid() AND role IN ('admin', 'staff'))
);

-- Policies for payments
CREATE POLICY "Members can view their own payments." ON payments FOR SELECT USING (
  EXISTS (SELECT 1 FROM subscriptions WHERE id = payments.subscription_id AND member_id = auth.uid())
);
CREATE POLICY "Staff and admins can view all payments." ON payments FOR SELECT USING (
  EXISTS (SELECT 1 FROM profiles WHERE id = auth.uid() AND role IN ('admin', 'staff'))
);
CREATE POLICY "Staff and admins can manage payments." ON payments FOR ALL USING (
  EXISTS (SELECT 1 FROM profiles WHERE id = auth.uid() AND role IN ('admin', 'staff'))
);

-- Seed initial membership types
INSERT INTO membership_types (name, description, price, duration_months) VALUES
('Monthly Basic', 'Access to gym floor and locker rooms', 29.99, 1),
('Quarterly Pro', 'Access to gym floor, locker rooms, and 2 group classes/month', 79.99, 3),
('Yearly Elite', 'Unlimited access to all facilities and classes', 299.99, 12);

COMMIT;

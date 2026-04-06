-- Create products table
CREATE TABLE IF NOT EXISTS products (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  description TEXT,
  price DECIMAL(10, 2) NOT NULL,
  voltage TEXT,
  capacity TEXT,
  category TEXT NOT NULL DEFAULT 'electric-bike',
  image_url TEXT,
  features TEXT[],
  in_stock BOOLEAN DEFAULT true,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create reviews table
CREATE TABLE IF NOT EXISTS reviews (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  customer_name TEXT NOT NULL,
  location TEXT,
  rating INTEGER NOT NULL CHECK (rating >= 1 AND rating <= 5),
  review_text TEXT NOT NULL,
  product_id UUID REFERENCES products(id) ON DELETE SET NULL,
  verified BOOLEAN DEFAULT false,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create contact_submissions table
CREATE TABLE IF NOT EXISTS contact_submissions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT,
  message TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  is_read BOOLEAN DEFAULT false
);

-- Enable RLS on all tables
ALTER TABLE products ENABLE ROW LEVEL SECURITY;
ALTER TABLE reviews ENABLE ROW LEVEL SECURITY;
ALTER TABLE contact_submissions ENABLE ROW LEVEL SECURITY;

-- Products: Allow public read access
CREATE POLICY "Allow public read access to products" ON products
  FOR SELECT USING (true);

-- Reviews: Allow public read access
CREATE POLICY "Allow public read access to reviews" ON reviews
  FOR SELECT USING (true);

-- Contact submissions: Allow public insert
CREATE POLICY "Allow public insert to contact_submissions" ON contact_submissions
  FOR INSERT WITH CHECK (true);

-- Admin policies for authenticated users with admin metadata
CREATE POLICY "Allow admin full access to products" ON products
  FOR ALL USING (
    (SELECT (auth.jwt() -> 'user_metadata' ->> 'is_admin')::boolean)
  );

CREATE POLICY "Allow admin full access to reviews" ON reviews
  FOR ALL USING (
    (SELECT (auth.jwt() -> 'user_metadata' ->> 'is_admin')::boolean)
  );

CREATE POLICY "Allow admin full access to contact_submissions" ON contact_submissions
  FOR ALL USING (
    (SELECT (auth.jwt() -> 'user_metadata' ->> 'is_admin')::boolean)
  );

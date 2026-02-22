-- Create Announcements Table in Supabase
-- Run this in Supabase SQL Editor

CREATE TABLE announcements (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  content TEXT NOT NULL,
  from_date TIMESTAMP WITH TIME ZONE NOT NULL,
  to_date TIMESTAMP WITH TIME ZONE NOT NULL,
  display_duration_minutes INTEGER DEFAULT 5 CHECK (display_duration_minutes >= 0),
  is_closable BOOLEAN DEFAULT true,
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Disable RLS (or create policies)
ALTER TABLE announcements DISABLE ROW LEVEL SECURITY;

-- Create index for faster queries
CREATE INDEX idx_announcements_active_dates ON announcements(is_active, from_date, to_date);

-- Example insert (optional - for testing)
-- INSERT INTO announcements (content, from_date, to_date, display_duration_minutes, is_closable, is_active) VALUES
-- (
--   '🎉 Special Offer: Get 20% off on all products this month!',
--   NOW(),
--   NOW() + INTERVAL '30 days',
--   5,
--   true,
--   true
-- );


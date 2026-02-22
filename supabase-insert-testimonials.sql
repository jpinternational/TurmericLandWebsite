-- Insert Static Testimonial Data into Supabase
-- Run this in Supabase SQL Editor

-- Option 1: Using local image paths (from /public/Images folder)
INSERT INTO testimonials (name, review_text, profile_image_url, rating) VALUES
(
  'Ramesh K',
  'We''ve been sourcing from Turmericland for over three years, and their consistency in quality and timely delivery is unmatched. They truly set the standard for excellence.',
  '/Images/profile1.svg',
  5
),
(
  'Sarah L',
  'Turmericland''s products meet our international standards every time. Their attention to purity and packaging has helped us earn the trust of our customers globally.',
  '/Images/profile2.svg',
  5
),
(
  'David M',
  'From sourcing to shipment, their team maintains exceptional professionalism. We appreciate their transparent process and strong commitment to quality.',
  '/Images/profile3.svg',
  5
);

-- Option 2: If you upload images to Supabase Storage first, use those URLs instead:
-- Replace 'YOUR_SUPABASE_URL' with your actual Supabase project URL
-- Example:
-- INSERT INTO testimonials (name, review_text, profile_image_url, rating) VALUES
-- (
--   'Ramesh K',
--   'We''ve been sourcing from Turmericland for over three years, and their consistency in quality and timely delivery is unmatched. They truly set the standard for excellence.',
--   'https://YOUR_SUPABASE_URL.supabase.co/storage/v1/object/public/testimonials/profile1.svg',
--   5
-- ),
-- (
--   'Sarah L',
--   'Turmericland''s products meet our international standards every time. Their attention to purity and packaging has helped us earn the trust of our customers globally.',
--   'https://YOUR_SUPABASE_URL.supabase.co/storage/v1/object/public/testimonials/profile2.svg',
--   5
-- ),
-- (
--   'David M',
--   'From sourcing to shipment, their team maintains exceptional professionalism. We appreciate their transparent process and strong commitment to quality.',
--   'https://YOUR_SUPABASE_URL.supabase.co/storage/v1/object/public/testimonials/profile3.svg',
--   5
-- );


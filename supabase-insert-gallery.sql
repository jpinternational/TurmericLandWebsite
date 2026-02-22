-- Insert Static Gallery Data into Supabase
-- Run this in Supabase SQL Editor

-- Option 1: Using local image paths (from /public/Images folder)
INSERT INTO gallery_images (title, image_url, display_order) VALUES
(
  'A large body of water surrounded by mountains',
  '/Images/1.jpeg',
  1
),
(
  'Abstract streaks of pink and blue on black',
  '/Images/2.jpeg',
  2
),
(
  'Mountain Summit',
  '/Images/3.jpeg',
  3
),
(
  'Alpine Landscape',
  '/Images/4.jpeg',
  4
),
(
  'Mountain Range',
  '/Images/5.jpeg',
  5
),
(
  'Mountain Wilderness',
  '/Images/6.jpeg',
  6
),
(
  'Mountain Trail',
  '/Images/7.jpeg',
  7
);

-- Option 2: If you upload images to Supabase Storage first, use those URLs instead:
-- Replace 'YOUR_SUPABASE_URL' with your actual Supabase project URL
-- Example:
-- INSERT INTO gallery_images (title, image_url, display_order) VALUES
-- (
--   'A large body of water surrounded by mountains',
--   'https://YOUR_SUPABASE_URL.supabase.co/storage/v1/object/public/gallery/1.jpeg',
--   1
-- ),
-- (
--   'Abstract streaks of pink and blue on black',
--   'https://YOUR_SUPABASE_URL.supabase.co/storage/v1/object/public/gallery/2.jpeg',
--   2
-- ),
-- ... (continue for all images)


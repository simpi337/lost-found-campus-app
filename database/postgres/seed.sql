-- Sample seed data (run after tables are created by Alembic)
-- Passwords are bcrypt of "password123"

INSERT INTO users (id, name, email, college_id, hashed_password, is_active, is_admin, created_at)
VALUES
  (uuid_generate_v4(), 'Admin User', 'admin@college.edu', 'ADMIN001',
   '$2b$12$EixZaYVK1fsbw1ZfbX3OXePaWxn96p36WQoeG6Lruj3vjPGga31lW', true, true, NOW()),
  (uuid_generate_v4(), 'Rahul Sharma', 'rahul@college.edu', '2021CS001',
   '$2b$12$EixZaYVK1fsbw1ZfbX3OXePaWxn96p36WQoeG6Lruj3vjPGga31lW', true, false, NOW()),
  (uuid_generate_v4(), 'Priya Patel', 'priya@college.edu', '2022EC042',
   '$2b$12$EixZaYVK1fsbw1ZfbX3OXePaWxn96p36WQoeG6Lruj3vjPGga31lW', true, false, NOW())
ON CONFLICT DO NOTHING;

-- Up Migration
-- seed.sql

-- Customers (5 users)
INSERT INTO customers (name, email, phone_number) VALUES
('John Doe', 'john@example.com', '9876543210'),
('Jane Smith', 'jane@example.com', '9876543211'),
('Bob Wilson', 'bob@example.com', '9876543212'),
('Alice Brown', 'alice@example.com', '9876543213'),
('Charlie Davis', 'charlie@example.com', '9876543214');

-- Providers (5 workers)
INSERT INTO providers (name, email, phone_number, available) VALUES
('Ram Kumar', 'ram@provider.com', '9123456780', true),
('Shyam Singh', 'shyam@provider.com', '9123456781', true),
('Geeta Sharma', 'geeta@provider.com', '9123456782', true),
('Mohan Rao', 'mohan@provider.com', '9123456783', false),
('Priya Patel', 'priya@provider.com', '9123456784', true);

-- Bookings (Different statuses for testing)
INSERT INTO bookings (customer_id, provider_id, service_type, description, scheduled_time, address, status, retry_count) VALUES
-- John's bookings
(1, 1, 'cleaning', 'Deep cleaning required', '2026-01-22 10:00:00', '123 MG Road, Bengaluru', 'in_progress', 0),
(1, 2, 'plumbing', 'Leaking pipe fix', '2026-01-23 14:00:00', '123 MG Road, Bengaluru', 'assign', 0),
(1, NULL, 'painting', 'Bedroom painting', '2026-01-25 09:00:00', '123 MG Road, Bengaluru', 'unassigned', 1),

-- Jane's bookings
(2, 3, 'civil', 'Wall repair work', '2026-01-21 11:00:00', '456 Indiranagar, Bengaluru', 'completed', 0),
(2, 1, 'cleaning', 'Post-construction cleaning', '2026-01-24 15:00:00', '456 Indiranagar, Bengaluru', 'assigned', 0),

-- Bob's bookings
(3, 2, 'plumbing', 'Bathroom renovation', '2026-01-20 08:00:00', '789 Whitefield, Bengaluru', 'rejected', 0),
(3, NULL, 'others', 'AC repair', '2026-01-26 16:00:00', '789 Whitefield, Bengaluru', 'pending', 0),

-- Alice's bookings
(4, 3, 'painting', 'Exterior painting', '2026-01-19 10:00:00', '321 Koramangala, Bengaluru', 'completed', 0),
(4, 5, 'cleaning', 'Regular house cleaning', '2026-01-27 12:00:00', '321 Koramangala, Bengaluru', 'assigned', 0),

-- Charlie's bookings
(5, NULL, 'civil', 'Roof waterproofing', '2026-01-28 09:00:00', '654 HSR Layout, Bengaluru', 'canceled', 0);

-- Booking Events (Timeline history)
INSERT INTO booking_events (booking_id, old_status, new_status, change_by, notes) VALUES
-- Booking #1 history (in_progress)
(1, 'pending', 'assigned', 'admin', 'Assigned to Ram Kumar'),
(1, 'assigned', 'in_progress', 'provider', 'Ram started the job'),

-- Booking #4 history (completed)
(4, 'pending', 'assigned', 'admin', 'Assigned to Geeta Sharma'),
(4, 'assigned', 'in_progress', 'provider', 'Geeta started work'),
(4, 'in_progress', 'completed', 'provider', 'Job completed successfully'),

-- Booking #6 history (rejected)
(6, 'pending', 'assigned', 'admin', 'Assigned to Shyam Singh'),
(6, 'assigned', 'rejected', 'provider', 'Shyam rejected - too far'),

-- Booking #8 history (completed)
(8, 'pending', 'assigned', 'system', 'Auto-assigned to Geeta'),
(8, 'assigned', 'in_progress', 'provider', 'Started painting'),
(8, 'in_progress', 'completed', 'provider', 'Painting finished'),

-- Booking #10 history (canceled)
(10, 'pending', 'canceled', 'customer', 'Customer canceled - postponed');

-- Down Migration
DELETE FROM booking_events WHERE booking_id IN (1, 2, 3, 4, 5, 6, 7, 8, 9, 10);

-- Delete bookings
DELETE FROM bookings WHERE id IN (1, 2, 3, 4, 5, 6, 7, 8, 9, 10);

-- Delete providers
DELETE FROM providers WHERE email IN (
  'ram@provider.com',
  'shyam@provider.com',
  'geeta@provider.com',
  'mohan@provider.com',
  'priya@provider.com'
);

-- Delete customers
DELETE FROM customers WHERE email IN (
  'john@example.com',
  'jane@example.com',
  'bob@example.com',
  'alice@example.com',
  'charlie@example.com'
);
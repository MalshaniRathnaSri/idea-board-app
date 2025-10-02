INSERT INTO ideas (text, upvotes)
VALUES
('First idea for testing', 3),
('Another idea to try', 5)
ON CONFLICT DO NOTHING;

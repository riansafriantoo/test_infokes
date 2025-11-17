INSERT INTO folders (name, parent_id) VALUES
('root', NULL),
('Documents', 1),
('Pictures', 1),
('Work', 2),
('Personal', 2),
('Vacations', 3),
('2024', 6),
('Projects', 4);


INSERT INTO files (folder_id, name, size, mime_type) VALUES
(2, 'resume.pdf', 12345, 'application/pdf'),
(7, 'beach.jpg', 23456, 'image/jpeg'),
(8, 'todo.txt', 123, 'text/plain');
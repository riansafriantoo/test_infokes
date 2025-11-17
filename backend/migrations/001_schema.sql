-- folders table: hierarchical via parent_id
CREATE TABLE folders (
    id BIGSERIAL PRIMARY KEY,
    name TEXT NOT NULL,
    parent_id BIGINT REFERENCES folders(id) ON DELETE CASCADE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT now()
);


-- files table (optional / bonus)
CREATE TABLE files (
    id BIGSERIAL PRIMARY KEY,
    folder_id BIGINT REFERENCES folders(id) ON DELETE CASCADE,
    name TEXT NOT NULL,
    size BIGINT DEFAULT 0,
    mime_type TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT now()
);


CREATE INDEX idx_folders_parent ON folders(parent_id);
CREATE INDEX idx_files_folder ON files(folder_id);
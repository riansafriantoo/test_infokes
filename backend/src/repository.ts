import { query } from './db';


export type Folder = { id: number; name: string; parent_id: number | null };
export type FileRow = { id: number; folder_id: number; name: string; size: number; mime_type: string };


export const FolderRepo = {
async all(): Promise<Folder[]> {
return query<Folder>('SELECT id, name, parent_id FROM folders ORDER BY id');
},
async children(parentId: number): Promise<Folder[]> {
return query<Folder>('SELECT id, name, parent_id FROM folders WHERE parent_id = $1 ORDER BY name', [parentId]);
},
async files(folderId: number): Promise<FileRow[]> {
return query<FileRow>('SELECT id, folder_id, name, size, mime_type FROM files WHERE folder_id = $1 ORDER BY name', [folderId]);
}
};
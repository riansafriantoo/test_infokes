import axios from 'axios';
const api = axios.create({ baseURL: import.meta.env.VITE_API_BASE || 'http://localhost:3000' });


export type Folder = { id: number; name: string; parent_id: number | null };
export type FileRow = { id: number; folder_id: number; name: string; size: number; mime_type: string };


export async function fetchAllFolders() {
const res = await api.get('/api/folders');
return res.data.data as Folder[];
}


export async function fetchChildren(folderId: number) {
const res = await api.get(`/api/folders/${folderId}/children`);
return res.data.data as Folder[];
}


export async function fetchFiles(folderId: number) {
const res = await api.get(`/api/folders/${folderId}/files`);
return res.data.data as FileRow[];
}
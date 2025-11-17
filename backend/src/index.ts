import { Elysia } from 'elysia';
import { z } from 'zod';
import { FolderRepo } from './repository';


const app = new Elysia();


app.get('/api/folders', async () => {
// return all folders (flat list) to let frontend build tree
const folders = await FolderRepo.all();
return { data: folders };
});


app.get('/api/folders/:id/children', ({ params }) => {
const id = Number((params as any).id);
return FolderRepo.children(id).then(data => ({ data }));
});


app.get('/api/folders/:id/files', ({ params }) => {
const id = Number((params as any).id);
return FolderRepo.files(id).then(data => ({ data }));
});


app.listen( { port: Number(process.env.PORT || 3000) }).then(() => {
console.log('Server listening on port', process.env.PORT || 3000);
});
import { Pool } from 'pg';


const pool = new Pool({
connectionString: process.env.DATABASE_URL || 'postgresql://postgres:postgres@localhost:5432/explorer'
});


export async function query<T = any>(text: string, params?: any[]) {
const res = await pool.query<T>(text, params);
return res.rows;
}


export default pool;
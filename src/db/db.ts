import {Pool, QueryResult} from "pg"
import dotenv from "dotenv"
dotenv.config()



const pool = new Pool({
    connectionString:process.env.DATABASE_URL as string
})



export async function query(text:any,param?:any[]):Promise<QueryResult> {
    const start = Date.now()


    try {
    const result = await pool.query(text,param)

    const duration = Date.now() - start

    // console.log(`executed query, ${{text,duration,rows:result.rowCount }}`);
    return result
    


    } catch (error) {
        console.log(error);
   throw error
        
    }
}



import { query } from "../db/db"



export const createPostsTable = async()=>{

    const postsTableQuery = `
    CREATE TABLE IF NOT EXISTS posts(
    id SERIAL PRIMARY KEY,
    title VARCHAR(255),
    content TEXT,
    user_id INTEGER REFERENCES users(id) ON DELETE CASCADE,
    create_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
    )
    `

    try {
        await query(postsTableQuery)
        console.log("posts table created successfully");
        
    } catch (error) {
        console.log("an error occured while trying to create post table");
        
    }
}


export const createPost = async(title:string,content:string,userId:number)=>{


    const createPostQuery = `
    INSERT INTO posts(title,content,user_id)
   VALUES ($1,$2,$3)
   RETURNING *
    `

    try {
        const res = await query(createPostQuery,[title,content,userId])

        console.log(res);
        

    } catch (error) {
        
        console.log("an error occured when trying to add post to database");
        
    }


}


export const deletePost = async(postId:number)=>{


    const createDeleteQuery = `
   DELETE FROM posts
   WHERE id = ${postId}
   RETURNING *
    `

    try {
        const res = await query(createDeleteQuery)

        console.log(res);
        

    } catch (error) {
        
        console.log("an error occured when trying to add post to database");
        
    }


}
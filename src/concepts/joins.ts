import { query } from "../db/db"


// INNER JOIN
export const getUsersWithPosts = async()=>{
const queryForUsersWithPosts = `
SELECT users.id ,users.email, posts.title
FROM users
INNER JOIN posts ON users.id = posts.user_id 
`
try {
    const res = await query(queryForUsersWithPosts)
    console.log(res.rows);
    
} catch (error) {
    

console.log("an error occured",error);


}


}


// LEFT JOIN

export const getAllUsersWithTheirPosts = async()=>{

    const queryForAllUsersWithThierPosts = `
    SELECT users.id, users.email,posts.title
    FROM users
    LEFT JOIN posts ON users.id = posts.user_id
    `


    try {
        const res = await query(queryForAllUsersWithThierPosts)
        console.log(res.rows);
        
    } catch (error) {
        
    
    console.log("an error occured",error);
    
    
    }
    

}
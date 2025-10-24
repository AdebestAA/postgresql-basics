import {query} from "../db/db"

export const createUsersTable = async()=>{
    const createUserQuery = `
    CREATE TABLE IF NOT EXISTS users(
    id SERIAL PRIMARY KEY,
    username VARCHAR(50) UNIQUE NOT NULL,
    email VARCHAR(255) UNIQUE NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
    )
    `


    try {
        await query(createUserQuery)
        console.log("table created successfully");
        
    } catch (error) {
        console.error("an error occured couldn't create table", error)
    }
}


export const addUserToTable = async(username:string,email:string)=>{

    const userQuery = `
    INSERT INTO users (username,email)
    VALUES ($1, $2)
    RETURNING *
 
    `

    try {
       const res =  await query(userQuery,[username,email])
       console.log(res);
       console.log("user added successfully",res.rows[0]);
       
        
    } catch (error) {
        console.log(error);
        
    }
}


export const fetchAllUsers = async()=>{

    const userQuery = `
    SELECT * FROM users
    `
   try {
    const res = await query(userQuery)
console.log(res);
console.log("using rows",res.rows);


   } catch (error) {
    console.log(error);
    
   }
    
}

export const updateUserInfo = async(email:string, newUsername:string)=>{
// UPDATE USERNAME OF THE USER
    const userQuery = `
    UPDATE users
    SET username = $2
    WHERE email = $1
    RETURNING * 
    `


    try {
        const res = await query(userQuery,[email,newUsername])
        if (res.rows.length > 0 ) {
            console.log("updated user info successfully", res.rows[0])
        }
        else{
            console.log(res);
            console.log("user with this email doesn't exist");
            
        }
    } catch (error) {
        
        console.log(error);
        
        console.log("an error eccured");
        
    }
}

export const deleteUser = async(username:string)=>{

const userQuery = `
DELETE FROM users
WHERE username = $1
RETURNING *
`

try {
    const res = await query(userQuery,[username])
    if (res.rows.length > 0 ) {
        console.log("deleted user info successfully", res.rows[0])
    }
    else{
        console.log(res);
        console.log("user with this username doesn't exist");
        
    }

} catch (error) {
    
}

}
import { addUserToTable, createUsersTable, deleteUser, fetchAllUsers, updateUserInfo } from "./concepts/basic-queries";
import { paginateUsers, sortUsers, whereFiltering } from "./concepts/filtering-sorting";
import { getAllUsersWithTheirPosts, getUsersWithPosts } from "./concepts/joins";
import { createPost, createPostsTable, deletePost } from "./concepts/relationships";



// test basic queries
const testBasicQueries = async()=>{


    try {

        // CREATE USER TABLE
        // await createUsersTable()

        // ADD USER TO TABLE 
        // await addUserToTable("jennifer","jennifer@gmail.com")
        

        // FETCH ALL USERS FROM TABLE 
        // await fetchAllUsers()

        // UPDATE USER INFO
        // await updateUserInfo("sholaky@gmail","james")


        // DELETE USERINFO using username
// await deleteUser("james")
    
        
    } catch (error) {
        console.log("could not create basic queries");
        
    }
}



const testFilteringAndSorting = async()=>{

try {
    // WHERE FILTERING
// await whereFiltering("username LIKE 'j%'")

// SORTING
// await sortUsers("created_at","DESC")

// PAGINATION
// await paginateUsers("2","0")


// RELATIONSHIP
// CREATE NEW TABLE FOR POSTS 
// await createPostsTable()


//  (creating new post and using user_id as a foreign key)

// await createPost("fifth post","postgress been fun cant even like fr",14)

// delete some post form posts table

// await deletePost(10)

} catch (error) {
    console.log("could not filter and sort the queries ");
    
}

}



const joinQueries =async ()=> {
    try {
        
    //    await getUsersWithPosts()
    await getAllUsersWithTheirPosts()
    } catch (error) {
        console.log("an error occured");
        
    }
}

const testAllQueries = async()=>{
// testBasicQueries()

// testFilteringAndSorting()

joinQueries()

}

testAllQueries()

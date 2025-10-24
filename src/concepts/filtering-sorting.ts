import { query } from "../db/db";

// WHERE 

export const whereFiltering = async(condition:string)=>{
const filterQuery = `
SELECT * FROM users
WHERE ${condition}
`


try {
    const res = await query(filterQuery)
    console.log(res.rows);
    
    
} catch (error) {
    console.log("an error occured ",error);
    
    
}


}



// SORTING
export const sortUsers = async(column:string,order:string="ASC")=>{
const sortQuery = `
SELECT * FROM users
ORDER BY ${column} ${order}
`

try {
    const res = await query(sortQuery)
    console.log(res.rows);
    
    
} catch (error) {
    console.log("an error occured ",error);
    
    
}


}


export const paginateUsers = async(limit:string,offset:string)=>{

    const paginateQuery = `
    SELECT * FROM users
    LIMIT $1 OFFSET $2
    `

    try {
        const res = await query(paginateQuery,[limit,offset])
        console.log(res.rows);
        
    } catch (error) {
        console.log("an error occured", error);
        
    }

}
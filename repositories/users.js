const pool =require('../config/db');
const usersQueries=require('../queries/users');
const {hashPassword}=require('../utils/passwordHelper')



    const createUser =( first_name, last_name,username, dob, address, place, city, district, state, email, phone, password)=>{
    const hashedPassword=hashPassword(password);
    return new Promise((resolve,reject)=>{
    
        pool.query(usersQueries.addUser,[ first_name, last_name,username, dob, address, place, city, district, state, email, phone,hashedPassword],(error,results)=>{
    if(error) {
        reject(error)
    }else{
        const userid=results.rows? results.rows[0].id:undefined
        resolve(userid);
    }

   })
    })
}

const getUserByUsername=(username)=>{
    return new Promise((resolve,reject)=>{
        pool.query(usersQueries.getUserByUsername,[username],(error,results)=>{
        if(error){
            reject(error);
        }else{
            resolve(results.rows);
        }
        
    })
    })
}



const getUserByUserId=(userid)=>{
    return new Promise((resolve,reject)=>{
        pool.query(usersQueries.getUserByUserId,[userid],(error,results)=>{
        if(error){
            reject(error);
        }else{
            resolve(results.rows);
        }
        
    })
    })
}



const getUserRolesByUserId=(userid)=>{
    return new Promise((resolve,reject)=>{
        pool.query(usersQueries. getUserRolesByUserId,[userid],(error,results)=>{
        if(error){
            reject(error);
        }else{
            resolve(results.rows);
        }
        
    })
    })
}
module.exports={
    createUser,
    getUserByUsername,
    getUserByUserId,
    getUserRolesByUserId
}
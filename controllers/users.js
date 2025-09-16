const usersRepository= require('../repositories/users');
const ErrorResponse=require('../utils/errorResponse');
const asyncHandler=require('../middlewares/asyncHandler');
const{createjwt}=require('../utils/jwtHelper')
const{compareWithHashedPassword}=require('../utils/passwordHelper')

const createUser =asyncHandler(async (req,res,next)=>{
const { first_name, last_name,username, dob, address, place, city, district, state, email, phone, password } = req.body;

const users=await usersRepository.getUserByUsername(username);
if(users&&users.length>0){
return next(new ErrorResponse(`Username(${username}) already taken`,400))
}
const userId= await usersRepository.createUser( first_name, last_name,username, dob, address, place, city, district, state, email, phone, password)
 const token=createjwt(userId);
 if(userId){
    res.status(201).json({success:true,
      data:{message:"User created succesfully",username:username, token:token},
    });
 }

});



const login =asyncHandler(async (req,res,next)=>{
const {username, password } = req.body;
const users=await usersRepository.getUserByUsername(username);
    if(!users || users.length== 0){
      return next(new ErrorResponse(`invalid credentials`,400));
    }
   
    const user = users[0];
const isValid=compareWithHashedPassword(password,user.password)
    
   if(isValid){
       const token= createjwt(user.id);
          return res.status(200).json({message:"Logged in successfully",user:{
       first_name:user.first_name,
       

       },token:token});
   }
    return next(new ErrorResponse(`invalid credentials`,400));
});
module.exports={
 createUser,
 login
}

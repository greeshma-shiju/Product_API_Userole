const pool =require('../config/db');
const productQueries=require('../queries/products');

const getAllProducts=()=>{
    return new Promise((resolve,reject)=>{
        pool.query(productQueries.getAllProducts,(error,results)=>
    {
        if(error){
            reject(error);
        }else{
            resolve(results.rows)
        }
         })
 })
}

const getProductById=(id)=>{
    return new Promise((resolve,reject)=>{
        pool.query(productQueries.getProductById,[id],(error,results)=>{
        if(error){
            reject(error);
        }else{
            resolve(results.rows);
        }
        
    })
    })
}



const createNewProduct =(title, image, price, offerPrice)=>{
    return new Promise((resolve,reject)=>{
        pool.query(productQueries.addProduct,[title, image, price, offerPrice],(error,results)=>{
    if(error) {
        reject(error)
    }else{
        resolve(true);
    }

   })
    })
}

const checkProductExistByid=(id)=>{
    
    return new Promise((resolve,reject)=>{
        pool.query(productQueries.getProductById,[id],(error,results)=>{
        if(error){
            resolve(false);
        }else{
            resolve(results.rows.length>0);
        }
        
    })
    })
}

const updateProduct=(id,title, image, price, offerPrice)=>
{
    return new Promise((resolve,reject)=>{
         pool.query(productQueries.updateProduct,[title, image, price, offerPrice,id],(error,results)=>{
    if(error){
        reject(error);
    }else{
        resolve(results.rows);
    }
     })
    })
}

 const deleteProductRep=(id)=>{
    return new Promise((resolve,reject)=>{
        pool.query(productQueries.removeProduct,[id],(error,results)=>{
       if(error){
        reject(error);
       }else{
        resolve(results.rows);
       }
     })
    })
}
module.exports={
    getAllProducts,
    getProductById,
    createNewProduct,
    checkProductExistByid,
    updateProduct,
    deleteProductRep
}

const productRepository= require('../repositories/products');
const ErrorResponse=require('../utils/errorResponse')
const asyncHandler=require('../middlewares/asyncHandler')

const getProducts = asyncHandler(async (req,res,next)=>{
    
     const products=await productRepository.getAllProducts();
    res.status(200).json({success:true,data:products});
   
});

const getProduct =asyncHandler(async (req,res,next)=>{
    const id=req.params.id;
      const product= await productRepository.getProductById(id);
      if(product && product.length){
       return res.status(200).json({success:true,data:product});
      }
      next(new ErrorResponse(`Product doesn't exist with id ${id}`,404))
});


const createProduct =asyncHandler(async (req,res,next)=>{
const { title, image, price, offerPrice } = req.body;
 const created= await productRepository.createNewProduct( title, image, price, offerPrice)
 if(created){
    res.status(201).json({success:true,data:{message:"Product created succesfully"}})
 }


   
});


const updateProduct =asyncHandler(async (req,res,next)=>{
    const{title, image, price, offerPrice}=req.body;
    const id=req.params.id;
    
       const recordExist=await productRepository.checkProductExistByid(id); 
       if(recordExist){
     await productRepository.updateProduct(id,title,image,price,offerPrice)
      res.status(200).json({message:"Successfully updated product"});
    }
    
     else{
        next(new ErrorResponse(`Product doesn't exist with id ${id}`,404))
    
}
   
});


const deleteProduct =asyncHandler(async(req,res,next)=>{
     const id=req.params.id;
     
      const recordExist=await productRepository.checkProductExistByid(id);
      if(recordExist){
     await productRepository.deleteProductRep(id)
      res.status(200).json({message:"Successfully removed product"});  
     }
   else{
       next(new ErrorResponse(`Product doesn't exist with id ${id}`,404))
    
   }
  
   
    });
module.exports={
    getProducts,
    getProduct,
    createProduct,
    updateProduct,
    deleteProduct
    }
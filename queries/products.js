

const getAllProducts = "SELECT id, title, image, price, offerPrice FROM products";
const getProductById = "SELECT id, title, image, price, offerPrice FROM products WHERE id = $1";
const addProduct = "INSERT INTO products (title, image, price, offerPrice)VALUES ($1, $2, $3, $4)";
const updateProduct="UPDATE products set title=$1,image=$2,price=$3,offerPrice=$4 WHERE id=$5";
const removeProduct="DELETE FROM products WHERE id=$1";
module.exports = {
    getAllProducts,
    getProductById,
    addProduct,
    updateProduct,
    removeProduct
};

const express = require('express');
const productController = require('../controller/productController');
const router = express.Router();



router.post('/create/product', productController.createProduct);
router.get('/products', productController.AllProducts);
router.get('/product/:id', productController.singleProduct);
router.put('/update/product/:id', productController.updateProduct);
router.delete('/delete/product/:id', productController.deleteProduct);

module.exports = router;
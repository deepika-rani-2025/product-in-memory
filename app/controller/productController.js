const Product = require('../model/product');

class ProductController {

    async createProduct(req, res) {
        try {
            const { name, price, inStock, description } = req.body;
            const product = new Product({
                 name,
                 price, 
                 description,
                 inStock 
                });
            await product.save();
            res.status(201).json(product);
        } catch (err) {
            res.status(500).json({ message: "error creating user", error: err.message });
        }
    };

    async AllProducts(req, res) {
        try {
            const products = await Product.find();
            res.status(200).json(products);
        } catch (err) {
            res.status(500).json({ message: "error fetching products", error: err.message });
        }
    };

    async singleProduct(req, res) {
        const { id } = req.params;
        try {
            const product = await Product.findById(id);
            if (!product) {
                return res.status(404).json({ message: "Product not found" });
            }
            res.status(200).json(product);
        } catch (err) {
            res.status(500).json({ message: "error fetching product", error: err.message });
        }
    };

    async updateProduct(req, res) {
        const { id } = req.params;
        try {
            const product = await Product.findByIdAndUpdate(id, req.body, { new: true });
            if (!product) {
                return res.status(404).json({ message: "Product not found" });
            }
            res.status(200).json(product);
        } catch (err) {
            res.status(500).json({ message: "error updating product", error: err.message });
        }
    };

    async deleteProduct(req, res) {
        const { id } = req.params;
        try {
            const product = await Product.findByIdAndDelete(id);
            if (!product) {
                return res.status(404).json({ message: "Product not found" });
            }
            res.status(200).json({ message: "Product deleted successfully" });
        } catch (err) {
            res.status(500).json({ message: "error deleting product", error: err.message });
        }
    };

} 

module.exports = new ProductController();
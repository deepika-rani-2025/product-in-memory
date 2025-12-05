const Product = require("../model/productMemory");

class MemoryController {
  async AllMemoryData(req, res) {
    try {
      const products = await Product.find();
      res.status(200).json(products);
    } catch (err) {
      res.status(500).json({ error: "Internal server Error" });
    }
  }

  async createMemoryData(req, res) {
    try {
      const { name, price, inStock } = req.body;
      if (!name || !price || !inStock === undefined) {
        return res.status(400).json({ error: "All fields are required" });
      }
      const newProduct = await Product.create({ name, price, inStock });

      res.status(201).json(newProduct);
    } catch (err) {
      res.status(500).json({ error: "Internal server Error" });
    }
  }

  async singleMemoryData(req, res) {
    try {
      const product = await Product.findById(req.params.id);
      if (!product) {
        return res.status(404).json({ error: "Product not found" });
      }
      res.status(200).json(product);
    } catch (error) {
      res.status(500).json({ error: "Internal server error or Invalid ID" });
    }
  }

  async updateMemory(req, res) {
    try {
      const product = await Product.findByIdAndUpdate(req.params.id, req.body);

      if (!product) {
        return res.status(404).json({ error: "Product not found" });
      }
      res.status(200).json(product);
    } catch (error) {
      res.status(500).json({ error: "Internal server Error" });
    }
  }

  async deleteMemory(req, res) {
    try {
      const product = await Product.findByIdAndDelete(req.params.id);

      if (!product) {
        return res.status(404).json({ error: "Product not found" });
      }
      res.status(200).json({
        message: "Product successfully deleted",
        deletedProduct: product,
      });
    } catch (error) {
      res.status(500).json({ error: "Intenal server error" });
    }
  }
}

module.exports = new MemoryController();

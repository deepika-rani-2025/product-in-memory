const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const ProductSchema = new Schema({
  name: {
    type: String,
    required: true
  },
  price: {
    type: Number,
    required: true
  },
    description: {
    type: String,
    required: true
  },
    inStock: {
    type: Boolean,
    default: true
  }
});

const Product = mongoose.model('Product', ProductSchema);

module.exports = Product;
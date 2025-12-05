
const products = [];


// simple ObjectId-like generator (24 hex chars)
function generateId() {
// timestamp + random
return (Date.now().toString(16) + Math.floor(Math.random() * 1e8).toString(16)).padEnd(24, '0');
}


const Product = {
// find all
async find() {
// return a shallow copy 
return [...products];
},


// find by id
async findById(id) {
return products.find((p) => p._id === id) || null;
},



async create(data) {
const now = new Date().toISOString();
const doc = {
_id: generateId(),
name: data.name,
description: data.description || '',
price: typeof data.price === 'number' ? data.price : Number(data.price) || 0,
inStock: data.inStock === undefined ? true : !!data.inStock,
createdAt: now,
updatedAt: now,
};
products.push(doc);
return doc;
},


async findByIdAndUpdate(id, updates = {}) {
const idx = products.findIndex((p) => p._id === id);
if (idx === -1) return null;


const existing = products[idx];
const now = new Date().toISOString();
const updated = {
...existing,
...updates,
price: updates.price !== undefined ? Number(updates.price) : existing.price,
updatedAt: now,
};
products[idx] = updated;
return updated;
},


// find by id and delete
async findByIdAndDelete(id) {
const idx = products.findIndex((p) => p._id === id);
if (idx === -1) return null;
const [deleted] = products.splice(idx, 1);
return deleted;
},

async _clearAll() {
products.length = 0;
},
};


module.exports = Product;
const express = require('express');
const router = express.Router();
const memoryController = require('../controller/MemoryController');

router.get('/memory', memoryController.AllMemoryData);
router.post('/memory/create', memoryController.createMemoryData);
router.get('/memory/:id',memoryController.singleMemoryData);
router.put('/update/memory/:id',memoryController.updateMemory);
router.delete('/delete/memory/:id',memoryController.deleteMemory);

module.exports = router;
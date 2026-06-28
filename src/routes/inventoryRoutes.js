const express = require('express');

const {
  listItems,
  getItem,
  createItem,
  updateItem,
  deleteItem,
} = require('../controllers/inventoryController');
const { validateInventoryRequest } = require('../middleware/validation');

const router = express.Router();

router.get('/', listItems);
router.get('/:id', getItem);
router.post('/', validateInventoryRequest, createItem);
router.put('/:id', validateInventoryRequest, updateItem);
router.delete('/:id', deleteItem);

module.exports = router;

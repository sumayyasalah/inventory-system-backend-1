const inventoryStore = require('../data/inventoryStore');
const AppError = require('../utils/AppError');

function listItems(req, res, next) {
  try {
    const { category, quantity, search } = req.query;
    let filteredItems = inventoryStore.getInventory();

    if (category) {
      filteredItems = filteredItems.filter(
        (item) => item.category.toLowerCase() === category.toLowerCase()
      );
    }

    if (quantity !== undefined) {
      const matchingQuantity = Number(quantity);
      if (!Number.isNaN(matchingQuantity)) {
        filteredItems = filteredItems.filter((item) => item.quantity === matchingQuantity);
      }
    }

    if (search) {
      const searchTerm = search.toLowerCase();
      filteredItems = filteredItems.filter((item) =>
        item.name.toLowerCase().includes(searchTerm)
      );
    }

    res.status(200).json({
      success: true,
      count: filteredItems.length,
      data: filteredItems,
    });
  } catch (error) {
    next(error);
  }
}

function getItem(req, res, next) {
  try {
    const item = inventoryStore.getItemById(req.params.id);

    if (!item) {
      return next(new AppError(404, 'Item not found'));
    }

    res.status(200).json({ success: true, data: item });
  } catch (error) {
    next(error);
  }
}

function createItem(req, res, next) {
  try {
    const newItem = inventoryStore.addItem(req.body);

    res.status(201).json({
      success: true,
      message: 'Item created successfully',
      data: newItem,
    });
  } catch (error) {
    next(error);
  }
}

function updateItem(req, res, next) {
  try {
    const updatedItem = inventoryStore.updateItem(req.params.id, req.body);

    if (!updatedItem) {
      return next(new AppError(404, 'Item not found'));
    }

    res.status(200).json({
      success: true,
      message: 'Item updated successfully',
      data: updatedItem,
    });
  } catch (error) {
    next(error);
  }
}

function deleteItem(req, res, next) {
  try {
    const removedItem = inventoryStore.deleteItem(req.params.id);

    if (!removedItem) {
      return next(new AppError(404, 'Item not found'));
    }

    res.status(200).json({
      success: true,
      message: 'Item deleted successfully',
      data: removedItem,
    });
  } catch (error) {
    next(error);
  }
}

module.exports = {
  listItems,
  getItem,
  createItem,
  updateItem,
  deleteItem,
};

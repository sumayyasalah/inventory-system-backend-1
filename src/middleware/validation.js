const AppError = require('../utils/AppError');

function validateInventoryRequest(req, res, next) {
  const { name, category, quantity } = req.body;
  const errors = [];

  if (typeof name !== 'string' || name.trim() === '') {
    errors.push('name is required');
  }

  if (typeof category !== 'string' || category.trim() === '') {
    errors.push('category is required');
  }

  if (quantity === undefined || quantity === null) {
    errors.push('quantity is required');
  } else {
    const parsedQuantity = Number(quantity);
    if (!Number.isInteger(parsedQuantity) || parsedQuantity < 0) {
      errors.push('quantity must be a non-negative integer');
    }
  }

  if (errors.length > 0) {
    return next(new AppError(400, errors.join(', ')));
  }

  req.body = {
    name: name.trim(),
    category: category.trim(),
    quantity: Number(quantity),
  };

  next();
}

module.exports = {
  validateInventoryRequest,
};

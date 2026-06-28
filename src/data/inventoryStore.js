const inventoryItems = [
  { id: 1, name: 'Laptop', category: 'Electronics', quantity: 10 },
  { id: 2, name: 'Coffee Beans', category: 'Groceries', quantity: 25 },
  { id: 3, name: 'Office Chair', category: 'Furniture', quantity: 4 },
];

let nextId = 4;

function getInventory() {
  return inventoryItems;
}

function getItemById(id) {
  return inventoryItems.find((item) => item.id === Number(id));
}

function addItem(item) {
  const newItem = {
    id: nextId,
    name: item.name,
    category: item.category,
    quantity: Number(item.quantity),
  };

  inventoryItems.push(newItem);
  nextId += 1;
  return newItem;
}

function updateItem(id, updates) {
  const item = getItemById(id);

  if (!item) {
    return null;
  }

  Object.assign(item, updates, { id: item.id });
  return item;
}

function deleteItem(id) {
  const index = inventoryItems.findIndex((item) => item.id === Number(id));

  if (index === -1) {
    return null;
  }

  const [removedItem] = inventoryItems.splice(index, 1);
  return removedItem;
}

module.exports = {
  getInventory,
  getItemById,
  addItem,
  updateItem,
  deleteItem,
};

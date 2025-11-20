const inventory = [
  { item: "Laptop", type: "import", quantity: 10 },
  { item: "Mouse", type: "import", quantity: 50 },
  { item: "Laptop", type: "export", quntity: 4 },
  { item: "Keyboard", type: "import", quantity: 20 },
  { item: "Mouse", type: "export", quantity: 10 },
];

// 1. Tính số lượng tồn kho của từng sản phẩm

function getStock(inventory) {
  const result = {};

  inventory.forEach((entry) => {
    if (!result[entry.item]) result[entry.item] = 0;

    if (entry.type === "import") {
      result[entry.item] += entry.quantity;
    } else if (entry.type === "export") {
      result[entry.item] -= entry.quantity;
    }
  });

  return result;
}

console.log("Tồn kho:", getStock(inventory));

// 2. Tìm sản phẩm có số lượng tồn kho cao nhất

function getMaxStockItem(inventory) {
  const stock = getStock(inventory);

  let bestItem = null;
  let maxQty = -Infinity;

  for (let name in stock) {
    if (stock[name] > maxQty) {
      maxQty = stock[name];
      bestItem = name;
    }
  }

  return { item: bestItem, stock: maxQty };
}

console.log("Sản phẩm tồn kho nhiều nhất:", getMaxStockItem(inventory));

// 3. Nhóm lịch sử nhập/xuất theo từng sản phẩm
function groupByItem(inventory) {
  const result = {};

  inventory.forEach((entry) => {
    if (!result[entry.item]) {
      result[entry.item] = [];
    }
    result[entry.item].push(entry);
  });

  return result;
}

console.log("Lịch sử nhập xuất:", groupByItem(inventory));

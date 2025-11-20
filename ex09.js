const transactions = [
  { id: 1, account: "A", type: "deposit", amount: 1000 },
  { id: 2, account: "B", type: "withdraw", amount: 200 },
  { id: 3, account: "A", type: "withdraw", amount: 500 },
  { id: 4, account: "C", type: "deposit", amount: 700 },
  { id: 5, account: "B", type: "deposit", amount: 300 },
];

// 1. Tính số dư cuối cùng của từng tài khoản
function getFinalBalances(transactions) {
  const result = {};

  transactions.forEach((t) => {
    if (!result[t.account]) result[t.account] = 0;

    if (t.type === "deposit") {
      result[t.account] += t.amount;
    } else if (t.type === "withdraw") {
      result[t.account] -= t.amount;
    }
  });

  return result;
}

console.log("Số dư:", getFinalBalances(transactions));

// 2 . Tìm tài khoản có số dư cao nhất

function getHighestBalanceAccount(transactions) {
  const balances = getFinalBalances(transactions);

  let bestAccount = null;
  let maxBalance = -Infinity;

  for (let acc in balances) {
    if (balances[acc] > maxBalance) {
      maxBalance = balances[acc];
      bestAccount = acc;
    }
  }

  return { account: bestAccount, balance: maxBalance };
}

console.log("Tài khoản cao nhất:", getHighestBalanceAccount(transactions));

// 3 . Nhóm giao dịch theo tài khoản
function groupTransactionsByAccount(transactions) {
  const result = {};

  transactions.forEach((t) => {
    if (!result[t.account]) {
      result[t.account] = [];
    }
    result[t.account].push(t);
  });

  return result;
}

console.log("Nhóm giao dịch:", groupTransactionsByAccount(transactions));

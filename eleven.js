const transactions = [
  { user: 'A', amount: 100 },
  { user: 'B', amount: 200 },
  { user: 'A', amount: 300 },
  { user: 'B', amount: 100 },
];

function calculateTotal(transactions) {
  const totals = {};
  for (let i = 0; i < transactions.length; i++) {
    if (!totals[transactions[i].user]) {
      totals[transactions[i].user] = 0;
    }
    totals[transactions[i].user] += transactions[i].amount;
  }
  return totals;
}

console.log(calculateTotal(transactions));

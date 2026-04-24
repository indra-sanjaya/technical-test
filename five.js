const users = [
  { id: 1, name: 'Indra', age: 25 },
  { id: 2, name: 'Ayu', age: 22 },
  { id: 3, name: 'Budi', age: 25 },
  { id: 4, name: 'Sari', age: 22 },
];

function groupByAge(users) {
  const grouped = {};
  for (const user of users) {
    if (!grouped[user.age]) {
      grouped[user.age] = [];
    }
    grouped[user.age].push(user.name);
  }
  return grouped;
}

console.log(groupByAge(users));

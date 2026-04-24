const leaves = [
  { employeeId: 1, start: '2026-04-25', end: '2026-04-27' },
  { employeeId: 1, start: '2026-04-26', end: '2026-04-28' },
  { employeeId: 2, start: '2026-04-29', end: '2026-04-30' },
];

const newLeave = {
  employeeId: 1,
  start: '2026-04-29',
  end: '2026-04-30',
};

function hasOverlap(leaves, newLeave) {
  const { employeeId, start, end } = newLeave;

  return leaves.some((leave) => {
    return leave.employeeId === employeeId && leave.start <= end && leave.end >= start;
  });
}

console.log(hasOverlap(leaves, newLeave)); // Output: true

const nums = [4, 2, 7, 2, 9, 4, 2];

function findMode(nums) {
  const frequency = {};
  let maxFreq = 0;
  for (const num of nums) {
    frequency[num] = frequency[num] ? frequency[num] + 1 : 1;
    maxFreq = Math.max(frequency[num], maxFreq);
  }

  const modes = [];
  for (const num in frequency) {
    if (frequency[num] === maxFreq) {
      modes.push(Number(num));
    }
  }
  return modes;
}
console.log(findMode(nums)); // Output: [2]

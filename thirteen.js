const str = 'aabccdeff';

function findFirstUnique(str) {
  const charCount = {};
  for (let char of str) {
    if (!charCount[char]) {
      charCount[char] = 0;
    }
    charCount[char]++;
  }
  for (let char of str) {
    if (charCount[char] === 1) {
      return char;
    }
  }
  return null;
}

console.log(findFirstUnique(str));

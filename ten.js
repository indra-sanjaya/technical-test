const string = 'A man, a plan, a canal: Panam';

function isPalindrome(string) {
  let cleaned = '';
  for (let i = 0; i < string.length; i++) {
    const char = string[i].toLowerCase();
    if (char >= 'a' && char <= 'z') {
      cleaned += char;
    }
  }
  const reversed = cleaned.split('').reverse().join('');
  return cleaned === reversed;
}

console.log(isPalindrome(string)); // Output: true

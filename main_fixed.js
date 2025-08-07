console.log('#11. JavaScript homework example file')

// #1
function isValidEmail(email) {
  const emailRegex = /^[\w.-]+@[\w.-]+\.\w+$/;
  return emailRegex.test(email);
}

console.log(isValidEmail('example@example.com')) // true
console.log(isValidEmail('invalid-email'))       // false

// #2
function isValidUrl(url) {
  const urlRegex = /^(https?:\/\/)?([\w-]+\.)+[\w-]{2,}(\/.*)?$/i;
  return urlRegex.test(url);
}

console.log(isValidUrl('https://www.example.com')) // true
console.log(isValidUrl('invalid-url'))             // false

export { isValidEmail, isValidUrl }

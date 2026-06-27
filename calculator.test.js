const { add, subtract, multiply, divide, average } = require('./calculator');

console.log('Running tests...');

console.assert(add(2, 3) === 5, 'add(2,3) should be 5');
console.assert(subtract(10, 4) === 6, 'subtract(10,4) should be 6');
console.assert(multiply(3, 4) === 12, 'multiply(3,4) should be 12');
console.assert(divide(10, 2) === 5, 'divide(10,2) should be 5');
console.assert(average([1, 2, 3]) === 2, 'average([1,2,3]) should be 2');

console.log('Done.');

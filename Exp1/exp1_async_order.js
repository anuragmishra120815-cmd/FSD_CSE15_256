// Demonstrates synchronous code, Promise microtasks and timer callbacks.
console.log("1. Synchronous: script started");

setTimeout(() => {
  console.log("4. Timer callback");
}, 0);

Promise.resolve().then(() => {
  console.log("3. Promise microtask");
});

console.log("2. Synchronous: script finished");

// Expected order:
// 1. Synchronous: script started
// 2. Synchronous: script finished
// 3. Promise microtask
// 4. Timer callback

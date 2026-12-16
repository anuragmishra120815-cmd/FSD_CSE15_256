const path = require("path");

const filePath = path.join("college", "FSD", "notes.txt");

console.log("Joined path:", filePath);
console.log("File name:", path.basename(filePath));
console.log("Extension:", path.extname(filePath));
console.log("Directory:", path.dirname(filePath));
console.log("Absolute path:", path.resolve(filePath));

// path.join() builds paths safely for the current operating system.
// path.resolve() converts a path into an absolute path.

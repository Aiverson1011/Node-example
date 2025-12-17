console.log("Hello, World");

// filesystem is a node core module
// other core modules are os, http, path
const fs = require("fs");

fs.writeFileSync("goodbye.txt", "Goodbye from Node!");


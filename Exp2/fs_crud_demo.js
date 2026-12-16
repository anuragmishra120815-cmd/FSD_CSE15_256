const fs = require("fs/promises");
const os = require("os");
const path = require("path");

async function runCrudDemo() {
  // Use an isolated temporary folder so this demo never overwrites project files.
  const demoDir = await fs.mkdtemp(path.join(os.tmpdir(), "fsd-crud-"));
  const filePath = path.join(demoDir, "notes.txt");

  try {
    // CREATE
    await fs.writeFile(filePath, "Learning Node.js file system.", "utf8");
    console.log("Created:", await fs.readFile(filePath, "utf8"));

    // READ
    const originalContent = await fs.readFile(filePath, "utf8");
    console.log("Read:", originalContent);

    // UPDATE
    await fs.appendFile(filePath, "\nPractising CRUD operations.", "utf8");
    console.log("Updated:", await fs.readFile(filePath, "utf8"));

    // DELETE
    await fs.unlink(filePath);
    console.log("Deleted notes.txt");
  } finally {
    // Remove only the temporary folder created by this script.
    await fs.rm(demoDir, { recursive: true, force: true });
  }
}

runCrudDemo().catch((error) => {
  console.error("File-system demo failed:", error.message);
  process.exitCode = 1;
});

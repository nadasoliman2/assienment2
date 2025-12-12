const fs = require("node:fs");
const path = require("node:path");
//1-Use a readable stream to read a file in chunks and log each chunk.
// const filePath = path.resolve("big.txt");

// const result = fs.createReadStream(filePath, { encoding: "utf-8" ,highWaterMark: 20});

// result.on("data", (chunk) => {
//   console.log("+++++++++++++");
//   console.log(chunk);
//   console.log("+++++++++++++");
// });

// result.on("error", (err) => {
//   console.log("❌ Error:", err.message);
// });

//2-Use readable and writable streams to copy content from one file to another
//  const sourcePath = path.resolve("source.txt");
// const destPath = path.resolve("dest.txt");

// const readStream = fs.createReadStream(sourcePath, { encoding: "utf-8" });
// const writeStream = fs.createWriteStream(destPath);

// readStream.pipe(writeStream);

// writeStream.on("finish", () => {
//   console.log(" File copied using streams");
// });

// readStream.on("error", (err) => {
//   console.log(" Read Error:", err.message);
// });
//Create a pipeline that reads a file, compresses it, and writes it to another file. (0.5 Grade)
// const zlib = require("zlib");

// const readStream = fs.createReadStream("data.txt");
// const writeStream = fs.createWriteStream("data.txt.gz");
// const gzip = zlib.createGzip();

// readStream.pipe(gzip).pipe(writeStream);

// writeStream.on("finish", () => {
//   console.log("✅ File compressed successfully!");
// });
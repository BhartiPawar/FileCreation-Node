import fs from "fs";
import readline from "readline";

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

rl.question("Enter your file name: ", (fileName) => {
  rl.question("Enter the content for file: ", (content) => {
    fs.writeFile(`${fileName}.txt`, content, (err) => {
      if (err) {
        console.error("Error creating file:", err);
      } else {
        console.log("File created successfully!");
      }
      rl.close();
    });
  });
});

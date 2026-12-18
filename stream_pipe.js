import fs from 'fs';
const readstream = fs.createReadStream("./stream.txt")
const writestream = fs.createWriteStream("./output.txt")
//write data on output.txt file
readstream.on("data", (chunk) => {
    console.log(chunk.toString());
})
readstream.pipe(writestream)

//read stream
//write stream
//duplex stream
//transform stream
const fs = require('fs');
const readStream = fs.createReadStream("./info.txt",{encoding: "utf-8"})
const writeStream = fs.createWriteStream("./output.txt")
//write data on output.txt file
writeStream.write("Hello, World! \n")
writeStream.on("finish", () => {
    console.log("file write has been finished");
}
readStream.on('data', (chunk) => {
    console.log("data received: ");
    console.log(chunk);
})
//for module not found we use cd.\foldername\
readstream.on("end", () => {
    console.log("reading completed");
})
readstream.on("error", (error) => {
    console.log("error:", error);
})

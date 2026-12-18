// crd
//sync
// callback based method
//promise based method
//create the file using fs module 
import fs from 'fs';
fs.writefileSync('notes.txt', 'Hello, World!')
//read the file
const data = fs.readFileSync('notes.txt','utf-8');
console.log("data:",data);
//update the file
fs.appendFileSync('notes.txt', ' This is an appended text.');
//delete the file
fs.resync("notes.txt")
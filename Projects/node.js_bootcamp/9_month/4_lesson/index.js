// const fs = require("fs");

// const path = require("path");

// const zlib = require("node:zlib");

// const {pipeline} = require("stream");

// const readable = fs.createReadStream(path.join(__dirname, "register.png"));

// readable.on("data", (chunk) => {
//     console.log(chunk)
// })

// const compressStream = zlib.createGzip();
// const unCompressStream = zlib.createUnzip()


// const writable = fs.createWriteStream(path.join(__dirname, "index.txt"), {
//     encoding: "utf-8",
//     flags: "w"
// });
// let chunkCount = 0;
// readable.on("data", (chunk) => {
//     chunkCount ++;
//     writable.write(chunk + "\n\n\n\n\n");
// });
// readable.pipe(writable)

// const errorHandler = (err) => {
// console.log(err);
// writable.destroy();
// readable.destroy();
// }

// pipeline(readable, writable, (err) => {
//     if(err) console.log(err);
//     readable.destroy();
//     writable.destroy();
// } )

// readable.once("error", errorHandler).pipe(unCompressStream).pipe(writable).once("error", errorHandler);





// writable.on("error", errorHandler)

// readable.on("error", errorHandler);

// readable.on("end", () => {
//     console.log("O'qish Stream tugadi !", );
// })

// writable.on("finish", () => {
//     console.log("Yozish stream tugadi !")
// })


// const stream = require("stream");
// const fs = require("fs");

// const duplex = new stream.Duplex({
//     highWaterMark: 1024,
//     write(chunk, encoding, callback){
//         fs.appendFileSync("index.txt", chunk.toString());
//         callback();
//     },
//     async read(size){
//         const checkFile = fs.existsSync("main.txt");
//         if(checkFile){
//             const data = await fs.promises.readFile("main.txt", "utf-8");
//             this.push(data );
//         }
//          this.push(null);
//     }
// });

// duplex.on("data", (chunk) => {
//     duplex.write(chunk)
// })






const {Transform, pipeline} = require("stream");
const fs = require("fs");

const readable = fs.createReadStream("main.txt", {
    encoding: "utf-8",
    highWaterMark: 1024
});

const writable = fs.createWriteStream("index.txt", {
    encoding: "utf-8",
    highWaterMark: 1024
});

const transformStream = new Transform({
    transform(chunk, encoding, callback){
      this.push(chunk.toString().toLowerCase())  
      return callback()
    }
    
})

pipeline(readable, transformStream, writable, (err) => {
    if(err) console.log(err);
    readable.destroy();
    writable.destroy();
    transformStream.destroy();
})
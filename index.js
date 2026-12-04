const fs = require("fs");

fs.writeFile ("message.txt" , " Hello I'm a backend developer\n" , (err) => {
    if(err) throw err ; 
    console.log("file saved now , go and enjoy")

})

fs.appendFile ("message.txt" , " Hello I'm a backend developer2" , (err) => {
    if(err) throw err ; 
     console.log("file rewrite and saved now , go and enjoy")
})

setTimeout  (function(){
fs.readFile("./message.txt", "utf8" , (problem, ozgal) => {
    if (problem) throw problem ; 
    console.log(ozgal);})

    
} ,2000)


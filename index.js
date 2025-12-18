console.log("This is my frist node activity")

const fs = require("fs");

fs.writeFileSync("hello.text", "Hello from node");

const input = [4, 8, 15, 16, 23, 42]
function codeChallenge(num){
    let odd = [];
    let even = [];
    for(let i = 0; i < num.length; i++){
        if(num[i] % 2 === 0){
            even.push(num[i]);
        }else {
            odd.push(num[i]);
        }
    }
    let result = {odd,even};
    return result;
}

let result = codeChallenge(input)
console.log(result)

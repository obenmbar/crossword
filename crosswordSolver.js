// function crosswordSolver(puzzle,words){
// if (!parseInput(puzzle,words)){
//     console.log("Error")
//     return
// }
// }

function solve(){
    
}


function board(puzzle){
    let puzzleArr=(puzzle.split("\n"))
    let board=[]
    for (let i=0;i<puzzleArr.length;i++){
        board.push([puzzleArr[i]])
    }
return board
}

// console.log(solvePuzzle(`...1...........
// ..1000001000...
// ...0....0......
// .1......0...1..
// .0....100000000
// 100000..0...0..
// .0.....1001000.
// .0.1....0.0....
// .10000000.0....
// .0.0......0....
// .0.0.....100...
// ...0......0....
// ..........0....`))















// function parseInput(str,words){
//     let countWords=0
//     for (let i=0;i<str.length;i++){
//         if(Number(str[i])<0||Number(str[i])>2||str[i!='.'||str[i]!='\n']){
//             return false
//         }
//         if(Number(str[i])>=0&&Number(str[i])<=2){
//             countWords+=Number(str[i])
//         }
//     }
//     if (countWords!=(words.length)){
//         return false
//     }
//     return true
// }
// const puzzle = 1
// const words = []
// console.log(parseInput(puzzle,words))
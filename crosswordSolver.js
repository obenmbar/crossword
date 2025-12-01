function crosswordSolver(puzzle,words){
if (!parseInput(puzzle,words)){
    console.log("Error")
    return
}
let board=board(puzzle)
}

function solve(){
for (let i=0;i<board.length;i++){
    for (let j=0;j<board[i].length;j++){
        if (board[i][j]!='.'&&board[i][j]!='0'){
            let wordsNum=Number(board[i][j])
            if(canPlaceWordHorizontally(wordLen,board[i],j)){
                placeWordHorizontally(word,)
            }
        }
    }
}
    
}
function canPlaceWordHorizontally(word,row,indexOfStart){
    if(word.length+indexOfStart>row.length){
        return false
    }
    for (let i=indexOfStart;i<row.length-word.length+1;i++){
        if (row[i]==='.'){
            return false
        }
        if (word.length===row.slice(0,i)){
            return true
        }
    }
}
// anana
//...00000.// start =3 to 3+9=12-5=7 3
// 9-5+1

function placeWordHorizontally(indexOfStart, row, word) {
    for (let i = 0; i < word.length; i++) {
        row[indexOfStart + i] = word[i];
    }
    return row;
}

function placeVertically(){
    if(word.length+indexOfStart>row.length){
        return false
    }
    for (let i=indexOfStart;i<row.length-word.length+1;i++){
        if (row[i]==='.'){
            return false
        }
        if (word.length===row.slice(0,i)){
            return true
        }
    }
}
function placeWordVerically(indexOfStart, row, word) {
    for (let i = 0; i < word.length; i++) {
        row[indexOfStart + i] = word[i];
    }
    return row;
}

function board(puzzle){
    let puzzleArr=(puzzle.split("\n"))
    let board=[]
    for (let i=0;i<puzzleArr.length;i++){
        board.push([puzzleArr[i]])
    }
return board
}
function parseInput(str,words){
    let countWords=0
    for (let i=0;i<str.length;i++){
        if(Number(str[i])<0||Number(str[i])>2||str[i]!='.'||str[i]!='\n'){
            return false
        }
        if(Number(str[i])>=0&&Number(str[i])<=2){
            countWords+=Number(str[i])
        }
    }
    if (countWords!=(words.length)){
        return false
    }
    return true
}

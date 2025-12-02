function crosswordSolver(puzzle,words){
if (!parseInput(puzzle,words)){
    console.log("Error")
    return
}
let board=board(puzzle)
if (!solve(board,words)){
    return "no Solution"
}

}

function solve(puzzle,words){
    let board=board(puzzle)
    let wordsIndex=0
    for (let i=0;i<puzzle.length;i++){
        for (let j=0;j<puzzle[i].length;j++){
            if (puzzle[i][j]==='1'||puzzle[i][j]==='2'){
                canPlaceWordHorizontally(words[wordsIndex])

            }
        }
    }

}
    

function canPlaceWordHorizontally(word,row,indexOfStart){
    if(word.length+indexOfStart>row.length){
        return false
    }
    for (let i=indexOfStart;i<indexOfStart+word.length;i++){
        if (row[i]==='.'){
            return false
        }
    }
    return true
}
// anana
//...00000.// start =3 to 3+9=12-5=7 3
// 9-5+1

function placeWordHorizontally(indexOfStart, row, word) {
    for (let i = 0; i < word.length; i++) {
        row[indexOfStart + i] = word[i]
    }
    return row
}

function canPlaceWordVertically(indexOfStart,word,col){
    if(word.length+indexOfStart>col.length){
        return false
    }
    for (let i=indexOfStart;i<indexOfStart+word.length;i++){
        if (col[i]==='.'){
            return false
        }
    }
    return true
}
function placeWordVerically(indexOfStart, col, word) {
    for (let i = 0; i < word.length; i++) {
        col[indexOfStart + i] = word[i]
    }
    return col
}

function board(puzzle) {
    let result=puzzle.split("\n")
    for (let i=0;i<result.length;i++){
        result[i]=result[i].split("")
    }
    return result
}

function parseInput(str,words){
     if (puzzele.length===0 || words.length===0){
        return false
    }
    let count = 0
    const allowedChars = ['0', '1', '2', '.', '\n'];
    for (let value of puzzele) {
        if (!allowedChars.includes(value)){
            return false
        }

        if (Number(value) ===1 || Number(value)===2) {
            count += Number(value)
        }
    }

      if (count !== words.length){
            return false
        }
        return true
}

const getSlotLength = (matrix, r, c, direction) => {
    let length = 0;
    let R = matrix.length;
    let C = matrix[0].length;
    

    if (direction === 'H') {
        while (c < C && matrix[r][c] !== '.') {
            length++;
            c++;
        }
    } else if (direction === 'V') {
        while (r < R && matrix[r][c] !== '.') {
            length++;
            r++;
        }
    }
    return length;
}

const findSlots = (matrix) => {
    const slots = [];
    const R = matrix.length;
    const C = matrix[0].length;
    let slotId = 0; 

    for (let r = 0; r < R; r++) {
        for (let c = 0; c < C; c++) {
            const char = matrix[r][c];
  
            if (char === '1' || char === '2') {
                
        
                const lenH = getSlotLength(matrix, r, c, 'H');

                const lenV = getSlotLength(matrix, r, c, 'V');
                
        
                if (lenH > 1) { 
                     slots.push({ id: slotId++, start: { r, c }, direction: 'H', length: lenH, word: null });
                }
              
                if (lenV > 1) { 
                     slots.push({ id: slotId++, start: { r, c }, direction: 'V', length: lenV, word: null });
                }
            }
        }
    }
    
    return slots
}
 

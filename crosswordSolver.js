function crosswordSolver(puzzle, words) {
  let parsed = parseInput(puzzle, words)
  if (!parsed) { 
    console.log("Error")
    return
  }
  
  let solutionGrid = []
  let reversedGrid = []
  for (let i = 0; i < parsed.length; i++) {
    solutionGrid[i] = parsed[i].slice()
    reversedGrid[i] = parsed[i].slice()
  }

  let solved = solve(parsed, solutionGrid, words.slice(), 0)
  let reversedSolved = solve(parsed, reversedGrid, words.slice().reverse(), 0)

  if (!solved || !reversedSolved) {
    console.log("Error")
    return
  }

  for (let row = 0; row < solutionGrid.length; row++) {
    for (let col = 0; col < solutionGrid[0].length; col++) {
      if (solutionGrid[row][col] === '0') {
        console.log("Error")
        return
      }
    }
  }

  let solutionOutput = []
  let reversedOutput = []
  for (let row = 0; row < solutionGrid.length; row++) {
    solutionOutput.push(solutionGrid[row].join(""))
    reversedOutput.push(reversedGrid[row].join(""))
  }
  let finalOut1 = solutionOutput.join("\n")
  let finalOut2 = reversedOutput.join("\n")
  if (finalOut1 !== finalOut2) {
    console.log("Error")
    return
  }
  console.log(finalOut1)
}
// a func to parse and validate the input
function parseInput(puzzle, words) {
  if (typeof (puzzle)!== "string" || !Array.isArray(words)){
      return false
  } 
  if (puzzle.length === 0 || words.length === 0){
    return false
  } 
  if (new Set(words).size !== words.length) {
    return false
  }
  let rows = puzzle.split("\n")
  
  let colsLength = rows[0].length;
  for (let i = 1; i < rows.length; i++) {
    if (colsLength !== rows[i].length) {
      return false
    }
  }

  const allowedChars = ['1','2','0','.']
  let result =[]
  for (let i=0;i<rows.length;i++){
    result[i]=rows[i].split("")
  }
  let wordsRequired = 0;
  for (let i = 0; i < result.length; i++) {
    for (let j = 0; j < result[i].length; j++) {
      
      if (!allowedChars.includes(result[i][j])) {
        return false
      }
      if (result[i][j] === "1" || result[i][j] === "2"){
        wordsRequired += +result[i][j]
      } 
    }
  }

  if (wordsRequired !== words.length) {
    return false
  }
  return result
}
// a func to check horizontal implementation possibility
function checkHorizontal(row, word, startPos) {
  let counter = 0
  for (let i = startPos; i < row.length; i++) {
    if (row[i] === '.') {
      break
    }
    if (!isNaN(row[i])) {   
      counter++
      continue
    }
    if (counter >= word.length) {
      return false
    }
    if (row[i] !== word[counter]) {
      return false
    }
    counter++
  }
  return counter === word.length
}
// a func to check vertical implementation possibility
function checkVertical(grid, word, col, startRow) {
  let index = 0
  for (let r = startRow; r < grid.length; r++) {
    if (grid[r][col] === '.') {
      break
    }
    if (!isNaN(grid[r][col])) {
      index++
    }
    else {
      if (index >= word.length) {
        break
      }
      if (grid[r][col] !== word[index]) {
        break
      }
      index++
    }
  }
  return index === word.length
}
// the core function using backtracking to solve the crossword
function solve(grid, solved, words, index) {
  if (index === words.length) {
    return true
  }
  let word = words[index]
  for (let row = 0; row < grid.length; row++) {
    for (let col = 0; col < grid[0].length; col++) {
      if (grid[row][col] === '1' || grid[row][col] === '2') {
       if (checkHorizontal(solved[row], word, col)) {
        let backup = solved[row].slice()
          for (let i = 0; i < word.length; i++) {
             solved[row][col + i] = word[i]
            }
    if (solve(grid, solved, words, index + 1)) {
         return true
       }
      solved[row] = backup
    }

        if (checkVertical(solved, word, col, row)) {
          let backupCol = []
          for (let i = 0; i < word.length; i++) {
            backupCol.push(solved[row + i][col])
            solved[row + i][col] = word[i]
          }
          if (solve(grid, solved, words, index + 1)) {
            return true
          }
          for (let i = 0; i < word.length; i++){
            solved[row + i][col] = backupCol[i]
          }
        
        }
      }
    }
  }
  return false
}
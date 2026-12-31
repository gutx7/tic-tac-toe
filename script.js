const gameBoard = (() => {
  const gameBoardLayout = [
    ['','',''],
    ['','',''],
    ['','',''],
  ]

  const player1 = (row ,col) => {
    gameBoardLayout[row][col] = 'X';
  }

  const player2 = (row ,col) => {
    gameBoardLayout[row][col] = 'O';
  }

  const getGameBoardState = () => console.log(gameBoardLayout);

  return {player1 ,player2 ,getGameBoardState}
})();


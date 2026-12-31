const gameBoard = (() => {
  const gameBoardLayout = [
    ['','',''],
    ['','',''],
    ['','',''],
  ]

  const playPlayer1 = (row ,col) => {
    gameBoardLayout[row][col] = 'X';
  }

  const playPlayer2 = (row ,col) => {
    gameBoardLayout[row][col] = 'O';
  }

  const getGameBoardState = () => gameBoardLayout;

  return { playPlayer1 ,playPlayer2 ,getGameBoardState };
})();

const playGame = (() => {
  let round = 0;

  const playRound = (row ,col) => {
    if(round % 2 === 0) {
      gameBoard.playPlayer1(row ,col)
      round++;
    } else {
      gameBoard.playPlayer2(row ,col);
      round++;
    }
  };

  return { playRound };
})();
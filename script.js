const gameBoard = {
  gameBoardLayout : [
    ['','',''],
    ['','',''],
    ['','',''],
  ]
}

function createPlayer (name ,sign) {
  const playerName = name;
  const playerSign = sign;

  const play = (row ,col) => {
    gameBoard.gameBoardLayout[row][col] = `${sign}`;
  }

  return{name ,playerSign ,play};
}

const player1 = createPlayer('Player1' ,'X');
const player2 = createPlayer('Player2' ,'O');

const playGame = (() => {
  let round = 0;

  const playRound = (row ,col) => {
    if(round % 2 === 0) {
      if (gameBoard.gameBoardLayout[row][col]!=='') {
        throw new Error ('Cell already occupied');
        return;
      } else {
        player1.play(row ,col)
        console.log(gameBoard.gameBoardLayout);
        round++;
      }
    } else {
      if (gameBoard.gameBoardLayout[row][col]!=='') {
        throw new Error ('Cell already occupied');
        return;
      } else {
        player2.play(row ,col)
        console.log(gameBoard.gameBoardLayout);
        round++;
      }
    }
  };

  return { playRound };
})();
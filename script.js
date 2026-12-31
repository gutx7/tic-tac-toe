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
      player1.play(row ,col)
      console.log(gameBoard.gameBoardLayout);
      round++;
    } else {
      player2.play(row ,col)
      console.log(gameBoard.gameBoardLayout);
      round++;
    }
  };

  return { playRound };
})();

//playGame.playRound(0,0);
//playGame.playRound(0,1);
//playGame.playRound(2,2);
//playGame.playRound(1,1);
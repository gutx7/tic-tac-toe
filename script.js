const gameBoard = {
  gameBoardLayout : [
    ['','',''],
    ['','',''],
    ['','',''],
  ],

  emptyBoard() {
    this.gameBoardLayout = [
      ['','',''],
      ['','',''],
      ['','',''],
    ]}
}

function createPlayer (name ,sign) {
  const playerName = name;
  const playerSign = sign;

  const play = (row ,col) => {
    gameBoard.gameBoardLayout[row][col] = `${sign}`;
  }

  return{name ,playerSign ,play};
}

const player1 = createPlayer('Player 1' ,'X');
const player2 = createPlayer('Player 2' ,'O');

const announcement = document.querySelector('.announcement');

const playGame = (() => {
  let round = 0;

  const resetRound = () => {
    round = 0;
  };

  const playRound = (row ,col) => {
    if (gameBoard.gameBoardLayout[row][col]!=='') {
      alert('Cell already occupied');
      return;
    }
    if(round % 2 === 0) {
        player1.play(row ,col);
        announcement.textContent = `${player2.name}'s turn`;
        display.renderDisplay();
        round++;
        checkForWinner();
      } else {
          player2.play(row ,col);
          announcement.textContent = `${player1.name}'s turn`;
          display.renderDisplay();
          round++;
          checkForWinner();
        }
    };

  const checkForWinner = () => {
    checkCols();
    checkRows();
    checkDiagonals();
    if(round===9) checkForDraw();
  };

  const checkCols = () => {
    for (let i=0 ; i<3 ; i++) {
      if (gameBoard.gameBoardLayout[0][i] === gameBoard.gameBoardLayout[1][i] && gameBoard.gameBoardLayout[1][i] === gameBoard.gameBoardLayout[2][i] && gameBoard.gameBoardLayout[1][i]!=='') {
        if (gameBoard.gameBoardLayout[0][i] === 'X') {
          announcement.textContent = `${player1.name} has won!`;
        } else {
          announcement.textContent = `${player2.name} has won!`;
        }
        gameBoard.emptyBoard();
        resetRound();
      }
    }
  };

  const checkRows = () => {
    for (let i=0 ; i<3 ; i++) {
      if (gameBoard.gameBoardLayout[i][0] === gameBoard.gameBoardLayout[i][1] && gameBoard.gameBoardLayout[i][1] === gameBoard.gameBoardLayout[i][2] && gameBoard.gameBoardLayout[i][1]!=='') {
        if (gameBoard.gameBoardLayout[i][0] === 'X') {
          announcement.textContent = `${player1.name} has won!`;
        } else {
          announcement.textContent = `${player2.name} has won!`;
        }
        gameBoard.emptyBoard();
        resetRound();
      }
    }
  };

  const checkDiagonals = () => {
    if (gameBoard.gameBoardLayout[0][0] === gameBoard.gameBoardLayout[1][1] && gameBoard.gameBoardLayout[1][1] === gameBoard.gameBoardLayout[2][2] && gameBoard.gameBoardLayout[1][1]!==''|| gameBoard.gameBoardLayout[0][2] === gameBoard.gameBoardLayout[1][1] && gameBoard.gameBoardLayout[1][1] === gameBoard.gameBoardLayout[2][0] && gameBoard.gameBoardLayout[1][1]!=='') {
      if (gameBoard.gameBoardLayout[1][1] === 'X') {
        announcement.textContent = `${player1.name} has won!`;
      } else {
        announcement.textContent = `${player2.name} has won!`
      }
      gameBoard.emptyBoard();
      resetRound();
    }
  };

  const checkForDraw = () => {
    for (let i=0 ; i<3 ; i++) {
      for (let j=0; j<3 ;j++){
        if(gameBoard.gameBoardLayout[i][j]==='') {
          return;
        }
      }
    }
    announcement.textContent = "It's a Tie!";
    gameBoard.emptyBoard();
    resetRound();
  }

  return { playRound ,resetRound };
})();

const display = (() => {
  const gameContainer = document.querySelector('.game-container');
  const startGameBtn = document.querySelector('.start-game-btn');

  startGameBtn.addEventListener('click',() => {
    startGameBtn.textContent = 'Restart Game';
    announcement.textContent = `${player1.name}'s turn`
    playGame.resetRound();
    gameBoard.emptyBoard();
    renderDisplay();
  })

  const renderDisplay = () => {
    gameContainer.replaceChildren();
    for (let i=0 ; i<3 ; i++) {
      for (let j=0; j<3 ;j++){
        const cellContainer = document.createElement('div');
        cellContainer.className = 'cell-container';
        cellContainer.textContent = `${gameBoard.gameBoardLayout[i][j]}`;
        cellContainer.addEventListener('click', () => playGame.playRound(i,j));
        gameContainer.append(cellContainer);
      }
    }
  }


  return { renderDisplay };
})();
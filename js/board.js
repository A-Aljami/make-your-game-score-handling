export function createBoard(state) {
    const grid = document.querySelector('.grid');
  
    state.layout.forEach((type, index) => {
      const square = document.createElement('div');
      square.id = index;
      grid.appendChild(square);
      state.squares.push(square);
  
      // Add the appropriate class based on the layout type
      if (type === 0) {
        square.classList.add('pac-dot');
      } else if (type === 1) {
        square.classList.add('wall');
      } else if (type === 2) {
        square.classList.add('ghost-lair');
      } else if (type === 3) {
        square.classList.add('power-pellet');
      }
    });
  }
  
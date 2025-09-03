import React, { Component,useState } from 'react';
import { render } from 'react-dom';
import './style.css';

interface AppProps {}
interface AppState {
  name: string;
}

class Board {
  rows : number;
  cols : number;
  grid : string[][];
  player : string;
  filledCols : number[];

  constructor(rows : number,cols : number){
    this.rows = rows;
    this.cols = cols;
    this.player = "red";
    this.grid = Array.from({length : rows} , ()=>Array.from({length : cols}, () => "white"));
    this.filledCols = Array.from({length : cols}, ( _ , i) => this.rows-1);
  }

  checkWin(row : number,col : number){
    let flag : boolean = false;
    let count : number = 1;
    for(let i = 1 ; i < this.rows ; i++){
      if(this.grid[i][col] === this.grid[i-1][col]) count++;
      else count = 1;
      if(count >= 4) flag = true;
    }
    for(let i = 1 ; i < this.cols ; i++){
      if(this.grid[i][col] === this.grid[i-1][col]) count++;
      else count = 1;
      if(count >= 4) flag = true;
    }
  }

}

function App(){
    const [myB,setMyB] = useState(new Board(6,7))
    const handleMove = (row : number,col : number) => {
      let temp = {...myB};
      temp.grid[temp.filledCols[col]--][col] = temp.player;
      temp.player = temp.player === "red" ? "yellow" : "red";
      setMyB(temp);
    }
    return (
      <div className="App">
        <header className="App-header">
          App Header
        </header>
        <div style={{
          display: "grid",
          gridTemplateColumns : "repeat(7,1fr)",
          gridColumnGap : "16px",
          gridRowGap : "16px",
          padding : "16px",
          backgroundColor : "blue",
          width: "400px",
          height: "400px"
        }}>
          {
            myB.grid.map((rows : string[], rid : number) => rows.map((cols : string, cid) => <span style={{backgroundColor : myB.grid[rid][cid]}} onClick={() => handleMove(rid,cid)}/>))
          }
        </div>
      </div>
    );
}

render(<App />, document.getElementById('root'));

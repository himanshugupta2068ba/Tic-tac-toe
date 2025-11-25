import React, { useState } from 'react';
import Card from '../Card/card';
import './grid.css';
import isWinner from '../../helpers/checkWinner';
function Grid({numberofCards}) {
    const [board, setBoard] = useState(Array(numberofCards).fill(""));
    const [turn, setTurn] = useState(true);
   const [winner,setWinner]=useState(null);
    function play(index){
        if(turn===true){
            board[index]="O";
        }else{
            board[index]="X";
        }
        const winnerX=isWinner(board,"X");
        const winnerO=isWinner(board,"O");
        if(winnerO){
            setWinner("O");
        }
        if(winnerX){
            setWinner("X");
        }
        setBoard([...board]);
        setTurn(!turn);
    }

    return (
        <div className='grid-wrapper'>
            {winner && 
            <><h1 className='winner-highlight'>Winner is: {winner}</h1>
            <button className='reset-button' onClick={()=>{
                setBoard(Array(numberofCards).fill(""));
                setWinner(null);
            }}>Reset Game</button>
            </>
            }
          
            <h1 className='turn-highlight'>Current Turn:{(turn)?'O':'X'}</h1>
            <div className="grid">
            {board.map((value, index) => (
                <Card key={index} gameEnd={winner?false:true} onPlay={play} player={value} index={index}/>
            ))}
        </div>
        </div>
        
    );
}
export default Grid;
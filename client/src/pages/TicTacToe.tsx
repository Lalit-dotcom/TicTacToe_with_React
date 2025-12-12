import "./TicTacToe.css";
import circle_icon from "../assets/circle.png";
import cross_icon from "../assets/cross.png";
import { useRef, useState } from "react";

let data = ["","","","","","","","",""];

const TicTacToe = () => {

  const [count, setCount] = useState(0);
  const [lock, setLock] = useState(false);

  const titleRef = useRef<HTMLHeadingElement>(null);

  const box1 = useRef<HTMLDivElement>(null);
  const box2 = useRef<HTMLDivElement>(null);
  const box3 = useRef<HTMLDivElement>(null);
  const box4 = useRef<HTMLDivElement>(null);
  const box5 = useRef<HTMLDivElement>(null);
  const box6 = useRef<HTMLDivElement>(null);
  const box7 = useRef<HTMLDivElement>(null);
  const box8 = useRef<HTMLDivElement>(null);
  const box9 = useRef<HTMLDivElement>(null);

  const box_array: React.RefObject<HTMLDivElement | null>[] = [
    box1, box2, box3, box4, box5, box6, box7, box8, box9
  ];

  const toggle = (e: React.MouseEvent<HTMLDivElement>, num: number) => {
    if (lock || data[num] !== "") return;

    const element = e.currentTarget;

    if (count % 2 === 0) {
      element.innerHTML = `<img src='${cross_icon}' />`;
      data[num] = "x";
    } else {
      element.innerHTML = `<img src='${circle_icon}' />`;
      data[num] = "o";
    }

    setCount(prev => prev + 1);
    checkWin();
  };

  const checkWin = () => {
    const wins = [
      [0,1,2],[3,4,5],[6,7,8],
      [0,3,6],[1,4,7],[2,5,8],
      [0,4,8],[2,4,6]
    ];

    wins.forEach(pattern => {
      const [a,b,c] = pattern;
      if (data[a] !== "" && data[a] === data[b] && data[b] === data[c]) {
        win(data[a]);
      }
    });
  };

  const win = (winner: string) => {
    setLock(true);

    if (winner === "x") {
      titleRef.current!.innerHTML = `Congratulations: <img src='${cross_icon}' /> Wins`;
    } else {
      titleRef.current!.innerHTML = `Congratulations: <img src='${circle_icon}' /> Wins`;
    }
  };

  const reset = () => {
    setLock(false);
    data = ["","","","","","","","",""];
    setCount(0);

    if (titleRef.current) {
      titleRef.current.innerHTML = "Tic Tac Toe Game with <span>React</span>";
    }

    box_array.forEach(ref => {
      if (ref.current) {
        ref.current.innerHTML = "";
      }
    });
  };

  return (
    <div className="container">
      <h1 className="title" ref={titleRef}>
        Tic Tac Toe Game with <span>React</span>
      </h1>

      <div className="board">
        <div className="row1">
          <div className="box" ref={box1} onClick={(e) => toggle(e, 0)}></div>
          <div className="box" ref={box2} onClick={(e) => toggle(e, 1)}></div>
          <div className="box" ref={box3} onClick={(e) => toggle(e, 2)}></div>
        </div>
        <div className="row2">
          <div className="box" ref={box4} onClick={(e) => toggle(e, 3)}></div>
          <div className="box" ref={box5} onClick={(e) => toggle(e, 4)}></div>
          <div className="box" ref={box6} onClick={(e) => toggle(e, 5)}></div>
        </div>
        <div className="row3">
          <div className="box" ref={box7} onClick={(e) => toggle(e, 6)}></div>
          <div className="box" ref={box8} onClick={(e) => toggle(e, 7)}></div>
          <div className="box" ref={box9} onClick={(e) => toggle(e, 8)}></div>
        </div>
      </div>

      <button className="reset" onClick={reset}>Reset</button>
    </div>
  );
};

export default TicTacToe;

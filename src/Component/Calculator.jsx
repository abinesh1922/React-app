import React, { useState } from "react";
import CalcHistory from "./CalcHistory";

const Calculator = () => {
  const [value, setValue] = useState("");
  const [history, setHistory] = useState([]);
  const [toggle, setToggle] = useState(false);

  //   const result = () => {
  //     try {
  //       let ans = eval(value);
  //       setHistory((prev) => [
  //         ...prev,
  //         {
  //           question: value,
  //           ans,
  //         },
  //       ]);
  //       setValue(ans);
  //     } catch (error) {
  //       console.log(error.message);
  //     }
  //   };

  const result = () => {
    let ans = eval(value);
    setHistory((prev) => [...prev, {
      "question": value,
      ans
    }])
    setValue(ans);
  }

  const append = (elementVal) => {
    setValue(value + elementVal);
  };
  const claerAll = (e) => {
    setValue("");
  };
  const deleteElement = (e) => {
    setValue(value.slice(0, value.length - 1));
  };
  const handleToggle = () => {
    setToggle(!toggle);
    console.log(history);
  };

  return (
    <>
      <form className="calculator">
        <div className="form-calc">
          <input value={value}></input>
        </div>
        <div className="form-calc">
          <button type="button" onClick={(e) => claerAll(e)}>
            AC
          </button>
          <button type="button" onClick={(e) => deleteElement(e)}>
            DEL
          </button>
          <button type="button" onClick={() => append("/")}>
            /
          </button>
        </div>
        <div className="form-calc">
          <button type="button" onClick={() => append("7")}>
            7
          </button>
          <button type="button" onClick={() => append("8")}>
            8
          </button>
          <button type="button" onClick={() => append("9")}>
            9
          </button>
          <button type="button" onClick={() => append("*")}>
            X
          </button>
        </div>
        <div className="form-calc">
          <button type="button" onClick={() => append("4")}>
            4
          </button>
          <button type="button" onClick={() => append("5")}>
            5
          </button>
          <button type="button" onClick={() => append("6")}>
            6
          </button>
          <button type="button" onClick={() => append("-")}>
            -
          </button>
        </div>
        <div className="form-calc">
          <button type="button" onClick={() => append("1")}>
            1
          </button>
          <button type="button" onClick={() => append("2")}>
            2
          </button>
          <button type="button" onClick={() => append("3")}>
            3
          </button>
          <button type="button" onClick={() => append("+")}>
            +
          </button>
        </div>
        <div className="form-calc">
          <button type="button" onClick={() => handleToggle()}>
            History
          </button>
          <button type="button" onClick={() => append("0")}>
            0
          </button>
          <button type="button" onClick={() => append(".")}>
            .
          </button>
          <button type="button" onClick={() => result()} className="evaluate">
            =
          </button>
        </div>
      </form>

      {toggle && <CalcHistory history={history} setHistory={setHistory} />}

    </>
  );
};

export default Calculator;

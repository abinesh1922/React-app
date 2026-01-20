import React, { Fragment, useState} from 'react'

const Counter = () => {
    const [count, setCount] = useState(0);
    const increment=()=>{
        if(count+2 <51){
            setCount(prev => (prev + 1));
        }
    }

    const decrement=()=> {
        if(count-3 >=0){
            setCount(count-3)
        }
    }
    return (
        <Fragment>
            <h1>Counter</h1>
            <h1>{count}</h1>
            <button onClick={(Event)=>{
                Event.preventDefault();
                increment();
            }}>Increment</button>
            <button onClick={decrement}>Decrement</button>
        </Fragment>
  );
};

export default Counter;
import React from 'react'

const Practice = () => {

    const showDetail=(e)=>{
        console.log(e);
    }

  return (
    <button onClick={(e)=>showDetail(e)}>submit</button>
  )
}

export default Practice
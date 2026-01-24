import React, { useState } from 'react'

const Jobcard = (probs) => {

    const divStyle = {
        "height": "200px",
        "width": "300px",
        "background-color": "lightblue",
        "padding":"50px",
        "border-radius":"10px"
    };
    const [list, setList] = useState([{
        "Role":"Data Scientist",
        "company":"Tata",
        "Type":"Full-Time"
    }])

    return (
        <>
            <div>
                <p>{JSON.stringify(list)}</p>
            </div>
            <div style={divStyle}>
                <h1 >{probs.role}</h1>
                <p>Company : <b>{probs.company}</b></p>
                <p>Type: <b>{probs.type}</b></p>
            </div>
        </>
    );
}
export default Jobcard

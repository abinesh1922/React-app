import React, { Fragment } from 'react'

const CalcHistory = ({ history, setHistory }) => {
    const clearHistory = () => {
        setHistory([])
    }

    if (history.length == 0) {
        return <h1>No history</h1>
    }

    return (
        <Fragment>
            {
                (history.length > 0) && history.map((item, idx) => {
                    return (
                        <>
                            <div>
                                <p key={idx}>{item.question} = {item.ans}</p>
                            </div>
                        </>
                    )
                })
            }
            {(history.length > 0) && <button onClick={clearHistory}>Clear</button>}
        </Fragment>
    )
}

export default CalcHistory
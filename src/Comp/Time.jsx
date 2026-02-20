import React from 'react'

const Time = () => {
    let time = new Date();
    return (

        <div className='lead'>
            This is the Current time: {time.toLocaleDateString()} - {time.toLocaleTimeString()}
        </div>
    )
}

export default Time
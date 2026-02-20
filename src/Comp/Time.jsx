import React from 'react'

const Time = () => {
    let date = '2 / 20 / 2026';
    let time = `11:05:35`;
    let m = 'AM';
    return (

        <div>
            This is the Current time: {date} - {time} {m}
        </div>
    )
}

export default Time
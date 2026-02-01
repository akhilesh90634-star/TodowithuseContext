import React from 'react';
import Delete from './Delete';

function Display({ task, time, index, openEdit }) {
    return (
        <div className="contaiiner">
            <div>
                <h3>{task}</h3>
                <small>{time}</small>
            </div>
            
            <div className="buttons">
                <button onClick={() => openEdit(index)}>Edit</button>
                <Delete index={index} />
            </div>
        </div>
    );
}

export default Display;
import React, { useState, useContext } from 'react';
import { TheContext } from './userContext';

function Adding() {
    const { addItem } = useContext(TheContext);
    const [task, setTask] = useState("");
    const [time, setTime] = useState("");

    function handleSubmit(e) {
        e.preventDefault();
        if (!task || !time) return alert("Please enter details");

        // Time Formatting
        let arr = time.split(":");
        let h = parseInt(arr[0]);
        let ampm = h >= 12 ? "PM" : "AM";
        h = h % 12 || 12;

        addItem({ task, time: `${h}:${arr[1]} ${ampm}` });
        
        setTask("");
        setTime("");
    }

    return (
        <form onSubmit={handleSubmit} className='content'>
            <input 
                className='text1' 
                type="text" 
                placeholder='Enter task...' 
                value={task} 
                onChange={(e) => setTask(e.target.value)} 
            />
            <input 
                type="time" 
                value={time} 
                onChange={(e) => setTime(e.target.value)} 
            />
            <input type="submit" value="Add Task" />
        </form>
    );
}

export default Adding;
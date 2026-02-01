import React, { useState, useEffect, useContext } from 'react';
import { TheContext } from './userContext';

function Edit({ index, closeEdit }) {
    const { todoArray, updateItem } = useContext(TheContext);
    const [editTask, setEditTask] = useState("");
    const [editTime, setEditTime] = useState("");

    useEffect(() => {
        if (index !== null && todoArray[index]) {
            setEditTask(todoArray[index].task);
            setEditTime(todoArray[index].time);
        }
    }, [index, todoArray]);

    function handleSave(e) {
        e.preventDefault();
        updateItem(index, { task: editTask, time: editTime });
        closeEdit();
    }

    return (
        <div className='editContainer'>
            <div>
                <h3>Edit Task</h3>
                <form className='editForm' onSubmit={handleSave}>
                    <input 
                        type="text" 
                        value={editTask} 
                        onChange={(e) => setEditTask(e.target.value)} 
                    />
                    <input 
                        type="text" 
                        value={editTime} 
                        onChange={(e) => setEditTime(e.target.value)} 
                    />
                    <input type="submit" value="Update" />
                </form>
                <button onClick={closeEdit}>Cancel</button>
            </div>
        </div>
    );
}

export default Edit;
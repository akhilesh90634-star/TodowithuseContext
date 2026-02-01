import React, { useState, useContext } from 'react';
import { TheContext } from './userContext';
import Adding from './Adding';
import Display from './Display';
import Edit from './Edit';
import './Todo.css';

function MainTodo() {
    const { todoArray } = useContext(TheContext);
    const [isEditing, setIsEditing] = useState(false);
    const [editIndex, setEditIndex] = useState(null);

    function openEditMode(index) {
        setEditIndex(index);
        setIsEditing(true);
    }

    return (
        <div className='whole'>
            <h1>Todo List App</h1>
            
            {/* Add Form */}
            <div className='subwhole'>
                <Adding />
            </div>

            {/* List Display */}
            <div>
                {todoArray.map((item, index) => (
                    <Display 
                        key={index} 
                        index={index} 
                        task={item.task} 
                        time={item.time} 
                        openEdit={openEditMode} 
                    />
                ))}
            </div>

            {/* Edit Popup - RENDERED DIRECTLY, letting Edit.jsx's CSS handle positioning */}
            {isEditing && (
                <Edit 
                    index={editIndex} 
                    closeEdit={() => setIsEditing(false)} 
                />
            )}
        </div>
    );
}

export default MainTodo;
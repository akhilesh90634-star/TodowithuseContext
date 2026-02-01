import React, { useState } from 'react';
import { TheContext } from './userContext';

export function TodoStore({ children }) {
    const [todoArray, setTodoArray] = useState([
        { task: "Meeting with KCR", time: "10:00 AM" },
        { task: "Lunch with KTR", time: "02:00 PM" }
    ]);

    const addItem = (newObj) => {
        setTodoArray([...todoArray, newObj]);
    };

    const deleteItem = (index) => {
        const newArr = todoArray.filter((_, i) => i !== index);
        setTodoArray(newArr);
    };

    const updateItem = (index, updatedObj) => {
        const newArr = [...todoArray];
        newArr[index] = updatedObj;
        setTodoArray(newArr);
    };

    return (
        <TheContext.Provider value={{ todoArray, addItem, deleteItem, updateItem }}>
            {children}
        </TheContext.Provider>
    );
}
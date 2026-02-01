import React, { useContext } from 'react';
import { TheContext } from './userContext';

function Delete({ index }) {
    const { deleteItem } = useContext(TheContext);

    function handleDelete() {
        if (window.confirm("Are you sure you want to delete?")) {
            deleteItem(index);
        }
    }

    return (
        <button onClick={handleDelete}>Delete</button>
    );
}

export default Delete;
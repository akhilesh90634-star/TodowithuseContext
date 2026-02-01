import React from 'react'
import MainTodo from "./components/TDList/MainTodo";
import { TodoStore } from "./components/TDList/TodoStore";

function App() {
  return (
    <div>
      <TodoStore>
       <MainTodo />
    </TodoStore>
    </div>
  )
}

export default App
import React from 'react'
import { useContext } from 'react'

export const TodoContext = React.createContext({
    todos: [
        {
            id: 1,
            todo: "Todo msg",
            checked: false
        }
    ],
    addTodo: (todo) => {},
    updatedTodo: (id, todo) => {},
    deleteTodo: (id) => {},
    toggleChecked: (id) => {}
})


export const useTodo = () => {
    return useContext(TodoContext);
}
// {"this ssame way as write Provider in app component"}
// export const TodoProvider = TodoContaxt.Provider

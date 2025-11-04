import React, {useState} from 'react'

// TodoForm component — handles creating a new task
export const TodoForm = ({addTodo}) => {
    // useState hook to store the current input value (the text user types)
    const [value, setValue] = useState("");

    // Function that runs when the form is submitted
    const handleSubmit = e => {
        e.preventDefault();// Prevents the page from refreshing on form submit

        // Calls the addTodo function (from parent component)
        // and sends the new task text as a parameter
        addTodo(value);

        // Clears the input field after adding the task
        setValue("");
    }
  return (
    // The main form element that listens for submission
    <form className="TodoForm" onSubmit={handleSubmit}>
        <input type="text" className="todo-input" value=
        {value} placeholder="What is the task today?" onChange=
        {(e) => setValue(e.target.value)}/>
        <button type='submit' className='todo-btn'>Add
        Task</button>
    </form>
  )
}

// export {todoform};
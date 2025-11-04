import React, {useState} from 'react'

// EditTodoForm component — used to edit an existing to-do item
export const EditTodoForm = ({editTodo, task}) => {

  // useState hook to manage the input value for editing
  // It starts with the current task text (task.task)
    const [value, setValue] = useState(task.task);

    // Function that runs when the form is submitted
    const handleSubmit = e => {
        e.preventDefault();// Prevents page reload when submitting the form

        // Calls the editTodo function (passed from parent component)
        // and updates the to-do with the new value and the same id
        editTodo(value, task.id);

        // Clears the input field after updating
        setValue("");
    }
  return (
    // The form for editing a task
    <form className="TodoForm" onSubmit={handleSubmit}>

        {/* Input field for editing the task text */}
        <input type="text" className="todo-input" value=
        {value} placeholder='Update Task' onChange=
        {(e) => setValue(e.target.value)}/> 

        {/* Submit button to trigger the update */}
        <button type='submit' className='todo-btn'>Update Task</button>
    </form>
  )
}
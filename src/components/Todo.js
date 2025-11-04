import React from 'react'

// Importing icons from Font Awesome for edit and delete buttons
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faPenToSquare } from '@fortawesome/free-solid-svg-icons'
import { faTrash } from '@fortawesome/free-solid-svg-icons'

// The Todo component displays a single task in the to-do list
// It receives props (task, toggleComplete, deleteTodo, editTodo)
// from its parent component (usually TodoWrapper or TodoList)
export const Todo = ({task, toggleComplete, 
deleteTodo, editTodo}) => {
  return (
    <div className='Todo'>
      <p onClick={()=> toggleComplete(task.id)} 
      className={`${task.completed ? 'completed' : 
      ""}`}>{task.task}</p> 
      <div>
        <FontAwesomeIcon icon={faPenToSquare} onClick={() => editTodo(task.id)} />
        <FontAwesomeIcon icon={faTrash} onClick={() => deleteTodo(task.id)} />
      </div> 
    </div>
  )
}

import React, {useState} from 'react'
import { TodoForm } from './TodoForm'; // Form to add new tasks
import { Todo } from './Todo'; // Displays each task
import { v4 as uuidv4 } from 'uuid';    // Generates unique IDs for tasks
import { EditTodoForm } from './EditTodoform'; // Form to edit existing tasks
uuidv4(); // initializes the UUID function

// The TodoWrapper is the main parent component that manages all the app logic
export const TodoWrapper = () => {

  // 'todos' holds the list of all tasks
  // 'setTodos' updates that list when new tasks are added, edited, or deleted
    const [todos, setTodos] = useState([]);

    // FUNCTION 1: Add a new todo
    const addTodo = todo => {
        // Adds a new todo object into the todos array
        // Each task has a unique ID, text (task), and flags for completion/editing
        setTodos([...todos,{id: uuidv4(), task: todo, 
        completed: false, isEditing: false}]);

        // Logs current todos to the console for debugging
        console.log(todos)
    };

    // FUNCTION 2: Toggle the 'completed' status of a todo
    const toggleComplete = id => {
      // Maps through todos, finds the one that matches the given ID,
      // and flips its 'completed' status (true ↔ false)
      setTodos(todos.map(todo => todo.id === id ? {
        todo, completed: !todo.completed} : todo))
    }

     // FUNCTION 3: Delete a todo
    const deleteTodo = id => {
      // Filters out the todo with the matching ID (removes it)
      setTodos(todos.filter(todo => todo.id !==id))
    }

    //  FUNCTION 4: Toggle edit mode for a todo
    const editTodo = id => {
      // Finds the todo with the given ID and toggles its 'isEditing' state
      setTodos(todos.map(todo => todo.id === id ? {
        ...todo, isEditing: !todo.isEditing} : todo)) 
    }

    // FUNCTION 5: Save edited task
    const editTask = (task, id) => {
      // Updates the text ('task') of the todo with the given ID
      // and also turns off the editing mode
      setTodos(todos.map(todo => todo.id === id ? {
        ...todo, task, isEditing: !todo.isEditing} : todo))
    }
  return (
    <div className='TodoWrapper'>
        <h1>Get Things Done!</h1>

        {/* The form to add new tasks */}
        <TodoForm addTodo={addTodo} />

        {/* Display all todos */}
        {todos.map((todo, index) => (
          todo.isEditing ? (
            <EditTodoForm editTodo={editTask} task={todo} />
          ) : (
            <Todo task={todo} key={index} 
            toggleComplete={toggleComplete} deleteTodo=
            {deleteTodo} editTodo={editTodo} />
          )
        ))}

    </div>
  );
};

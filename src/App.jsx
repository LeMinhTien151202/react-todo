import { useRef, useState } from 'react'
import './App.css'
import TodoItem from './components/TodoItem'
import SideBar from './components/SideBar'

function App() {
  const [todoList, setTodoList] = useState([
    {name: 'task 1', id: 1, isImportant: true, isCompleted: false},
    {name: 'task 2', id: 2, isImportant: false, isCompleted: true},
    {name: 'task 3', id: 3, isImportant: false, isCompleted: false}
  ])
  // const todoList = [
  //   {name: 'task 1', id: 1},
  //   {name: 'task 2', id: 2},
  //   {name: 'task 3', id: 3}
  // ]
  const handleCompleteCheckbox = (todoId) => {
    const newTodoList = todoList.map((item)=>{
      if(item.id === todoId){
        return {...item, isCompleted: !item.isCompleted}
      }
      return item
    })
    setTodoList(newTodoList)
  }
  const inputRef = useRef();
  console.log(todoList)
  const todoItems = todoList.map((item, index) => {
  return <TodoItem 
  id = {item.id}
  name={item.name} 
  key={item.id} 
  isImportant={item.isImportant} 
  isCompleted={item.isCompleted}
  handleCompleteCheckbox={handleCompleteCheckbox}></TodoItem>})
  return (
   <div className='container'>
    <input type="text" name="add-new-task" 
    ref={inputRef}
    placeholder='add new task'
    className='task-input'
    onKeyDown={(e)=>{
      if(e.key==='Enter'){
        const value = e.target.value;
        console.log(value)
        setTodoList([...todoList, {name: value, id: crypto.randomUUID()}])
        inputRef.current.value = '';
      }
    }}></input>
    <div>
      {todoItems}
    </div>
    <SideBar></SideBar>
   </div>
  )
}

export default App

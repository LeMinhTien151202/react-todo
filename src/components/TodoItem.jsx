import React from 'react'

const TodoItem = (props) => {
  return (
    <div className='todo-item'>

        <div style={{display: 'flex', gap: 4}}>
            <input type="checkbox" 
            checked={props.isCompleted} 
            onChange={()=>{props.handleCompleteCheckbox(props.id)}}/>
            <div className='todo-item-text'><p>{props.name}</p></div>
        </div>
        {props.isImportant && <p>⭐</p>}
    </div>
  )
}

export default TodoItem
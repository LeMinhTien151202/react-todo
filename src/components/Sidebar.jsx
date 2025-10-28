import React from 'react'
import './SideBar.css'
const SideBar = () => {
  return (
    <div className='Sidebar'>
        <form className='sb-form'>
           <div className='sb-form-field'>
            <label htmlFor='sb-name'>Todo name</label>
            <input id='sb-name' name='name' type="text"></input>
           </div>
           <div className='sb-form-field'>
            <label htmlFor='sb-important'>Is important</label>
            <input id='sb-important' name='important' type="text"></input>
           </div>
           <div className='sb-form-field'>
            <label htmlFor='sb-completed'>Is completed</label>
            <input id='sb-completed' name='completed' type="text"></input>
           </div>
        </form>
        <div className='sb-footer'>
            <button>Save</button>
            <button>Cancel</button>
        </div>
    </div>
  )
}

export default SideBar
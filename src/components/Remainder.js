import React, { useState } from 'react'
import './Remainder.css'

function Remainder() {


  // 2 hook create chheyyukhaaa
  const [reminder, setreminder] = useState([])
  const [newreminder, setnewreminder] = useState("")


  const handleInputChange = (event) => {
    setnewreminder(event.target.value)

  }
  const handleAddRemainder = () => {

    if (newreminder.trim()) {
      setreminder([...reminder, newreminder])
      setnewreminder("")
    }

  }

  const handleDeleteRemainder = (index) => {
    setreminder(reminder.filter((item, itemIndex) => itemIndex !== index))

  }
  return (
    <div className='container'>
      <h2>REMAINDER APP</h2>
      <div className='input-container'>
        <input type='text' value={newreminder} placeholder="ENTER A REMINDER"
          onChange={handleInputChange}
        />
        <button onClick={handleAddRemainder} className='add-btn'>Remainder App</button>
      </div>
      {

        reminder.length > 0 ? (

          <ul className='reminder-list'>
            {
              reminder.map((data, index) => (
                <li key={index}>
                  {data}
                  <button onClick={() => handleDeleteRemainder(index)} className='delete-btn'>Delete</button>
                </li>


              ))
            }


          </ul>) :
          <p>no reminders found</p>
      }
    </div>
  )
}

export default Remainder


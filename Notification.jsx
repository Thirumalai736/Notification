import React from 'react'

function Notification() {
   const showalert= true
  return (
    <div>
      {
        showalert ? 
        <p>Assignment due to tommorrow😊</p>
        :
        <p>no new notification</p>
      }
    </div>
  )
}

export default Notification

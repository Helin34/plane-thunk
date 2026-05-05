import React from 'react'

const Error = ({msg}) => {
  return (
    <div className='loader-wrapper'>
    
      <h3>Üzgünüz bir sorun oluştu</h3>
      <p>{msg}</p>
    </div>
  )
}

export default Error

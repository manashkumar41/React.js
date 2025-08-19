import React from 'react'

function Footer({name,age}) {
  return (
    <div>
      <p style={{backgroundColor:'black',padding:'10px',color:'white'}} >Name {name}</p>
      <p style={{backgroundColor:'black',padding:'10px',color:'white'}} >Age {age}</p>
    </div>
  )
}

export default Footer
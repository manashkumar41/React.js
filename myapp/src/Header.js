import React from 'react'

function Header () {
  const ab={
    listStyleType:'none',
    margin:'0px',
    padding:'0px',
    display:'inline-block',
    backgroundColor:'blue'
  }
  return (
    <div>
      <ul style={ab}>
        <li>Man</li>
        <li>Woman</li>
      </ul>
    </div>
  )
}

export default Header
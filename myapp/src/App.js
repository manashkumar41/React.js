// import logo from './logo.svg';
// import './App.css';
// import Header from './Header';
// import Footer from './Footer';
// import'./App.css'

// function App() {
//   return (
//  <div>
//   <Footer name="abc" age="21" />
//   <Footer name="abc" />
//  </div>
//   );
// }

// export default App;

// import React,{useState} from "react";
// const App = () =>{
//   const [num, setNum] = useState(100)
//   const inc=()=>{
//     setNum(num+1)
//     console.log(num);
//   }
//   const dec=()=>{
//     setNum(num-1)
//     console.log(num);
//   }
//   return(
//     <div>
//     <button onClick={inc}>+</button> 
//     <h3>count {num}</h3>
//     <button onClick={inc}>-</button> 
//     </div>
//   )
// }

// export default App
// import React, { useState } from "react"

// const App = () =>{
//   const[theme , setTheme]=useState(false)
//   const themestyle={
//     backgroundColor:theme?"black":"white",
//     color:theme?"white":"black",
//   }

// return(
//   <div style={themestyle}>
//     <h2>{theme?"dark":"light"}</h2>
//     <button onClick={()=>setTheme(!theme)}>chenge</button>
//   </div>
// )
// }
// export default App

//=>
// import React from "react";
// import {BrowserRouter as Router, Routes, Route, Link} from 'react-router-dom'
// import Header from './Header';
// import Footer from './Footer';
 
//  function App() {
//    return (
//      <Router>
//       <Routes>
//         <Route path='/header' element={<Header/>}/>
//         <Route path='/footer' element={<footer/>}/>
//       </Routes>
//       <nav>
//         <ul>
//           <li><Link to='/header'> Header</Link></li>
//           <li><Link to='/footer'>Footer</Link></li>
//         </ul>
//       </nav>
//      </Router>
//    )
//  }
 
//  export default App

//=>
   
// import React from "react";
// import {BrowserRouter as Router, Routes, Route, Link} from 'react-router-dom'
// import Header from './Header';
// import Footer from './Footer';
// import NotFound from './NotFound';
//  function App() {
//    return (
//      <Router>
//       <Routes>
//         <Route path='/'element={<Header/>}/>
//         <Route path='/footer' element={<Footer/>}/>
//         <Route path='*'element={<NotFound/>}/>
//       </Routes>
//       <nav>
//         <ul>
//             <li><Link to='/'> Header</Link></li>
//             <li><Link to='/footer'>Footer</Link></li>
//             <li><Link to='/wrongpath'>wrong1</Link></li>
//         </ul>
//       </nav>
//      </Router>
//    )
//  }
 
//  export default App

//=>
//     import React,{useState} from 'react'
    
//   function App() {
//   const [items, setItems] = useState([]); 
//   const [input, setInput] = useState(''); 
//   const addItems =()=>{
//     setItems([...items,input])
//     setInput('')
//   }
//   return (
//     <div>
//       <input type='text' 
//       placeholder='Add item'
//       value={input}
//       onChange={(e)=>setInput(e.target.value)}
//       />
//       <button onClick={addItems}>Add</button>
//       <ul>
//         {
//           items.map((val,index)=>(
//             <li key={index}>{val}</li>
//           )
//         )}
//       </ul>
//    </div>
//          )
// }
// export default App


//18-08-2025=>
//    import React from "react";
//    import { Routes, Route, Link, useNavigate} from 'react-router-dom';
//    import Header from'./Header';
//    import Footer from'./Footer';
//    import First from'./First';
//    function App(){
//     const navigate=useNavigate()
//         function navigation(){
//         navigate('/first')
//     }
//     return(
//         <div>
//             <Routes>
//                 <Route path='/' element={<Header/>}/>
//                 <Route path='/footer' element={<Footer/>}/>
//                 <Route path='/first' element={<First/>}/>
//             </Routes>
//             <nav>
//                 <ul>
//                     <li><Link to='/'>Header</Link></li>
//                     <li><Link to='/Footer'>Footer</Link></li>
//                 </ul>
//             </nav>
//             <button onClick={navigation}>First</button>
//         </div>
//     )
// }
//    export default App

// 19-08-2025=>
    import React, { useState } from 'react'

const App = () => {
  const [number, setNumber]= useState(1)
  const [err, setErr] = useState("")
  function handleDivide(){
    try{
    if (number===0){
      throw new Error("Number cannot divided by zero")
    }
    else{
       alert(100/number)
       setErr("")
    }
  }
  catch(error){
    setErr(error.message)

  }
}

  return (
    <div>
      <h2>Divide</h2>
      <input type="text" name="" id="" value={number}
      onChange={(e)=>setNumber(Number(e.target.value))}
      />
      <button onClick={handleDivide}>Divide</button>
      {err}
    </div>
  )
}

export default App

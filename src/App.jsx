import React, { useState } from 'react'
import './App.css'

function App() {
const [text, setText] = useState("");
const [add,setAdd]=useState([]);
  function Clear(){
setText("");

  }

  function Add(){
    if(text===""){
alert("Enter Task");

    }
    else{
      console.log("Task added");
      setAdd([...add,text])
    }
  }

  function del(index){
    setAdd(add.filter((_, i)=>i!==index));
  }
return(

<>
<div className='main'>

  <input type='text' placeholder='Enter task.... ' value={text} onChange={(e)=>setText(e.target.value)} ></input>
<button className='btn1' onClick={Add}>Add</button>
<button className='btn2' onClick={Clear}>Clear</button>
<ul className='taskbox'>
  {add.map((task,index)=>(

<li key={index} className='list'>{task} <button className='btn3' onClick={()=>del(index)}>Del</button></li>

  ))}
</ul>
</div>



    </>
  )
}

export default App

import { useState, useEffect } from "react"

export default function Dashboard(){

  const [tasks,setTasks] = useState([])
  const [title,setTitle] = useState("")
  const [editId,setEditId] = useState(null)
  const [editTitle,setEditTitle] = useState("")

  const token = localStorage.getItem("token")

  // Fetch tasks
  const fetchTasks = async () => {

    const res = await fetch("http://127.0.0.1:8000/tasks/tasks",{
      headers:{
        Authorization:`Bearer ${token}`
      }
    })  

    const data = await res.json()

    if(Array.isArray(data)){
      setTasks(data)
    }else{
      setTasks([])
    }
  }

  useEffect(()=>{
    if(token){
      fetchTasks()
    }
  },[])

  // Add task
  const addTask = async () => {

    await fetch("http://127.0.0.1:8000/tasks/tasks",{
      method:"POST",
      headers:{
        "Content-Type":"application/json",
        Authorization:`Bearer ${token}`
      },
      body:JSON.stringify({
        title:title,
        description:"",
        completed:false
      })
    })

    setTitle("")
    fetchTasks()
  }

  // Delete task
  const deleteTask = async (id) => {

    await fetch(`http://127.0.0.1:8000/tasks/tasks/${id}`,{
      method:"DELETE",
      headers:{
        Authorization:`Bearer ${token}`
      }
    })

    fetchTasks()
  }

  // Toggle complete
  const toggleComplete = async (task) => {

    await fetch(`http://127.0.0.1:8000/tasks/tasks/${task.id}`,{
      method:"PUT",
      headers:{
        "Content-Type":"application/json",
        Authorization:`Bearer ${token}`
      },
      body:JSON.stringify({
        title:task.title,
        description:task.description || "",
        completed:!task.completed
      })
    })

    fetchTasks()
  }

  // Logout
  const logout = () =>{
    localStorage.removeItem("token")
    window.location.href="/"
  }

  // Progress
  const completedTasks = tasks.filter(task => task.completed).length
  const totalTasks = tasks.length
  const progress = totalTasks === 0 ? 0 : (completedTasks / totalTasks) * 100

  return(

  <div style={{
    minHeight:"100vh",
    padding:"40px",
    background:"linear-gradient(135deg,#667eea,#764ba2)",
    display:"flex",
    justifyContent:"center",
    alignItems:"center"
  }}>

  <div style={{
    width:"500px",
    background:"rgba(255,255,255,0.9)",
    padding:"30px",
    borderRadius:"15px",
    boxShadow:"0 10px 30px rgba(0,0,0,0.2)"
  }}>

  <div style={{display:"flex",justifyContent:"space-between",alignItems:"center"}}>
    <h1>My Tasks</h1>

    <button
      onClick={logout}
      style={{
        background:"#333",
        color:"white",
        border:"none",
        padding:"8px 15px",
        borderRadius:"6px",
        cursor:"pointer"
      }}
    >
      Logout
    </button>

  </div>

  <input
    value={title}
    onChange={(e)=>setTitle(e.target.value)}
    placeholder="Enter task"
    style={{
      padding:"10px",
      marginRight:"10px",
      marginTop:"10px"
    }}
  />

  <button
    onClick={addTask}
    style={{
      background:"#667eea",
      color:"white",
      border:"none",
      padding:"10px 18px",
      borderRadius:"8px",
      cursor:"pointer",
      fontWeight:"bold"
    }}
  >
    Add Task
  </button>

  <div style={{marginTop:"20px"}}>

    <p>Progress: {Math.round(progress)}%</p>

    <div style={{
      width:"100%",
      height:"10px",
      background:"#ddd",
      borderRadius:"10px"
    }}>

    <div style={{
      width:`${progress}%`,
      height:"100%",
      background:"green",
      borderRadius:"10px"
    }}></div>

    </div>

  </div>

  <div style={{marginTop:"30px"}}>

  {tasks.map((task)=>(
    <div
      key={task.id}
      style={{
        background:"white",
        padding:"15px",
        marginBottom:"12px",
        borderRadius:"10px",
        boxShadow:"0 5px 15px rgba(0,0,0,0.1)",
        transition:"transform 0.2s ease, box-shadow 0.2s ease",
        cursor:"pointer"
      }}

      onMouseEnter={(e)=>{
        e.currentTarget.style.transform = "scale(1.03)"
        e.currentTarget.style.boxShadow = "0 10px 20px rgba(0,0,0,0.2)"
      }}
      onMouseLeave={(e)=>{
        e.currentTarget.style.transform = "scale(1)"
        e.currentTarget.style.boxShadow = "0 5px 15px rgba(0,0,0,0.1)"
      }}
    >

    <div style={{display:"flex",justifyContent:"space-between",alignItems:"center"}}>

    <div style={{display:"flex",alignItems:"center",gap:"10px"}}>

    <input
      type="checkbox"
      checked={task.completed}
      onChange={()=>toggleComplete(task)}
    />

    <span style={{
      textDecoration:task.completed ? "line-through" : "none"
    }}>
      {task.title}
    </span>

    </div>

    <button
      onClick={()=>deleteTask(task.id)}
      style={{
        background:"red",
        color:"white",
        border:"none",
        padding:"5px 10px",
        borderRadius:"5px",
        cursor:"pointer"
      }}
    >
      Delete
    </button>

    </div>

    </div>
  ))}

  </div>

  </div>

  </div>

  )
}
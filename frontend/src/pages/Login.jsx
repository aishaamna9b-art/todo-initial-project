import { useState } from "react"
import { motion } from "framer-motion"

export default function Login(){

  const [username,setUsername] = useState("")
  const [password,setPassword] = useState("")

  const handleLogin = async () => {

    const formData = new URLSearchParams()
    formData.append("username", username)
    formData.append("password", password)

    try{

      const res = await fetch("http://127.0.0.1:8000/login",{
        method:"POST",
        headers:{
          "Content-Type":"application/x-www-form-urlencoded"
        },
        body:formData
      })

      const data = await res.json()

      console.log(data)

      localStorage.setItem("token",data.access_token)

      alert("Login successful")
      window.location.href = "/dashboard"

    }catch(err){

      console.log(err)
      alert("Login failed")

    }

  }

  return(

    <div style={{
      height:"100vh",
      display:"flex",
      justifyContent:"center",
      alignItems:"center",
      background:"linear-gradient(120deg,#5f2c82,#49a09d)"
    }}>

      <motion.div
        initial={{opacity:0,y:40}}
        animate={{opacity:1,y:0}}
        transition={{duration:0.6}}
        style={{
          backdropFilter:"blur(15px)",
          background:"rgba(255,255,255,0.1)",
          padding:"40px",
          borderRadius:"15px",
          width:"340px",
          color:"white"
        }}
      >

        <h2 style={{textAlign:"center"}}>Login</h2>

        <input
        type="text"
        placeholder="Email"
        value={username}
        onChange={(e)=>setUsername(e.target.value)}
        style={{
          width:"100%",
          padding:"12px",
          marginTop:"20px",
          borderRadius:"8px",
          border:"none"
        }}
        />

        <input
        type="password"
        placeholder="Password"
        value={password}
        onChange={(e)=>setPassword(e.target.value)}
        style={{
          width:"100%",
          padding:"12px",
          marginTop:"15px",
          borderRadius:"8px",
          border:"none"
        }}
        />

        <motion.button
        whileHover={{scale:1.08}}
        whileTap={{scale:0.95}}
        onClick={handleLogin}
        style={{
          width:"100%",
          padding:"12px",
          marginTop:"20px",
          background:"#ff7eb3",
          border:"none",
          borderRadius:"8px",
          color:"white",
          fontWeight:"bold",
          cursor:"pointer"
        }}
        >
          Login
        </motion.button>

      </motion.div>

    </div>

  )
}
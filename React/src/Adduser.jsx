import { useState } from "react"
import { useNavigate } from "react-router"

export default function AddUsers()
{

    let [name,setname]=useState()
    let [roll,setroll]=useState()
    let [email,setemail]=useState()

    let url=`http://localhost:3000/users`
    let navigate=useNavigate()

    async function adduser() {
        console.log(name,roll,email)
    
        let resp=await fetch(url,{
            method:"post" , body:JSON.stringify({name,roll,email})
        })
        let respdata=resp.json()
        if(respdata)
        {
           
            alert('New User SuccessFully Added')
            navigate("/")
        }
    }

    return(
        <>
        
        <input type="text" onChange={(e)=>{setname(e.target.value)}} placeholder="Enter Name:" />
        <br /><br />
         <input type="text" onChange={(e)=>{setroll(e.target.value)}} placeholder="Enter Roll:" />
        <br /><br />
         <input type="text" onChange={(e)=>{setemail(e.target.value)}} placeholder="Enter Email:" />
        <br /><br />
        <button onClick={adduser}>AddUSer</button>
        </>
    )
}
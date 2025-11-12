// import { NavLink } from "react-router"

import { useEffect, useState } from "react"
import { NavLink, useNavigate } from "react-router"

// export default function Userlist() {

//     let data = [
//         {
//             name: 'vishal',
//             id: 101,
//             roll: 20
//         },
//         {
//             name: 'kushal',
//             id: 102,
//             roll: 23
//         },
//         {
//             name: 'rajeev',
//             id: 104,
//             roll: 20
//         },
//         {
//             name: 'ramesh',
//             id: 1033,
//             roll: 20
//         },
//     ]

//     return (
//         <>
//             <div>
//                 {
//                     data.map((item) => (
//                         <div key={item.id}>
//                             <h1>Name:{item.name}</h1>
//                             <h1>Roll:{item.roll}</h1>
//                             <h1>Id:{item.id}</h1>
//                             <NavLink to={"/userlist/userdata/" + `${item.id}` + "/" + `${item.name}` + "/" + `${item.roll}`}>{item.name}</NavLink>
//                         </div>
//                     ))
//                 }
//             </div>
//         </>
//     )
// }




export default function Userlist() {

 
    let [user,setuser]=useState([])

    let url=`http://localhost:3000/users`
    let navigate=useNavigate()

    async function getdata() {
        let resp=await fetch(url)
        let respjson=await resp.json()
        console.log(respjson)
        setuser(respjson)
    }

   async function deleteuser(i)
    {
      
        let resp=await fetch(url+"/"+i,{
            method:"delete"
        })

        resp=resp.json()
        if(resp)
        {
            alert('User is Successfully Deleted')
            getdata()
            navigate("/")
        }

    }


    useEffect(()=>{
        getdata()
    },[])


    return (
        <>
         <div style={{display:"flex", alignItems:"center",justifyContent:"space-between", border:"1px solid black", width:"90%", margin:"10px auto"}}>
              <h1>Name</h1> 
              <h1>Roll</h1>
              <h1>Email</h1>
              <h1>Actions</h1>
        </div>

            <ul style={{listStyle:"none", width:"90%", margin:"10px auto"}}>
                {
                    user.map((item)=>(
                        <li key={item.id} style={{display:"flex", alignItems:"center",justifyContent:"space-between", border:"1px solid black"}}>
                            <h4>{item.name}</h4>
                            <h4>{item.roll}</h4>
                            <h4>{item.email}</h4>
                            <button onClick={()=>{deleteuser(item.id)}}>Delete</button>
                            <button><NavLink to={`/edit/${item.id}`}>Edit</NavLink></button>
                        </li>
                    ))
                }
            </ul>
        </>
    )
}
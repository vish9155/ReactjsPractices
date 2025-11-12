/*

Reactjs-> it is a liabrary of a js. that can be used in fronted developement to make ui.it is develope by facebook in 2013 by jordn walke. it make a spa that do not refersh the browser . it is a open source liabrary

feature->

1. component based architecture->

react divide the ui with reusable component . which make it easier to reuse code. Each componet has own logic and controls .

2.virtual Dom ->

react use virtual dom beacause it is light weight copy of actual dom we can make any change in my project first update in virtual dom and compare both then reflect in actual dom.

3.jsx-> jsx stand for a javascript extention or js and xml. it  allow you to write a html into js .this approch make ui developement fast and easier.

4.React Hooks-> Hooks is a special feature of react that allow the functional component to handle state and side effect withoutnuse of class component. 


*/

// import { lazy, Suspense, use, useEffect, useReducer, useState } from "react"
// import UseToggle from "./UseToggle"
// import Subject from "./Subjects"
// import SubjectData from "./Subjects"
// import { SubjectContext } from "./ConetxtData"
// import { Routes, Route, Navigate, NavLink } from "react-router"
// import Home from "./Home"
// import About from "./About"
// import Login from "./Login"
// import Navbar from "./Navnar"
// import College from "./College"
// import Department from "./Department"
// import Student1 from "./Students2"
// import Userlist from "./Userlist"
// import Userdata from "./Userdata"
// import AddUsers from "./Adduser"
// import EditUsers from "./Edituser"


//Component -> It is is a building block of ui.that add multiple component to make a complete application. another word everything in react that makes a ui is called component we can add muliple component like navbar , sidebar , footer e.t.c to make a complete application

// import React, { lazy, Suspense, useState } from "react"
// import { Suspense, use } from "react"
// import Basic from "./Basic"
// import User from "./User"
// import Wrapper from "./Wrapper"
// // import Clock from "./Clock"
// import { useFormStatus } from "react-dom"


// import { useState, useEffect } from "react";
// import Basic from "./Basic";

// export default function App() {
//   let [theme, setTheme] = useState(() => {
//     try {
//       let saved = localStorage.getItem("data");
//       return saved ? JSON.parse(saved) : false;
//     } catch (e) {
//       console.error("Error parsing localStorage data:", e);
//       return false;
//     }
//   });

//   let [display,setdisplay]=useState(true)

//   useEffect(() => {
//     localStorage.setItem("data", JSON.stringify(theme));
//   }, [theme]);

//   let style = {
//     color: theme ? "white" : "black",
//     background: theme ? "black" : "white",
//     height: "100vh",
//     width: "100vw",
//   };

//   return (
//     <div style={style}>
//       <h2>Name: Vishal Kumar</h2>
//       <h3>Age: 20</h3>
//       <h4>Course: BCA</h4>

//       <button onClick={() => alert("Hello This Is first Component")}>Click</button>
//       <button onClick={() => setTheme(!theme)}>Toggle Theme</button>
//       <div>
//         {
//           display? <h1> To Toggle the Data Through toggle Button</h1>:null
//         }
//       </div>
//       <button onClick={()=>{setdisplay(!display)}}>Toggle</button>
//      <Basic />

//     </div>
//   );
// }

// export default function App()
// {
//   let [count,setcount]=useState(0)

//   return(
//     <>
//     <div>{count==0?<h1>0</h1>:count==1?<h1>1</h1>:count==2?<h1>2</h1>:count==3?<h1>3</h1>:null}</div>
//     <button onClick={()=>{setcount(count++)}}>count</button>
//     </>
//   )
// }


// props-> it allow to pass data to one component to another component. it is imutable data

// export default function App()
// {

//   return(
//     <>
//     <h1>Pass data to Props</h1>
//     <Basic name="Vishal" roll="30" course="Bca"  />
//     </>
//   )
// }


// pass object , array variable as props

// export default function App() {

//   let name = "vishal"
//   let roll = 30
//   let course = "Mca"

//   let obj = {
//     name: 'rakesh',
//     roll: 30,
//     course: 'Mba',
//     dsg: "trainner",
//     salary: 30000
//   }

//   let arr = [20, 30, "vivek", "Radha", "Janvi", "Rakesh"]

//   let arrofobj = [

//     {
//       name: 'rakesh',
//       roll: 30,
//       course: 'Mba',
//     },
//       {
//       name: 'kishan',
//       roll: 30,
//       course: 'bba',
//     },
//       {
//       name: 'ramu',
//       roll: 30,
//       course: 'Mba',
//     }
//       ]
//   return (
//     <>
//     {console.log(arrofobj)}
//     {/* {console.log(Object.groupBy(arrofobj,(item)=>item.name))} */}
//     {console.log(arrofobj[0].name)}
//       <h1>Pass data to Props</h1>
//       <Basic name={name} roll={roll} course={course} />
//       <User arr={arr} obj={obj} arrofobj={arrofobj} />
//       {/* {
//       arrofobj.map((item,index)=>(
//                      <div key={index}>
//                       <h1>{item.name}</h1>
//                       <h3>{item.course}</h3>
//                       <h4>{item.roll}</h4>
//                      </div>
//       )    
//       )
//       } */}
//     </>
//   )
// }


// pass the jsx or css a props

// export default function App() {
//   let name = "vishal"
//   let roll = 30
//   let course = "Mca"

//   return (
//     <>
//       <Wrapper color="Purple">

//         <h1>Name:{name}</h1>
//         <h2>Course:{course}</h2>
//         <h3>Roll:{roll}</h3>

//       </Wrapper>
//     </>
//   )
// }

// Controlled Component-> The controlled component is a form that input field values can be handle by the state

// export default function App()
// {

//   let [name,setname]=useState()
//   let [roll,setroll]=useState()
//   let [course,setcourse]=useState()

//   return(
//     <>

//     <input type="text" onChange={(e)=>{setname(e.target.value)}} placeholder="Enter Name" />
//     <br /><br />
//     <input type="text" onChange={(e)=>{setroll(e.target.value)}} placeholder="Enter Roll" />
//     <br /><br />
//     <input type="text" onChange={(e)=>{setcourse(e.target.value)}} placeholder="Enter Course" />
//     <br /><br />
//      <h1>Name:{name}</h1>
//      <h1>Roll:{roll}</h1>
//      <h1>Course:{course}</h1>
//     </>
//   )
// }


// handle input box throuh one state

// export default function App() {


//   let [data, setdata] = useState({
//     'name': '',
//     'roll': '',
//     'course': ''
//   })

//   function handle(e) {
//     setdata({ ...data, [e.target.name]: e.target.value })
//   }

//   return (
//     <>

//       <input type="text" name="name" onChange={handle} placeholder="Enter Name" />
//       <br /><br />
//       <input type="text" name="roll" onChange={handle} placeholder="Enter Roll" />
//       <br /><br />
//       <input type="text" name="course" onChange={handle} placeholder="Enter Course" />
//       <br /><br />
//       <h1>Name:{data.name}</h1>
//       <h1>Roll:{data.roll}</h1>
//       <h1>Course:{data.course}</h1>
//     </>
//   )
// }

// handle checkbox

// export default function App() {

//   let [data, setdata] = useState([])
//   function handle(e) {

//     console.log(e.target.value, e.target.checked)
//     if (e.target.checked) {

//       setdata([...data, e.target.value])

//     }
//     else {
//       setdata(data.filter((i) => i != e.target.value))
//     }

//   }

//   return (
//     <>
//       <input onChange={handle} value={"js"} type="checkbox" id="js" />
//       <label htmlFor="js">js</label>
//       <input onChange={handle} value={"react"} type="checkbox" id="react" />
//       <label htmlFor="react">react</label>
//       <input onChange={handle} value={"node"} type="checkbox" id="node" />
//       <label htmlFor="node">node</label>
//       <input onChange={handle} value={"express"} type="checkbox" id="express" />
//       <label htmlFor="express">express</label>
//       <h2>{data.toString()}</h2>
//     </>
//   )
// }

// Handle Radio box and select box

// export default function App() {

//   let [data, setdata] = useState("female")
//   let [select, setselect] = useState('vue')

//   function handle(e) {

//     console.log(e.target.value)
//     setdata(e.target.value)

//   }
//   return (
//     <>
//       <input onChange={handle} type="radio" id="male" checked={data == 'male'} value={"male"} name="gender" />
//       <label htmlFor="male">male</label>
//       <input onChange={handle} type="radio" checked={data == 'female'} id="female" value={"female"} name="gender" />
//       <label htmlFor="female">female</label>
//       <h2>Gender:{data}</h2>

//       <select onChange={(e) => { setselect(e.target.value) }} defaultValue={"vue"} >
//         <option value="js">js</option>
//         <option value="node">node</option>
//         <option value="react">react</option>
//         <option value="vue">vue</option>
//       </select>
//       <h1>select:{select}</h1>
//     </>
//   )
// } 

// make counter 

// export default function App() {
//   let [count, setcount] = useState(0)
//   let [toggle, settoggle] = useState(true)
//   let [background, setbackground] = useState(false)
//   let [vowel,setvowel]=useState('')

//   let style = {
//     background: background ? "black" : "white",
//     color: background ? "white" : "black",
//     height: '100vh',
//     width: '100vw'
//   }

//   return (
//     <>
//       <div style={style}>


//         <button onClick={() => { setcount(count++) }}>+</button>
//         <h1>count:{count}</h1>
//         <button onClick={() => { setcount(count?count--:0) }} >-</button>
//         <h1>{toggle ? <Basic /> : null}</h1>
//         <button onClick={() => { settoggle(!toggle) }}>Toggle</button>
//         <button onClick={() => { setbackground(!background) }}>ToggleBackground</button>
//         <textarea value={vowel} onChange={(e)=>{setvowel(e.target.value)}}></textarea>
//    <h1>{vowel.length}</h1>
//       </div>

//     </>
//   )
// }

// export default function App() {
//   let [input, setinput] = useState('')
//   let [todo, settodo] = useState(() => {
//     let saved = localStorage.getItem('todo')
//     return saved ? JSON.parse(saved) : []

//   })

//   useEffect(() => {
//     localStorage.setItem("todo", JSON.stringify(todo))
//   }, [todo])

//   function add() {
//     if (input == '') {
//       alert('please enter a something to do')
//       return
//     }
//     else {

//       settodo([...todo, { text: input, done: false }])

//     }
//     input=''
//   }

//   function deletedata(ind) {
//     let newtodo = todo.filter((_, i) => i != ind)
//     settodo(newtodo)
//   }
//   return (
//     <>
//       <input type="text" value={input} onChange={(e) => { setinput(e.target.value) }} />
//       <button onClick={add}>Add</button>
//       <ul>
//         {
//           todo.map((item, index) => (
//             <li key={index}>
//               {item.text ? item.text : null}
//               <span onClick={(e) => {
//                 deletedata(index)
//                 e.stopPropagation()
//               }}>delete</span>
//             </li>
//           ))
//         }
//       </ul>
//     </>
//   )
// }

// export default function App() {
//   // let [like, setlike] = useState(false)
//   // let [data, setdata] = useState({
//   //   'name': '',
//   //   'course': ''
//   // })

//   let [name,setname]=useState('')
//   let [course,setcourse]=useState('')
//   // function handle(e) {
//   //   let value = e.target.value;

//   //   setdata({ ...data, [e.target.name]: value })
//   //   
//   // }
//   function handldata() {

//     if(name==''|| course=='')
//     {
//        alert("please enter data in fields")

//     }

//     else {
//      alert('data is submited')

//      }


//   }
//   return (
//     <>
//       {/* <button onClick={() => { setlike(!like) }}>{like ? <img src="../public/red-heart.avif" /> : <img src="../public/3484553.png" />}</button>
//       <br /> */}

//         <input name="name" value={name} onChange={(e)=>{setname(e.target.value)}} type="text" placeholder="enter name" />
//         <br />
//         <br />
//         <input name="course" value={course} onChange={(e)=>{setcourse(e.target.value)}} type="text" placeholder="enter course" />
//         <br />
//         <br />
//         <button onClick={handldata} >submit</button>


//       <h1>Name:{name}</h1>
//       <h2>Course:{course}</h2>
//     </>
//   )
// }

// export default function App()
// {
//   let [toggle,settoggle]=useState(false)

//   return(
//     <>
//     <input type={toggle?'text':'password'} />
//     <button onClick={()=>{settoggle(!toggle)}}>{toggle?"Hide Password":" Show Password"}</button>
//     </>
//   )
// }

// Timer

// export default function App() {

//   let [seconds, setseconds] = useState(0)
//   let [runing, setruning] = useState(false)

//   useEffect(() => {
//     let timer;

//     if (runing) {
//       timer=setInterval(() => {

//        setseconds((prev)=>prev+1)
//       }, 1000);
//     }
//     return () => clearInterval(timer)
//   }, [runing])

//   function stop() {
//     setseconds(0)
//     setruning(false)
//   }

//   return (
//     <>
// <h1>{seconds}</h1>
// <button onClick={()=>{setruning(true)}}>start</button>
// <button onClick={()=>{setruning(false)}}>Stop</button>
// <button onClick={stop}>Reset</button>

//     </>
//   )
// }


// Loop  and nested loop in jsx

// export default function App()
// {

//   let data=[
//     {
//       college:'iet',
//       id:101,
//       website:'www.iet.com',
//       students:[
//         {
//           name:'vishal',
//           roll:20,
//           course:'bca'
//         }
//       ]
//     },
//      {
//       college:'iit',
//       id:103,
//       website:'www.iit.com',
//       students:[
//         {
//           name:'vishal',
//           roll:20,
//           course:'bca'
//         }
//       ]
//     },
//      {
//       college:'iim',
//       id:102,
//       website:'www.iim.com',
//       students:[
//         {
//           name:'vishal',
//           roll:20,
//           course:'bca'
//         }
//       ]
//     }
//   ]

//   return(
//     <>
// <div>
//   {
//     data.map((item,index)=>(
//       <div key={index}>

//         <h1>College{item.college}</h1>
//         <h3>id:{item.id}</h3>
//         <h4>website:{item.website}</h4>
//       <ul>
//         {
//           item.students.map((item,index)=>(
//             <li key={index}>
//               <h1>StudentName:{item.name}</h1>
//               <h3>Roll:{item.roll}</h3>
//               <h4>Course:{item.course}</h4>
//             </li>
//           ))
//         }
//       </ul>
//       </div>
//     ))
//   }
// </div>
//     </>
//   )
// }


// export default function App()
// {

//   let data=[
//     {
//       college:'iet',
//       id:101,
//       website:'www.iet.com',
//       students:[
//         {
//           name:'vishal',
//           roll:20,
//           course:'bca'
//         }
//       ]
//     },
//      {
//       college:'iit',
//       id:103,
//       website:'www.iit.com',
//       students:[
//         {
//           name:'vishal',
//           roll:20,
//           course:'bca'
//         }
//       ]
//     },
//      {
//       college:'iim',
//       id:102,
//       website:'www.iim.com',
//       students:[
//         {
//           name:'vishal',
//           roll:20,
//           course:'bca'
//         }
//       ]
//     }
//   ]

//   return(
//     <>

//     <User data={data} />    
//     </>
//   )
// }


// useEffect-> it can be use to manage the state side effect and use to fetch data ,use to life cycle method e.t.c

// dependencies->
/*
useEffect(()=>{
// thid code run every rendering
})


useEffect(()=>{
// thid code run only once
},[])


useEffect(()=>{
// thid code run only state or props
},[state])


useEffect(()=>{
// thid code run both state or props
},[state,props])


// life cycle method


useEffect(()=>{
// thid code run on mount
},[])

useEffect(()=>{
// thid code run on  update
},[state or props])

useEffect(()=>{
// thid code run every life cycle method
})

useEffect(()=>{
return ()=>{
  useEffect(()=>{
// thid code run on unmount
},[])
}
},[])


*/

// export default function App() {

//   let [count, setcount] = useState(0)
//   let [data, setdata] = useState(0)

// function app() {
//   console.log('hello app')
// }
// function abc() {
//   console.log('hello abc')
// }
// // app()
// // abc()

// useEffect(() => {
//   app()
//   abc()

// })

//  useEffect(() => {
//   app()
//   abc()

// },[])

// useEffect(() => {
//     app()
//     abc()

//   },[data])

// useEffect(() => {
//     app()
//     abc()

//   },[data,count])


// unmount

// useEffect(() => {
//   return () => {
//     app()
//     abc()
//   }

// },[data])


//   return (
//     <>
//       <button onClick={() => { setcount(count++) }} >count:{count ? count : 0}</button>
//       <button onClick={() => { setdata(data++) }} >data:{data ? data : 0}</button>
//     </>
//   )
// }

// export default function App() {

//   let [count, setcount] = useState(0)
//   let [data, setdata] = useState(0)

//   return (
//     <>

//    <Basic setcount={setcount} setdata={setdata} data={data} count={count} />

//     </>
//   )
// }

// make clock pass the color on body of clock

// export default function App() {
//   let [colors, setcolor] = useState('navy')
//   console.log(colors)
//   return (
//     <>

//       <Clock colors={colors}>
//         <select onChange={(e) => { setcolor(e.target.value) }} defaultValue={"navy"} >
//           <option value="red">red</option>
//           <option value="pink">pink</option>
//           <option value="aqua">aqua</option>
//           <option value="green">green</option>
//           <option value="purple">purple</option>
//           <option value="navy">navy</option>
//         </select>
//       </Clock>
//     </>
//   )
// }

// useRef-> useRef are used to handle any html element or dom ;

// export default function App() {

//   let name = useRef()
//   let course = useRef()

//   function handle() {

//     name.current.focus()
//     let Name = name.current.value
//     let courses = course.current.value
//     name.current.style.color = 'red'
//     course.current.style.color = 'blue'
//     name.current.style.background = 'pink'
//     course.current.style.background = 'aqua'


//     console.log(Name, courses)

//   }

//   return (
//     <>
//       <input type="text" ref={name} />
//       <input type="text" ref={course} />
//       <button onClick={handle}>submit</button>
//     </>
//   )
// }

// Uncontrolled Component-> It is handle the form input field value by dom or ref 

// export default function App() {

//   function handle() {
//     let name = document.querySelector("#name").value
//     let roll = document.querySelector("#roll").value
//     console.log(name)
//     console.log(roll)
//   }
//   let name = useRef()
//   let roll = useRef()

//   function handleref() {

//     console.log(name.current.value)
//     console.log(roll.current.value)
//   }

//   return (
//     <>

//       <input type="text" id="name" placeholder="Enter Name" />
//       <br /><br />
//       <input type="text" id="roll" placeholder="Enter roll" />
//       <br /><br />
//       <button onClick={handle}>Submit</button>
//       <br /><br />
//       <input type="text" ref={name} placeholder="Enter Name" />
//       <br /><br />
//       <input type="text" ref={roll} placeholder="Enter roll" />
//       <br /><br />
//       <button onClick={handleref}>Submit</button>


//     </>
//   )
// }


//pass ref data as props(forward Ref ) and lifting of state

// export default function App() {

//   function handle() {
//     let name = document.querySelector("#name").value
//     let roll = document.querySelector("#roll").value
//     console.log(name)
//     console.log(roll)
//   }
//   let name = useRef()
//   let roll = useRef()

//   function handleref() {

//     console.log(name.current.value)
//     console.log(roll.current.value)
//   }

//   return (
//     <>

//       <input type="text" id="name" placeholder="Enter Name" />
//       <br /><br />
//       <input type="text" id="roll" placeholder="Enter roll" />
//       <br /><br />
//       <button onClick={handle}>Submit</button>
//       <br /><br />
//       <Basic name={name} roll={roll} />
//       <User handleref={handleref} /> 
//     </>
//   )
// }

// Derived State-> State there value can be calculate from other state value or props within your componets.Derived state use varible or constant there are no need to any extra state;

// export default function App()
// {
//   let [user,setuser]=useState('')
//   let [users,setusers]=useState([])

// function add()
// {
// setusers([...users,user])
// }

// let total=users.length
// let lastUser=users[users.length-1]
// let unique=[...new Set(users)].length

// console.log(users)

//   return(
//     <>
//     <input type="text" onChange={(e)=>{setuser(e.target.value)}} />
//     <button onClick={add}>Add</button>
//     <h1>Total:{total}</h1>
//     <h1>LastUser:{lastUser}</h1>
//     <h2>UniqueUser:{unique}</h2>
//     <h1>{users.map((item,i)=>(
//       <div key={i}>
//         {
//           item
//         }
//       </div>
//     ))}</h1>
//     </>
//   )
// }

// export default function App() {

//   let [count, setcount] = useState(0)
//   let prevcount = useRef()
//    let [text, settext] = useState('')
//   let prevtext = useRef()
//   let [time, settime] = useState(0)
//   let timeref = useRef(0)

//   let start = () => {

//     timeref.current = setInterval(() => settime((t) => t += 1), 1000)
//   }

//   let stop = () => {
//     clearInterval(timeref.current)
//   }

//   let Reset = () => {
//     clearInterval(timeref.current)
//     timeref.current = 0
//     settime(0)
//   }

//   let name = useRef()
//   let roll = useRef()
//   let course = useRef()
//   function handle() {
//     let Name = name.current.value
//     let Roll = roll.current.value
//     let Course = course.current.value
//     console.log(Name, Roll, Course)
//   }

//   useEffect(() => {
//     prevcount.current = count
//   }, [count])

//   let box=useRef()

//   function cahngecol()
//   {
//     box.current.style.background="Black"
//     box.current.style.color='white'
//   }

//   useEffect(()=>{
//     prevtext.current=text
//   },[text])
//   return (
//     <>
//       <div ref={box} style={{height:"100vh", width:'100vw'}}>
//         <button onClick={cahngecol}>change</button>
//         <br />
//        <h1>StopWatch:{time}</h1>
//       <button onClick={start}>start</button>
//       <button onClick={stop}>stop</button>
//       <button onClick={Reset}>Reset</button>
//       <br />
//       <h1>current:{count}</h1>
//       <h2>Prevcount:{prevcount.current}</h2>
//       <br />
//       <button onClick={() => { setcount(count++) }}>Increase</button>
//       <button onClick={() => { setcount(count--) }}>Decrease</button>
//       <br />
//       <input type="text" ref={name} placeholder="Enter Name:" />
//       <br /><br />
//       <input type="text" ref={roll} placeholder="Enter Roll:" />
//       <br /><br />
//       <input type="text" ref={course} placeholder="Enter Course:" />
//       <br /><br />
//       <button onClick={handle}>submit</button>
//       <br />
//       <input type="text" placeholder="Eneter Text"  onChange={(e)=>{settext(e.target.value)}}/>

//        <h1>Current Text : {text}</h1>
//        <h2>PrevText : {prevtext.current}</h2>

//       </div>

//     </>
//   )
// }



// UseFromStatus()-> it is import through react-dom. it is neccesary to form are available

// export default function App() {



//   async function handle() {

//     await new Promise((res, rej) => {
//       setTimeout(res, 5000)

//     })

//   }

//   function FormData() {
//     let { pending } = useFormStatus()
//     return (
//       <>
//         <input type="text" placeholder="Enter Name" />
//         <br /><br />
//         <input type="text" placeholder="Enter Name" />
//         <br /><br />
//         <button disabled={pending}>{pending ? "submitting" : "Submit"}</button>
//       </>
//     )
//   }

//   return (
//     <>
//       <form action={handle}>
//         <FormData />
//       </form>
//     </>
//   )
// }

// useTransition()->it is not need to form 


// export default function App() {


// let [pending,settransition]=useTransition()
//   function handle()
//   {
//     settransition(async()=>{
//       await new Promise((res)=>{
//         setTimeout(res, 5000);

//       })
//     })
//   }



//   return (
//     <>
//       <input type="text" placeholder="Enter Name" />
//       <br /><br />
//       <input type="text" placeholder="Enter Name" />
//       <br /><br />
//       <button onClick={handle} disabled={pending}>{pending ? "submitting" : "Submit"}</button>
//     </>
//   )
// }


// export default function App() {

//   let [data, setdata] = useState(['vishal', 'raja', 'nikhil', 'raju', 'ram', 'vipin'])
//   let [emp, setemp] = useState({
//     name: 'vishal',
//     address: {

//       city: 'patna',
//       state: 'Bihar',
//       address2: {
//         pin: 844502,
//         address3: {
//           near: "kali maa asthan"
//         }
//       }

//     }
//   })

//   function handle(name) {

//     console.log(name)

//     data[data.length - 1] = name
//     console.log(name)
//     console.log(data)
//     setdata([...data])

//   }
//   // function handleobj(name){
//   //   emp.name=name

//   //   setemp({...emp,name})

//   // }

//   // function handleobj(cityname){
//   //   emp.address.city=cityname

//   //   setemp({...emp,address:{...emp.address},cityname})

//   // }


//   function handleobj(pinna) {
//     emp.address.city = pinna

//    // setemp({ ...emp, address: { ...emp.address, address2: { ...emp.address.address2 }, pinna } })
//     setemp({ ...emp, address: { ...emp.address, address2: { ...emp.address.address2 }, pinna } })
//   }


//   return (
//     <>

//       <input type="text" onChange={(e) => { handleobj(e.target.value) }} />
//       <h1>{emp.name}</h1>
//       <h2>{emp.address.city}</h2>
//       <h3>{emp.address.address2.pin}</h3>
//       <br />


//       <input type="text" onChange={(e) => { handle(e.target.value) }} />
//       <div>
//         {
//           data.map((item, index) => (
//             <div key={index}>
//               <h1>{item}</h1>
//             </div>
//           ))
//         }
//       </div>
//     </>
//   )
// }

// UseActionState()-> it is used in react to handle the form,it take to argument in function like prev data formdata, and variable like data,action,pending;


// export default function App() {

//   let [data, action, pending] = useActionState(handleform, undefined)

//  async function handleform(prev, fromdata) {


//     await new Promise((res) => {
//       setTimeout(res, 5000)
//     })



//     let name = fromdata.get('name')
//     let roll = fromdata.get('roll')
//     let password = fromdata.get('password')
//     let regex = /[A-Z0-9]+$/i
//     let email = fromdata.get('email')

//     if (name == '' || roll == "" || email == "" || password == '') {
//       alert('Please Enter Data On Form Field');
//       return
//     }

//     else if (name.length > 8) {
//       return { nameerr: "Please Enter Only 8 Character" }
//     }
//     else if (regex.test(!password)) {
//       return { passerr: "Please Enter Only  Character or Number" }
//     }
//     else if (!email.endsWith("@gmail.com")) {
//       return { emailerr: "Invalid Email Id please use this format jhon123@gmail.com" }
//     }
//     else {

//       return { message: "Data is Successfully Submitted" }
//     }

//   }


//   return (
//     <>
//       <form action={action}>

//         <input type="text" name="name" placeholder="Enter Name" />
//         <span style={{ color: "red" }}>{data?.nameerr}</span>
//         <br /><br />
//         <input type="text" name="Password" placeholder="Enter Password" />
//         <span style={{ color: "red" }}>{data?.passerr}</span>
//         <br /><br />
//         <input type="text" name="email" placeholder="Enter email" />
//         <span style={{ color: "red" }}>{data?.emailerr}</span>
//         <br />
//         <br />
//         <input type="text" name="roll" placeholder="Enter Roll" />
//         <br />
//         <br />
//         <button disabled={pending || data?.emailerr || data?.nameerr || data?.passerr} >{pending ? "submitting Data" : 'submit'}</button>
//         <span style={{ color: "green" }}>{data?.message}</span>
//       </form>

//     </>
//   )
// }


// //UseReducer()-> it is used to manage the state complexity;It is Alternative to the useState;
// // reducer()=> input  state and return new state;

// let emptydata = {
//   name: '',
//   roll: '',
//   email: '',
//   city: '',
//   course: '',
// }

// function reducer(data, action) {
//   return { ...data, [action.name]: action.val }
// }

// export default function App() {

//   let [state, dispatch] = useReducer(reducer, emptydata)

//   console.log(state)

//   return (
//     <>

//       <input type="text" onChange={(e) => { dispatch({ val: e.target.value, name: 'name' }) }} placeholder="Enter Name" />
//       <br /><br />

//       <input type="text" onChange={(e) => { dispatch({ val: e.target.value, name: 'roll' }) }} placeholder="Enter Roll" />
//       <br /><br />

//       <input type="text" onChange={(e) => { dispatch({ val: e.target.value, name: 'email' }) }} placeholder="Enter Email" />
//       <br /><br />

//       <input type="text" onChange={(e) => { dispatch({ val: e.target.value, name: 'city' }) }} placeholder="Enter City" />
//       <br /><br />

//       <input type="text" onChange={(e) => { dispatch({ val: e.target.value, name: 'course' }) }} placeholder="Enter Course" />
//       <br /><br />

//       <button>submit</button>

//       <h1>Name:{state.name}</h1>
//       <h1>Roll:{state.roll}</h1>
//       <h1>City:{state.city}</h1>
//       <h1>Email:{state.email}</h1>
//       <h1>Coure:{state.course}</h1>

//     </>
//   )
// }


// lazy -> we can load any component on demand .it is used to increase the perfomance of website.
//suspense-> it is used to handle the loading state


// import React, { lazy, Suspense, useState } from "react"
// //import Clock from "./Clock"//

// let Clocks = lazy(() => import('./Clock'))

// export default function App() {
//   //console.log(Userdata)

//   let [load, setload] = useState(false)

//   return (
//     <>
//       <button onClick={() => { setload(!load) }}>load</button>
//       <span>{load ? <Suspense fallback={<h1>Loading.....</h1>}><Clocks /></Suspense> : null}</span>

//     </>
//   )
// }


// use()-> it is used to handle promise and give the result . it is used suspense;


// import React, { Suspense, use } from "react";
// let fetchDatas=()=> fetch('https://dummyjson.com/products').then((res) => res.json())

// let fetcdata = fetchDatas()
// export default function App() {
// console.log(fetcdata)
//   return (
//     <>
//       <Suspense fallback={<h1>Data Fetching.....</h1>}>
//         <DataUs fetcdata={fetcdata} />
//       </Suspense>
//     </>
//   )
// }

// export function DataUs({ fetcdata }) {
// console.log(fetcdata)
//   let newfetchdata = use(fetcdata)
//   console.log(newfetchdata.products)
//   return (
//     <>
//       <div>
//         {
//            newfetchdata.products.map((item) => (
//             <div key={item.title}>
//               <h1>{item.title}</h1>
//             </div>
//           )) 
//         }
//       </div>
//     </>
//   )
// }


// // import React, { Suspense, use } from "react";

// // function fetchData() {
// //   return fetch("https://dummyjson.com/products").then((res) => res.json());
// // }

// // const dataPromise = fetchData();

// // export default function App() {
// //   return (
// //     <>
// //       <Suspense fallback={<h1>Data Fetching.....</h1>}>
// //         <DataUs dataPromise={dataPromise} />
// //       </Suspense>
// //     </>
// //   );
// // }

// // function DataUs({ dataPromise }) {
// //   const data = use(dataPromise);

// //   return (
// //     <div>
// //       {data.products.map((item) => (
// //         <div key={item.id}>
// //           <h2>{item.title}</h2>
// //           <p>${item.price}</p>
// //         </div>
// //       ))}
// //     </div>
// //   );
// // }


// let emptydata = {
//   name: '',
//   roll: '',
//   city: "",
//   state: '',
//   course: "",
//   email: ''
// }

// function reducer(state,action)
// {
//   return {...state,[action.name]:action.val}
// }


// export default function App() {

//   let [dispatch, setdispatch] = useReducer(reducer,emptydata)

//   return (
//     <>
//       <input type="text" onChange={(e) => { setdispatch({ val: e.target.value, name: "name" }) }} placeholder="Enter Name :" />
//       <br /><br />
//       <input type="text" onChange={(e) => { setdispatch({ val: e.target.value, name: "roll" }) }} placeholder="Enter Roll :" />
//       <br /><br />
//       <input type="text" onChange={(e) => { setdispatch({ val: e.target.value, name: "course" }) }} placeholder="Enter Course :" />
//       <br /><br />
//       <input type="text" onChange={(e) => { setdispatch({ val: e.target.value, name: "city" }) }} placeholder="Enter City :" />
//       <br /><br />
//       <input type="text" onChange={(e) => { setdispatch({ val: e.target.value, name: "state" }) }} placeholder="Enter State :" />
//       <br /><br />
//       <input type="text" onChange={(e) => { setdispatch({ val: e.target.value, name: "email" }) }} placeholder="Enter Email :" />
//       <br /><br />
//       <button>submit</button>

//       <h1>Name:{dispatch.name}</h1>
//       <h1>Roll:{dispatch.roll}</h1>
//       <h1>City:{dispatch.city}</h1>
//       <h1>Course:{dispatch.course}</h1>
//       <h1>State:{dispatch.state}</h1>
//       <h1>Email:{dispatch.email}</h1>
//     </>
//   )
// }



// let fetchdata = () => fetch(`https://dummyjson.com/users`).then((res) => res.json())
// let Respjson = fetchdata()


// export default function App() {
//   return (
//     <>
//       <Suspense fallback={<h1>Fetching Data.......</h1>}><Product Respjson={Respjson} /> </Suspense>
//     </>
//   )
// }

// export function Product({Respjson}) {

//   let users=use(Respjson)
//   console.log(users)
//   let data=users.users

//   return (
//     <>
//    <div>
//     {
//       data? data.map((item)=>(
//         <div key={item.id}>

//           <h2>FirstName:{item.firstName}</h2>
//            <h2>LastName:{item.lastName}</h2>
//            <img src={item.image} alt="" />
//         </div>
//       )):null
//     }
//    </div>
//     </>
//   )
// }

// let Users=lazy(()=>import('./Clock'))

// export default function App()
// {
//   let [load,setload]=useState(false)

//   return(
//     <>
//     <button onClick={()=>{setload(!load)}}>Load</button>
//     <h1>{load?<Suspense fallback={<h1>Data is Loading.....</h1>}><Users /></Suspense>:null}</h1>
//     </>
//   )
// }


// custom hook-> use at top level, do not call hook inside the condition body loop e.t.c


// export default function App()
// {

//   let [display,setdisplay]=UseToggle(true)

//   return(
//     <>
//     <button onClick={()=>{setdisplay(!display)}}>{display?"Hide":"Show"}</button>
//     <h1>{display?"hello vishal":null}</h1>
//     </>
//   )
// }


// Context Api-> it is a process that use to share data across the entire component without props drilling

// 1.CreareContext()
// 2.useContext()
// 3.Provider-> to provide or update value

// export default function App() {
//   let [data, setdata] = useState('math')

//   return (
//     <>
//       <SubjectContext.Provider value={data}>

//         <select onChange={(e) => { setdata(e.target.value) }} defaultValue={"math "}>

//           <option value="chemistry">chemistry</option>
//           <option value="physics">physics</option>
//           <option value="science">science</option>
//           <option value="math">math</option>
//         </select>
//         <SubjectData />
//       </SubjectContext.Provider>

//     </>
//   )
// }

// React Router -> it is used for navigation to navigete to one route to anothoer route;
// 1.Browser Router-> it enables the client-side-routing by browser history api;
// 2.Routes -> it is responsible for rendring of appropriate component based on current url;
// 3.Route -> Each Route component is define path and rendering when corresponding component path are matched.
// NavLinks/Links-> it is navigate to 1 Page to another Page

// Nested Route -> One Route Inside Another Route is Called Nested Route and use Outlet in Nested Route 
//                 to display the  data

// 404 error or redirect -> using /* in path and use Navigate for redirecting;

// export default function App() {
//   return (
//     <>

//       <Routes>
//         <Route element={<Navbar />}>
//           <Route path="/" element={<Home />} />
//           <Route path="/about" element={<About />} />
//           <Route path="/login" element={<Login />} />
//         </Route>
//         <Route path="/college" element={<College />}>
//           <Route path="/college/students" element={<Student1 />} />
//           <Route index element={<Department />} />
//         </Route>
//         {/* <Route path="/*" element={<h1> 404 erorr</h1>} /> */}
//         <Route path="/userlist" element={<Userlist />} />
//         <Route path="/userlist/userdata/:id/:name/:roll" element={<Userdata />} />
//         {/* <Route path="/*" element={<Navigate to={"/"} />} /> */}
//       </Routes>
//     </>
//   )
// }

// export default function App() {
//   return (
//     <>


//       <Routes>

//         <Route element={<Navbar />}>
//           <Route path="/" element={<Userlist />} />
//           <Route path="/edit/:id" element={<EditUsers />} />
//         </Route>
//         <Route path="/adduser" element={<AddUsers />}>

//         </Route>
//       </Routes>

//     </>
//   )
// }

// Redux Toolkits-> Rtk is official toolset to write redux logic;

import { useEffect } from "react"
import { useSelector, useDispatch } from 'react-redux'
import { decrement, increment } from "./redux/Slice"
import { fetcdata } from "./redux/UserSlice"

export default function App() {

  let countSelector = useSelector((state) => state.count.value)
  let dispatch = useDispatch()

  let userSelector = useSelector((state) => state.user.items)
  console.log(countSelector)
  console.log(userSelector)

  useEffect(() => {
    dispatch(fetcdata())
  }, [])



  return (
    <>
      <button onClick={() => { countSelector > 0 ? dispatch(decrement()) : null }}>-</button>
      <h3>Count:{countSelector}</h3>
      <button onClick={() => { dispatch(increment()) }}>+</button>
      <div>
        {
          userSelector.map((item) => (
            <div key={item.id}>
              <h1>{item.id}</h1>
              <h2>{item.firstName}</h2>
            </div>
          ))
        }
      </div>
    </>
  )
}
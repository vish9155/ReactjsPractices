// export default function Basic()
// {

import { useEffect } from "react"

//     function calculate(a,b,op)
//     {
//         if(op=="+")
//         {
//             return a+b
//         }

//         else if(op=="+")
//         {
//             return a+b
//         }

//        else if(op=="*")
//         {
//             return a*b
//         }

//        else if(op=="/")
//         {
//             return a/b
//         }
//     }

//     return(
//         <>
//         <button onClick={()=>{alert(calculate(10,20,"+"))}}>calculate</button>        
//         </>
//     )
// }


//  export default function Basic({name,roll,course})
//  {
//     return(
//         <>
//         <h1>Name:{name}</h1>
//         <h2>Roll:{roll}</h2>
//         <h3>Course:{course}</h3>
//         </>
//     )
//  }

// export default function Basic({ students }) {
//   console.log(students)
//   return (
//     <>
//       {/* <ul>
//             <li>Apple</li>
//             <li>Banana</li>
//             <li>Guava</li>
//             <li>Papaya</li>
//             <li>Lichi</li>
//         </ul> */}
//       <ul>
//         {
//           students.map((item, index) => (
//             <li key={index}>
//               <h1>StudentName:{item.name}</h1>
//               <h3>Roll:{item.roll}</h3>
//               <h4>Course:{item.course}</h4>
//             </li>
//           ))
//         }
//       </ul>
//     </>
//   )
// }


// export default function Basic({ data, count, setdata, setcount }) {

//   function app() {
//     console.log('hello app')
//   }
//   function abc() {
//     console.log('hello abc')
//   }
//   // app()
//   // abc()

//   useEffect(() => {
//     app()
//     abc()

//   })

//   //  useEffect(() => {
//   //   app()
//   //   abc()

//   // },[])

//   // useEffect(() => {
//   //     app()
//   //     abc()

//   //   },[data])

//   // useEffect(() => {
//   //     app()
//   //     abc()

//   //   },[data,count])


//   // unmount

//   // useEffect(() => {
//   //   return () => {
//   //     app()
//   //     abc()
//   //   }

//   // },[data])


//   return (
//     <>

//       <button onClick={() => { setcount(count++) }} >count:{count ? count : 0}</button>
//       <button onClick={() => { setdata(data++) }} >data:{data ? data : 0}</button>

//     </>
//   )
// }



export default function App({ name, roll }) {
  return (
    <>
      <input type="text" ref={name} placeholder="Enter Name" />
      <br /><br />
      <input type="text" ref={roll} placeholder="Enter roll" />
      <br /><br />
    </>
  )
}

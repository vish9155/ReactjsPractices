// export default function User({ arr, obj, arrofobj }) {

import Basic from "./Basic"

//     console.log(arrofobj)

//     return (
//         <>

//             <div>
//                 <h1>Object Data</h1>
//                 <h3>Name:{obj.name}</h3>
//                 <h3>salary:{obj.salary}</h3>
//                 <h3>Dsg:{obj.dsg}</h3>
//             </div>
//             <div>
//                 <h1>Array Data</h1>
//                 {
//                     arr.map((item, index) => (
//                         <div key={index}>
//                             <h2>{item}</h2>
//                         </div>
//                     ))
//                 }
//             </div>
//             <div>
//                 <h1>Array Of Object</h1>
//                 {
//                   arrofobj?  arrofobj.map((item, index) => (
//                         <div key={index}>
//                             <h1>{item.name}</h1>
//                             <h2>{item.course}</h2>
//                             <h3>{item.roll}</h3>
//                         </div>
//                     )
//                     ):null
//                 }
//             </div>

//         </>
//     )
// }


// export default function User({data})
// {
// console.log(data)
  
//   return(
//     <>
// <div>
//   {
//     data.map((item,index)=>(
//       <div key={index}>
        
//         <h1>College{item.college}</h1>
//         <h3>id:{item.id}</h3>
//         <h4>website:{item.website}</h4>
//          <Basic students={item.students} />
//       </div>
//     ))
//   }
// </div>
//     </>
//   )
// }


export default function User({handleref})
{
  return(
    <>
    <button onClick={handleref}>Submit</button>
    </>
  )
}

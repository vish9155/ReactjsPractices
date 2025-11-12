// import { NavLink, Outlet } from "react-router";

// export default function Navbar() {
//     return (
//         <>

//             <ul>
//                 <li><NavLink to={"/"}>Home</NavLink></li>
//                 <li><NavLink to={"/about"}>About</NavLink></li>
//                 <li><NavLink to={"/login"}>Login</NavLink></li>
//                 <li><NavLink to={"/college"}>College</NavLink></li>
//                 <li><NavLink to={"/userlist"}>Userlist</NavLink></li>
//                 <Outlet />
//             </ul>

//         </>
//     )
// }
import { NavLink, Outlet } from "react-router";

export default function Navbar() {
    return (
        <>

            <nav >
        <ul style={{display:"flex", alignItems:"center",justifyContent:"space-between", border:"1px solid black", width:"30%", margin:"10px auto", listStyle:"none"}}>
          <li><NavLink to={"/"}>userlist</NavLink></li>
          <li><NavLink to={"/adduser"}>AddUsers</NavLink></li>
        </ul>
        <Outlet />
      </nav>

        </>
    )
}
import { NavLink, Outlet } from "react-router";

export default function College() {
    return (
        <>
            <div>
                <h1>College Page</h1>
                <NavLink to={""}>department</NavLink>
                <NavLink to={"/college/students"}>students</NavLink>
                <Outlet />
            </div>

        </>
    )
}
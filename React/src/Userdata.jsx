import { useParams } from "react-router"

export default function Userdata()
{

    let {id,name,roll}=useParams()

    return(
        <>
        <h1>Id:{id}</h1>
        <h2>Name:{name}</h2>
        <h3>Roll:{roll}</h3>
        </>
    )
}
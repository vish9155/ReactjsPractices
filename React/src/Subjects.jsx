import { useContext } from "react"
import {  SubjectContext } from "./ConetxtData"

export default function SubjectData()
{

    let subject=useContext(SubjectContext)
   console.log(subject)
    return(
        <>
        <h1>subject:{subject}</h1>

        </>
    )
}
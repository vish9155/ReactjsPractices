import { useEffect, useState } from "react"
import { useNavigate, useParams } from "react-router"

export default function EditUsers() {

    let [name, setname] = useState()
    let [roll, setroll] = useState()
    let [email, setemail] = useState()
    let { id } = useParams()
    let url = `http://localhost:3000/users/` + id
    let navigate = useNavigate()

    async function edit() {
        console.log(name, roll, email)

        let resp = await fetch(url)
        console.log(resp)
        let respdata =  await resp.json()
        console.log(respdata)
        console.log(respdata.name)
        console.log(respdata.roll)
        console.log(respdata.email)
        setemail(respdata.email)
        setname(respdata.name)
        setroll(respdata.roll)

    }

    async function update() {

        let resp = await fetch(url, {
            method: "put", body: JSON.stringify({ name, roll, email })
        })
        let respjson = await resp.json()
        if (respjson) {
            alert('data is update Successfully')
            navigate("/")
        }
    }

    useEffect(() => {
        edit()
    }, [])

    return (
        <>

            <input type="text" value={name} onChange={(e) => { setname(e.target.value) }} placeholder="Enter Name:" />
            <br /><br />
            <input type="text" value={roll} onChange={(e) => { setroll(e.target.value) }} placeholder="Enter Roll:" />
            <br /><br />
            <input type="text" value={email} onChange={(e) => { setemail(e.target.value) }} placeholder="Enter Email:" />
            <br /><br />
            <button onClick={update}>AddUSer</button>
        </>
    )
}
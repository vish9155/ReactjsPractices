import { useEffect, useState } from "react"

export default function Clock({ colors, children }) {

    let [time, settime] = useState()

    useEffect(() => {
        setInterval(() => {
            settime(new Date().toLocaleTimeString())
            console.log(new Date().toLocaleTimeString())

        }, 1000);
    }, [])

    return (
        <>
            <div style={{ background: colors, height: "100vh", width: "100vw", padding:"20px" }}>
                {children}
                <h1>{time ? time : "hello"}</h1>
            </div>
        </>
    )
}
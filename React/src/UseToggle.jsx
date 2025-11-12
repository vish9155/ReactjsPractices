import { useState } from "react";

export default function UseToggle(defaultval)
{
    
    let [value,setval]=useState(defaultval)

    function toggle(val)
    {
        if(typeof val==='boolean')
        {
            setval(val) //set ture or false
        }
        else{
            setval(prv=>!prv) // flip previous value
        }
    }

    return [value,toggle]

}
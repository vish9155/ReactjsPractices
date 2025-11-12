

export default function Wrapper({children,color})
{
    return(
        <>
       <div style={{color:color}}>
         <h1>Wrapper class </h1>
        {children}
       </div>
        </>
    )
}
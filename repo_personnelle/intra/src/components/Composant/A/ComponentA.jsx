import { Children } from "react";

export function ComponentA({Children}){
    return (
        <>
<div className="section-wrapper" style={{ border: '3px double #222', padding: '20px', marginBottom: '20px', borderRadius: '4px' }}>
<h2 style={{ textTransform: 'uppercase', letterSpacing: '2px' }}>Module Alpha</h2>
{Children.map(children, child =>
    <div callsName="child" >
        {child}
    </div>
)}
</div>
</>
    )
}
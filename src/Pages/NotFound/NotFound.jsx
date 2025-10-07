import React from 'react'
import { Link } from 'react-router-dom'


const NotFound = () => {

  return (
    
   <div className="notfound-container" style={{width: "100%" , height: "50px" , position: "absolute" , top: "0" , borderBottom: "1px solid grey"}}>
    {/* <title>Not found</title> */}
    <div style={{fontFamily: "cursive"}}>
    <p>404 Not Found</p>
    </div>
  </div>
  )
}

export default NotFound
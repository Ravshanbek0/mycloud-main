import React, { useEffect, useState } from 'react'
import "./style.scss"
const AboutPage = () => {
  const [id , setId] = useState(null)

  useEffect(async() => {
    try{
      await axios.put(`https://zumrad-shahar.uz/${id}`);
    }catch(error){
      console.log(error)
    }

  } , [id]);

  return (
    <div>AboutPage</div>
  )
}

export default AboutPage
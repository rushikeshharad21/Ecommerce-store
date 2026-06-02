import React, { useEffect } from 'react'
import { Instance } from '../Api/Instance'
import Carder from "../components/Card"
import zustandstore from '../store/zustandstore'
const Product = () => {
  
  const Info=zustandstore((state)=>state.Info)
  const ru=async()=>{
    const api=await Instance.get("/products")
    console.log(api)
    return Info(api?.data)
  }
  //now  easily handle the data properly//
  useEffect(()=>{
  Instance.interceptors.request.use((config)=>{
    config.data="hello dadu"
    config.headers="rk:da"
    return config
  },(error)=>{
    console.log(error)
    return Promise.reject(error)
  })
    ru()

  },[])


  return (
    <div
       className=" w-screen "
      style={{
        backgroundImage: "url('https://images.unsplash.com/photo-1778090887585-b27fae5b6f03?w=1920&auto=format&fit=crop&q=90')",
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        height:"300vh",
        
        fontFamily: "'Segoe UI', sans-serif",
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        
        zIndex:1
      }}
     
    >
     <div style={{ width: "100%", minHeight: "100vh", backgroundColor: "#f5f5f5" }}>
      <Carder />
    </div>
    </div>
  )
}

export default Product
import React, { useEffect } from 'react';
import { Outlet } from 'react-router-dom';
import Navbar from "./components/navbar";
import Zustadstore from "./store/zustandstore";
import Product from  "./products.json"

const App = () => {
  const count = Zustadstore((state) => state.count);

 
  useEffect(() => {
    console.log(count);
  }, [count]);

  return (
    <div style={{ minHeight: "100vh", position: "relative" }}>

      {/* Fixed Background Layer */}
      <div style={{
        position: "fixed", top: 0, left: 0, width: "100vw", height: "100vh",
        backgroundImage: "url('https://images.unsplash.com/photo-1778984136296-00ccc5eb2092?w=1920&auto=format&fit=crop&q=90&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxmZWF0dXJlZC1waG90b3MtZmVlZHwyNHx8fGVufDB8fHx8fA%3D%3D')",
        backgroundRepeat: "no-repeat", backgroundSize: "cover", backgroundPosition: "center", zIndex: -1,
      }} />
      
      <Navbar />
      <main >
        <Outlet />
        
        
       
        
      </main>

    </div>
  );
};

export default App;
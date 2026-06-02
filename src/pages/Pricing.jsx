import React from 'react';
import List from "../components/RelativeCard";

const Pricing = () => {
  return (
    <div
      style={{
        backgroundImage: "url('https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1920&auto=format&fit=crop&q=90')",
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundAttachment: 'fixed', // Keeps background stationary while grid scrolls cleanly over it
        minHeight: 'calc(100vh - 64px)', // Dynamically factors out your header height
        width: '100vw',
        display: 'flex',
        flexDirection: 'column', // Stacks items predictably downwards
        alignItems: 'center',
        justifyContent: 'flex-start', // Anchors grid naturally at the top so it doesn't float upside
        fontFamily: "'Segoe UI', sans-serif",
        padding: '40px 20px', // Creates safe breathing room around your grid elements
        boxSizing: 'border-box'
      }}
    >
      {/* Container wrapper for your list. 
        Removed the extreme "mt-300" which was aggressively shoving items out of frame. 
      */}
      <div style={{ width: '100%', maxWidth: '1400px', marginTop: '20px' }}>
        <List />
      </div>
    </div>
  );
};

export default Pricing;
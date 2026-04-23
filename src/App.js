import React, { useState } from 'react'

export default function App() {
  const [page, setPage] = useState('home');

  return (
    <div style={{ padding: '20px', fontFamily: 'Arial' }}>
      <h1>Basic SPA Example</h1>
      <nav>
        <button onClick={() => setPage('home')}>Home</button>
        <button onClick={() => setPage('about')}>About</button>
      </nav>

      <div style={{ marginTop: '20px' }}>
        {page === 'home' && <h2>Welcome to Home Page</h2>}
        {page === 'about' && <h2>About This SPA</h2>}
      </div>
    </div>
  );
}

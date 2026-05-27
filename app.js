import React from 'react';
import ProjectBoard from './ProjectBoard';
import './App.css';

function App() {
  return (
    <div className="App">
      <header className="App-header" style={{backgroundColor: '#282c34', padding: '20px', color: 'white'}}>
        <h1>Palancho Project Manager</h1>
      </header>
      <main>
        {/* We pass a temporary ID just to get the board started */}
        <ProjectBoard projectId="64f1234567890" currentUser={{id: '1', username: 'Admin'}} />
      </main>
    </div>
  );
}

export default App;
import React from 'react';
import EntityBuilderForm from './EntityBuilderForm';

const App: React.FC = () => {
  return (
    <div className="App">
      <header style={{
        backgroundColor: '#282c34',
        padding: '20px',
        color: 'white',
        textAlign: 'center'
      }}>
        <h1>Entity Builder Application</h1>
      </header>
      <main>
        <EntityBuilderForm />
      </main>
    </div>
  );
};

export default App;

import React, { useState } from 'react';
import './App.css';
import PredictorForm from './components/PredictorForm';


function App() {
  return (
    <div className="background-image min-h-screen flex flex-col">
      <main className="flex-grow container mx-auto px-4 py-10 flex justify-end">
        <PredictorForm />
      </main>
    </div>
  );
}

export default App;

import { useState } from 'react';
import Hero from './Hero';
import Dashboard from './Dashboard';

function App() {
  const [entered, setEntered] = useState(false);
  return entered ? <Dashboard /> : <Hero onEnter={() => setEntered(true)} />;
}

export default App;


import { useState } from 'react';
import './App.css'
import Posts from './components/Posts'
import NormalFetch from './components/NormalFetch';

function App() {
  const [isMount, setIsMount] = useState<boolean>(false);

  return (
    <div className="App">
      <button onClick={() => setIsMount((prev:any)=>!prev)}>Toggle</button>
      {/* {isMount && <Posts />} */}
      {isMount && <NormalFetch />}
    </div>
  )
}

export default App

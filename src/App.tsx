
import { useState } from 'react';
import './App.css'
// import Posts from './components/Posts'
// import PostById from './components/PostById';
import CreatePost from './components/CreatePost';
import Posts from './components/Posts';
// import NormalFetch from './components/NormalFetch';

function App() {
  const [isMount, setIsMount] = useState<boolean>(false);

  return (
    <div className="App">
      <button onClick={() => setIsMount((prev:any)=>!prev)}>Toggle</button>
      {/* {isMount && <Posts />} */}
      {/* {isMount && <PostById id={3} />} */}
      <CreatePost/>
      <Posts/>
      {/* {isMount && <NormalFetch />} */}
    </div>
  )
}

export default App

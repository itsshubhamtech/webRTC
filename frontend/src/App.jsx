import './App.css';
import { Router, Routes, Route } from 'react-router-dom';
import Landing from "./pages/Landing";
import Authentication from "./pages/Authentication";
import Home from "./pages/Home";
import VideoMeetComponent from './pages/VideoMeet';

function App() {

  return (
    <Routes>
      <Route path='/' element={<Landing />} />
      <Route path='/auth' element={<Authentication />} />
      <Route path='/home' element={<Home />} />
      <Route path='/:url' element={<VideoMeetComponent/>} />
    </Routes>
  )
}

export default App

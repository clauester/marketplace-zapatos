
import './App.css'
import CheckOut from './pages/CheckOut'
import Home from './pages/Home'
import { Route, Routes } from 'react-router-dom'

function App() {
  

  return (
    // <>
      
    //   <Home/>
    // </>
    <Routes>
      <Route path="/" element={<Home />} />
       <Route path="/shoes/:id" element={<Home />} />
        <Route path="/checkout" element={<CheckOut />} />
       
    </Routes>

  )
}

export default App

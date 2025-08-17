import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Form from './Components/Form'
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import Details from './Components/Details'
import AdminSettingsUI from './Components/AdminSettings'

function App() {
  const [data, setData] = useState([])

  return (
    <>
     <Routes>
      <Route path="/" element={<Form data={data} setData={setData} />} />
      <Route path="/details" element={<Details data={data} setData={setData} />} />
      <Route path='/settings' element={<AdminSettingsUI/> }/>
    </Routes>
    </>
  )
}

export default App

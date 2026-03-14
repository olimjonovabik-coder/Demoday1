import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Layout from './Pages/Layout'
import Users from './Pages/Users'
import AddUser from './Pages/Addproduct'

const App = () => {
  return (
    <div>
      <Routes>
        <Route path='/' element={<Layout />}>
        <Route path='/' element={<Users/>}/>
        <Route path='/addproduct' element={<AddUser/>}/>
        </Route>
      </Routes>

    </div>
  )
}

export default App

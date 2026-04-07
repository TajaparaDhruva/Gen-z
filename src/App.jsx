import React from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'
import Home from "./pages/Home"
import About from "./pages/About"
import Career from "./pages/Career"
import Contact from "./pages/Contact"
import Support from "./pages/Support"
import Login from "./pages/Login"
import Signup from "./pages/Signup"
import ForgotPassword from "./pages/ForgotPassword"
import Nav from "./components/Nav"
import ProtectedRoute from "./components/ProtectedRoute"


const App = () => {
  const location = useLocation();
  const authPages = ['/login', '/signup', '/forgot-password'];
  const isAuthPage = authPages.includes(location.pathname);

  return (
    <>
      {!isAuthPage && <Nav/>}
      <Routes>
        {/* Public Routes */}
        <Route path='/login' element={<Login/>} />
        <Route path='/signup' element={<Signup/>} />
        <Route path='/forgot-password' element={<ForgotPassword/>} />

        {/* Protected Routes */}
        <Route path='/' element={<ProtectedRoute><Home/></ProtectedRoute>} />
        <Route path='/about' element={<ProtectedRoute><About/></ProtectedRoute>} />
        <Route path='/career' element={<ProtectedRoute><Career/></ProtectedRoute>} />
        <Route path='/contact' element={<ProtectedRoute><Contact/></ProtectedRoute>} />
        <Route path='/support' element={<ProtectedRoute><Support/></ProtectedRoute>} />
      </Routes>
    </>
  )
}

export default App
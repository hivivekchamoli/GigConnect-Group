import React from 'react';
import './index.css'
import SignUp from './components/SignUp'
import Login from './components/Login'
import { Routes, Route } from "react-router-dom";
import LandingPage from './pages/LandingPage'
function App() {
    return (
        <>
            <Routes>
                <Route path="/" element={<LandingPage />} />
                <Route path="/login" element={<Login />} />
                <Route path="/signup" element={<SignUp />} />
            </Routes>
        </>
    )

}

export default App

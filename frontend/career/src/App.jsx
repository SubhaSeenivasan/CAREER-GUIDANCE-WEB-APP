import React from 'react'
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import './App.css'
import LandingPage from './pages/LandingPages';
import Auth from './pages/Auth';
import Chatbot from "./pages/Chatbot";
import ProtectedRoute from './pages/ProtectedRoute';
function App() {
 

  return (
    <>
<Routes>
  <Route path="/" element={<LandingPage />} />
  <Route path="/Authpage" element={<Auth />} />
  <Route path="/chatbot" element={<ProtectedRoute> <Chatbot /></ProtectedRoute>} />
</Routes>

</>
  );
}

export default App;
import { Routes, Route } from "react-router-dom"

import HomePage from "@/pages/HomePage"
import PracticeAreasPage from "./pages/PracticeAreasPage"
import AboutPage from "@/pages/AboutPage"
import ContactPage from "./pages/ContactPage"


function App() {

  return (
    <>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/practice-areas" element={<PracticeAreasPage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/contact" element={<ContactPage />} />
      </Routes>
    </>
  )
}

export default App

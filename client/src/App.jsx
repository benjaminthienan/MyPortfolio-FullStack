import { Routes, Route } from "react-router-dom"
import NavBar from "./components/NavBar"
import Home from "./components/Home"
import About from "./components/About"
import Projects from "./components/Projects"
import Services from "./components/Services"
import Contact from "./components/Contact"
import SignUp from "./components/SignUp"
import SignIn from "./components/SignIn"
import "./App.css"

export default function App() {
  return (
    <div>
      <Navbar />
      <main style={{ paddingTop: 80, paddingLeft: 16, paddingRight: 16 }}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/services" element={<Services />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/signup" element={<SignUp />} />
          <Route path="/signin" element={<SignIn />} />
          <Route path="*" element={<p>Not Found</p>} />
        </Routes>
      </main>
    </div>
  )
}

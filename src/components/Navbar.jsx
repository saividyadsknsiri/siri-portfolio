import { Link } from "react-router-dom"

function Navbar() {
  return (
    <nav style={{display:"flex", gap:"20px", padding:"20px", background:"#111", color:"white"}}>
      
      <Link to="/">Home</Link>
      <Link to="/about">About</Link>
      <Link to="/skills">Skills</Link>
      <Link to="/projects">Projects</Link>
      <Link to="/contact">Contact</Link>

    </nav>
  )
}

export default Navbar
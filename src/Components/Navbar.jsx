import react from "react";
import logo from "../assets/whole.png";
import "./Nav.css";
import searchicon from "../assets/searchicon.svg"

function Navbar(){
return(
<div className="navbar">
<img src= {logo} alt="logo" className="img"/>
<div className="search-bar">
<span className="search-icon">
<img src={searchicon} alt="search"/>
<svg width="20" height="20" viewBox="0 0 20 20" fill="none">
  <circle cx="9" cy="9" r="7" stroke="currentColor" strokeWidth="2" fill="none"/>
  <line x1="15" y1="15" x2="12.5" y2="12.5" stroke="currentColor" strokeWidth="2"/>
</svg>

</span>
<input type="text" className="search-input" placeholder="Search for your favourite groups in ATG"></input>
</div>


 <p className="nav-text">Create account.Its free!</p>



</div>

)


}
export default Navbar
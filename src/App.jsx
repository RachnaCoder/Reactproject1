import React from 'react';
import Cards from './Components/Cards.jsx';
import './App.css';
import Rectangle3 from "./assets/Rectangle3.jpg";
import Rectangle2 from "./assets/Rectangle2.jpg";
import Rectangle1 from "./assets/Rectangle1.jpg";
import profile1 from "./assets/profile1.jpg";
import profile2 from "./assets/profile2.jpg";
import profile3 from "./assets/profile3.jpg";
import profile4 from "./assets/profile4.jpg";
import header from "./assets/header.png";
import Navbar from './Components/Navbar.jsx';


const posts = [
  {
    category: "Article",
    title: "What if famous brands had regular fonts?",
    author: "Sarthak Kamra",
    image: Rectangle3,
    profileimage: profile1,
  },
  {
    category: "Education",
    title: "What if famous brands had regular fonts?",
    author: "Sarthak Kamra",
    image: Rectangle2,
    profileimage: profile2,
  },
  {
    category: "MeetUps",
    title: "What if famous brands had regular fonts?",
    author: "Sarthak Kamra",
    image: Rectangle1,
    profileimage: profile3,
  },
  {
    category: "Article",
    title: "What if famous brands had regular fonts?",
    author: "Sarthak Kamra",
    image: Rectangle3,
    profileimage: profile4,
  },
];

function App() {
  return (
    <>
    <Navbar/>
    
        <img src={header} alt="bannerimage" className='banner-img'></img>

      <div className='Tags'>
        
       <li>All Posts</li>
        <li>Article</li>
        <li>Education</li>
        <li>Event</li>
        <li>Job</li>

      </div>
    <div className="container">
      
      <div className="main-content">
        <div className="feed">
          {posts.map((post, idx) => (
            <Cards post={post} key={idx} />
          ))}
        </div>
        <aside className="sidebar">
          <h3>RECOMMENDED GROUPS</h3>
          <ul>
            <div className='side'>
            <li>Leisure</li> <button className="secondary-btn">Follow</button></div>
            <div className='side'>
            <li>Activism</li>
            <button className="secondary-btn">Follow</button>
            </div>
            <div className='side'>
            <li>MBA</li>
            <button className="secondary-btn">Follow</button>
            </div>
            <div className='side'>
            <li>Philosophy</li>
            <button className="secondary-btn">Follow</button>
            </div>
          </ul>
          
        </aside>
      </div>
    </div>
    </>
  );
}

export default App;

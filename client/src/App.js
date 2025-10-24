import React from "react";
import NavBar from "./components/NavBar";
import Intro from "./components/intro/intro";
import Skill from "./components/skills/Skill";
import Portfolio from "./components/portfolio/Portfolio";
import Contact from "./components/contact/Contact";

function App() {
  return (
    
      <div className="App">
        <NavBar />
        <Intro />
        <Skill />
        <Portfolio />
        <Contact/>

        

        {/* If you still want contact at bottom */}
        
      </div>
 
  );
}

export default App;

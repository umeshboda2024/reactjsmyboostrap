import "./App.css";
import "bootstrap/dist/css/bootstrap.min.css";
import Mainsection from "./component/Mainsection";
import MyNavbar from "./component/Navbar";
import About from "./component/About";
import Service from "./component/Service";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Slider from "react-slick";
import React, { useState } from "react";



function App() {


  return (
    <div className="App">
     <MyNavbar/>
      <Mainsection/>
      <About/>
      <Service/>
     
   
   </div>
  );
}

export default App;




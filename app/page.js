'use client'
import AboutMe from "./components/AboutMe";
import Contact from "./components/Contact";
import Header from "./components/Header";
import MyWorks from "./components/MyWorks";
import NavBar from "./components/NavBar";
import Services from "./components/Services";


export default function Home() {
 return(
  <>
  
  <NavBar/>
  <Header/>
  <AboutMe/>
  <Services/>
  <MyWorks />
  <Contact/>
  </>
 )
}

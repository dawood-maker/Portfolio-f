import "./App.css";
import About from "./Components/About/About";
import Contact from "./Components/Contact/Contact";
import Home from "./Components/Home/Home";
import Nav from "./Components/Nav/Nav";
import Project from "./Components/Project/Project";

function App() {
  return (
    <>
      <Nav />
      <Home />
      <About />
      <Project />
      <Contact />
    </>
  );
}

export default App;
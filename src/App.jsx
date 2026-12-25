import { ReactLenis } from "lenis/react";
import "lenis/dist/lenis.css";
import Navbar from "./Components/Navbar";
import Home from "./Components/Home";
import About from "./Components/About";
import WhyUs from "./Components/WhyUs";

const App = () => {
  return (
    <ReactLenis root options={{ lerp: 0.1, anchors: true }}>
      <div>
        <Navbar />
        <Home />
        <About />
        <WhyUs />
      </div>
    </ReactLenis>
  );
};

export default App;
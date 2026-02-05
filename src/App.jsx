import About from "./components/About";
import Home from "./components/Home";
import Unlock from "./components/Unlock";
import Amenities from "./components/Amenities";
import Floor from "./components/Floor";
import Glimpse from "./components/Glimpse";
import Quality from "./components/Quality";
import Bottom from "./components/Bottom";
import Contact from "./components/Contact";
import FloatingButtons from "./components/FloatingButton";

function App() {
  return (
    <div className="overflow-hidden">
        <Home />
        <About />
        <Unlock />
        <Amenities />
        <Floor />
        <Glimpse />
        <Quality />
        <Bottom />
        <Contact />

        <FloatingButtons />
    </div>
  );
}

export default App;

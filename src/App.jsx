import Navbar from "./components/Navbar/Navbar";
import Hero from "./components/Hero/Hero";
import About from "./components/About/About";

function App() {
  return (
    <main className="bg-[#050816] text-white">
      <Navbar />
      <Hero />
      <About />
    </main>
  );
}

export default App;
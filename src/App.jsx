import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Clients from "./components/Clients";
import Community from "./components/Community";
import About from "./components/About";
import BlogSection from "./components/BlogSection";
import CTASection from "./components/CTASection";
import Footer from "./components/Footer";

function App() {
  return (
    <div>
      <Navbar />
      <Hero />
      <Clients />
      <Community />
      <About />
      <BlogSection />
      <CTASection />
      <Footer />
    </div>
  );
}

export default App;

import {
  Hero,
  Navbar,
  About,
  Contact,
  Experience,
  Feedbacks,
  Tech,
  Works,
  Certificates,
  StarsCanvas,
  // TerminalContactForm,
} from "./components";

const App = () => {
  return (
    <div className="relative z-0 bg-primary">
      <div className="bg-hero-pattern bg-cover bg-no-repeat bg-center">
        <Navbar />
        <Hero />
      </div>
      <About />
      <Experience />
      <Tech />
      <Works />
      <Certificates />
      <Feedbacks />
      <div className="relative z-0">
        <Contact />
        {/* <TerminalContactForm /> */}
        <StarsCanvas />
      </div>
    </div>
  );
};

export default App;

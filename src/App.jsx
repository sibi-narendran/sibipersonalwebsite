import HeroSection from "./components/HeroSection";
import InterestingEventsPartOne from "./components/InterestingEventsPartOne";
import CollegeDropoutSection from "./components/CollegeDropoutSection";
import Ventures from "./components/Ventures";
import InterestingEventsPartTwo from "./components/InterestingEventsPartTwo";
import FunStuffs from "./components/FunStuffs";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import BlogPage from "./components/BlogPage";
import BirthdaysPage from "./components/BirthdaysPage";
import TextFirstAgi from "./components/TextFirstAgi";
import "./App.css";

const App = () => {
  const pathname = window.location.pathname.replace(/\/+$/, "") || "/";

  if (pathname === "/blog") {
    return <BlogPage />;
  }

  if (pathname === "/birthdays") {
    return <BirthdaysPage />;
  }

  if (pathname === "/blog/text-first-agi") {
    return <TextFirstAgi />;
  }

  return (
    <div className="App site-portfolio">
      <Navbar />
      <HeroSection />
      <InterestingEventsPartOne />
      <CollegeDropoutSection />
      <Ventures />
      <InterestingEventsPartTwo />
      <FunStuffs />
      <Footer />
    </div>
  );
};

export default App;

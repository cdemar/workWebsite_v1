import CallToAction from "../components/CallToAction";
import Contact from "../homeSection/Contact";
import About from "../homeSection/About";
import Blogs from "../homeSection/Blogs";
import Hero from "../homeSection/Hero";
import Service from "../homeSection/Service";

const Home = () => {
  return (
    <>
      <Hero />
      <About />
      <CallToAction />
      <Service />
      {/* <Testimonials /> */}
      <Blogs />
      <Contact />
    </>
  );
};

export default Home;

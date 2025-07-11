import CallToAction from "../components/CallToAction";
import Contact from "../homeSection/Contact";
import About from "../homeSection/About";
import Blogs from "../homeSection/Blogs";
import Hero from "../homeSection/Hero";
import Service from "../homeSection/Service";
import Title from "../components/Title";
import Newsletter from "../homeSection/Newsletter";

const Home = () => {
  return (
    <>
      <Title title="ABCDEMAR" />
      <Hero />
      <About />
      <CallToAction />
      <Service />
      <Blogs />
      <Newsletter />
      <Contact />
    </>
  );
};

export default Home;

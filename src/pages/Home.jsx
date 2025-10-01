import About from "../homeSection/About";
import Hero from "../homeSection/Hero";
import Service from "../homeSection/Service";
import Title from "../components/Title";
import ContactUs from "../homeSection/ContactUs";
import Testimonials from "../homeSection/Testimonials";

const Home = () => {
  return (
    <>
      <Title title="ABCDEMAR" />
      <Hero />
      <About />
      <Service />
      <Testimonials />
      <ContactUs />
    </>
  );
};

export default Home;

import About from "../homeSection/About";
import Hero from "../homeSection/Hero";
import Service from "../homeSection/Service";
import Title from "../components/Title";
import ContactNews from "../homeSection/ContactNews";

const Home = () => {
  return (
    <>
      <Title title="ABCDEMAR" />
      <Hero />
      <About />
      <Service />
      <ContactNews />
    </>
  );
};

export default Home;

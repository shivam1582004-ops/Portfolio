import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import CustomCursor from "./components/CustomCursor";
import Header from "./components/header";
import HeroSection from "./components/heroSection";
import About from "./components/About";
import Projects from "./components/Projects";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import ProgressBar from "./components/ProgressBar";
import { useEffect } from "react";

export default function App() {
    useEffect(() => {
        // register scrolltrigger plugin
        gsap.registerPlugin(ScrollTrigger);

        // refresh scrollTrigger when the page is fully loaded
        ScrollTrigger.refresh();

        // clean up scroll... on component unmount
        return () => {
            ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
        };
    }, []);

    return (
        <>
            {/* The Header component is correctly placed */}
            <Header />

            {/*
              THE CORRECTION: Wrap each section component with a
              <section> element and give it a unique ID.
              This ID must match the href in your Header component.
            */}

            {/* Home/Hero Section */}
            <section id="home">
                <HeroSection />
            </section>

            {/* The CustomCursor and ProgressBar can stay outside of a section */}
            <CustomCursor />
            <ProgressBar />

            {/* About Section */}
            <section id="about">
                <About />
            </section>

            {/* Projects Section */}
            <section id="projects">
                <Projects />
            </section>

            {/* Contact Section */}
            <section id="contact">
                <Contact />
            </section>

            {/* The Footer is correctly placed at the bottom */}
            <Footer />
        </>
    );
}
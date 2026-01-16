import { Helmet } from "react-helmet-async";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Specialization from "@/components/Specialization";
import HotelConcept from "@/components/HotelConcept";
import Services from "@/components/Services";

import Approach from "@/components/Approach";
import Testimonials from "@/components/Testimonials";
import HomePricing from "@/components/HomePricing";


import FAQ from "@/components/FAQ";
import Contact from "@/components/Contact";

import Footer from "@/components/Footer";
import StickyCTA from "@/components/StickyCTA";

import { useEffect } from "react";
import { useLocation } from "react-router-dom";

const Index = () => {
  const location = useLocation();

  useEffect(() => {
    if (location.hash) {
      const element = document.querySelector(location.hash);
      if (element) {
        setTimeout(() => {
          element.scrollIntoView({ behavior: "smooth" });
        }, 100);
      }
    }
  }, [location]);
  return (
    <div className="min-h-screen bg-background">
      <Helmet>
        <title>Artifex Web | Professional Hotel Website Design & SEO</title>
        <meta name="description" content="Artifex Web specializes in premium hotel website design and Local SEO for independent hotels. Get more direct bookings with high-converting, mobile-friendly websites." />
        <link rel="canonical" href="https://artifexweb.in/" />
      </Helmet>
      <Navbar />
      <Hero />
      <Specialization />
      <HotelConcept />
      <HomePricing />
      <Services />

      <Approach />

      <Testimonials />

      <FAQ />
      <Contact />

      <Footer />
      <StickyCTA />
    </div>
  );
};

export default Index;

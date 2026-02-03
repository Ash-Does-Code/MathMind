import Benefits from "@/components/Benefits";
import Courses from "@/components/Courses";
import Difference from "@/components/Difference";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import Nav from "@/components/Nav";
import Testimonials from "@/components/Testimonials";
import Image from "next/image";

export default function Home() {
  return (
    <div className=" min-h-screen  bg-zinc-50 font-sans dark:bg-black">
      <Nav/>
      <Hero/>
      <Difference/>
      <Courses/>
      <Benefits/>
      <Testimonials/>
      <Footer/>
    </div>
  );
}

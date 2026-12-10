import About from "@/components/About";
import CTASection from "@/components/CTA";
import FAQ from "@/components/FAQ";
import Hero from "@/components/Hero";
import Process from "@/components/Process";
import Reviews from "@/components/Reviews";
import Services from "@/components/Services";
import Stats from "@/components/Stats";
import Usp from "@/components/USP";
import CaseStudies from "@/components/VideoReviews";

export default function Home() {
  return (
    <div>
     <Hero/>
     <Stats/>
     <Usp/>
     <CaseStudies/>
     <About/>
     <Services/>
     <Process/>
     <Reviews/>
     <FAQ/>
     <CTASection/>
    </div>
  );
}

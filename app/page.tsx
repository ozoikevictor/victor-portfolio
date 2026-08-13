"use client";

import { useEffect, useState } from "react";

import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Skills from "@/components/Skills";
import Services from "@/components/Services";
import Projects from "@/components/Projects";
import WorkProcess from "@/components/WorkProcess";
import Testimonials from "@/components/Testimonials";
import FAQ from "@/components/FAQ";
import HireCTA from "@/components/HireCTA";
import Contact from "@/components/Contact";
import Certificates from "@/components/Certificates";
import GithubCalendar from "@/components/GithubCalendar";
import Footer from "@/components/Footer";

import AIChat from "@/components/AIChat";
import BackToTop from "@/components/BackToTop";

import Loader from "@/components/Loader";

import SectionAnimation from "@/components/SectionAnimation";


export default function Home(){

const [loading,setLoading]=useState(true);


useEffect(()=>{

const timer=setTimeout(()=>{

setLoading(false);

},2000);


return ()=>clearTimeout(timer);


},[]);



if(loading){

return <Loader/>;

}



return (

<>

<Navbar/>


<SectionAnimation>
<Hero/>
</SectionAnimation>



<SectionAnimation>
<About/>
</SectionAnimation>



<SectionAnimation>
<Skills/>
</SectionAnimation>



<SectionAnimation>
<Services/>
</SectionAnimation>



<SectionAnimation>
<Projects/>
</SectionAnimation>



<SectionAnimation>
<WorkProcess/>
</SectionAnimation>



<SectionAnimation>
<Testimonials/>
</SectionAnimation>



<SectionAnimation>
<FAQ/>
</SectionAnimation>



<SectionAnimation>
<HireCTA/>
</SectionAnimation>



<SectionAnimation>
<Contact/>
</SectionAnimation>



<SectionAnimation>
<Certificates/>
</SectionAnimation>



<SectionAnimation>
<GithubCalendar/>
</SectionAnimation>



<Footer/>


<BackToTop/>

<AIChat/>


</>

);

}

import Head from "next/head";
import Nav from "@/comps/landing/Nav";
import Hero from "@/comps/landing/Hero";
import VideoSection from "@/comps/landing/VideoSection";
import Platform from "@/comps/landing/Platform";
import Features from "@/comps/landing/Features";
import Signup from "@/comps/landing/Signup";
import AgentFinderSection from "@/comps/AgentFinderSection";
import SiteFooter from "@/comps/landing/SiteFooter";

export default function TalentOSPage() {
  return (
    <>
      <Head>
        <title>Driip — The AI-Powered Hiring OS for Growing Teams</title>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.png" type="image/png" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Roboto:ital,wght@0,300;0,400;0,500;0,700;1,400&family=Roboto+Mono:wght@400;500&display=swap"
          rel="stylesheet"
        />
      </Head>
      <Nav />
      <Hero />
      <VideoSection />
      <Platform />
      <Features />
      <AgentFinderSection />
      <Signup />
      <SiteFooter />
    </>
  );
}

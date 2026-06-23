import Image from "next/image";

import CardContainer from "./components/CardContainer";
import Review from "./components/Review";
import Country from './components/Country'
import Hero from "./components/Hero";
export default function Home() {


  return (
    <>
      <Hero/>
      <CardContainer />
      <Review/>
    </>
  );
}

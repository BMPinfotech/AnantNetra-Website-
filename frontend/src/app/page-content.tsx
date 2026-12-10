import dynamic from "next/dynamic";

import DeferredWorldMap from "./components/DeferredWorldMap";
import EngineeringHub from "./components/EngineeringHub";
import PlatformArchitecture from "./components/PlatformArchitecture";
import PreFooterCTA from "./components/PreFooterCTA";
import ProductsSection from "./components/ProductsSection";
import { AnimatedTestimonialsDemo } from "./components/Testimonial";

const BentoGrids = dynamic(() => import("./components/BentoGrid"));

export default function PageContent() {
  return (
    <>
      <BentoGrids />
      <ProductsSection />
      <EngineeringHub />
      <DeferredWorldMap />
      <AnimatedTestimonialsDemo />
      <PlatformArchitecture />
      {/* <PreFooterCTA /> */}
    </>
  );
}

import dynamic from "next/dynamic";

import DeferredWorldMap from "./DeferredWorldMap";
import EngineeringHub from "./EngineeringHub";
import PlatformArchitecture from "./PlatformArchitecture";
import ProductsSection from "./ProductsSection";
import { AnimatedTestimonialsDemo } from "./TestimonialsSection";

const BentoGrids = dynamic(() => import("./BentoGrid"));

export default function PageContent() {
  return (
    <>
      <BentoGrids />
      <ProductsSection />
      <EngineeringHub />
      <DeferredWorldMap />
      <AnimatedTestimonialsDemo />
      <PlatformArchitecture />
    </>
  );
}

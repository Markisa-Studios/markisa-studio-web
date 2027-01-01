import { Hero } from "@/components/sections/hero";
import { Philosophy } from "@/components/sections/philosophy";
import { Capabilities } from "@/components/sections/capabilities";
import { Products } from "@/components/sections/products";
import { Work } from "@/components/sections/work";
import { Thinking } from "@/components/sections/thinking";
import { Invitation } from "@/components/sections/invitation";
import { ShootingStars } from "@/components/effects/shooting-stars";

export default function HomePage() {
  return (
    <>
      <ShootingStars />
      <main className="relative z-10 flex flex-col">
        <Hero />
        <Philosophy />
        <Capabilities />
        <Products />
        <Work />
        <Thinking />
        <Invitation />
      </main>
    </>
  );
}

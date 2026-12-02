import Nav from "@/components/nav";
import Hero from "@/components/hero";
import Games from "@/components/games";
import Products from "@/components/products";
import About from "@/components/about";
import Proof from "@/components/proof";
import Contact from "@/components/contact";
import Jury from "@/components/jury";
import HashLinks from "@/components/hash-links";

export default function Home() {
  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-paper"
      >
        Skip to content
      </a>
      <HashLinks />
      <Nav />
      <main id="main">
        <Hero />
        <Games />
        <Products />
        <About />
        <Proof />
        <Jury />
        <Contact />
      </main>
    </>
  );
}

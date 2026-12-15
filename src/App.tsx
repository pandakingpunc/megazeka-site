import { Assistant } from "./components/Assistant";
import { Chapters } from "./components/Chapters";
import { FamilyIndex } from "./components/FamilyIndex";
import { Footer } from "./components/Footer";
import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { Method } from "./components/Method";

export default function App() {
  return (
    <>
      <div className="grain" aria-hidden="true" />
      <Header />
      <main id="main">
        <Hero />
        <FamilyIndex />
        <Chapters />
        <Assistant />
        <Method />
      </main>
      <Footer />
    </>
  );
}

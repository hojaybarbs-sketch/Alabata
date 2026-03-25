/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Navbar } from "./components/Navbar";
import { Hero } from "./components/Hero";
import { Marquee } from "./components/Marquee";
import { TalentManagement } from "./components/TalentManagement";
import { Academy } from "./components/Academy";
import { Services } from "./components/Services";
import { Contact } from "./components/Contact";
import { About } from "./components/About";
import { Footer } from "./components/Footer";

export default function App() {
  return (
    <main className="min-h-screen bg-alabasta-bg text-alabasta-fg selection:bg-alabasta-accent selection:text-white">
      <Navbar />
      <Hero />
      <Marquee />
      <TalentManagement />
      <Academy />
      <Services />
      <Contact />
      <About />
      <Footer />
    </main>
  );
}

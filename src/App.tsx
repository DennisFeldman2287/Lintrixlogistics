/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */
import { Navbar } from "./components/Navbar";
import { Hero } from "./components/Hero";
import { Audience } from "./components/Audience";
import { Services } from "./components/Services";
import { Technology } from "./components/Technology";
import { SocialProof } from "./components/SocialProof";
import { Footer } from "./components/Footer";

export default function App() {
  return (
    <div className="min-h-screen flex flex-col bg-white overflow-x-hidden selection:bg-brand-600 selection:text-white">
      <Navbar />
      <Hero />
      <Audience />
      <Services />
      <Technology />
      <SocialProof />
      <Footer />
    </div>
  );
}

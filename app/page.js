import Hero from "@/components/Hero";
import Navbar from "@/components/layout/navbar";
import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <div className="bg-primary">
      <Navbar />
      <Hero />
    </div>
  );
}

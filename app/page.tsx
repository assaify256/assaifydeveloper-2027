import { Google_Sans_Flex } from "next/font/google";
import Image from "next/image";
import { motion } from "motion/react";

import Photo from "@/public/Photo.webp";
import Typed from "./typed";
import MotionGreeting from "./motion-greeting";

const googleFont = Google_Sans_Flex({
  variable: "--google-sans-flex",
  subsets: ["latin"],
  weight: ["400"],
});

export default function Home() {
  return (
    <main className="flex flex-col">
      <header className="flex bg-[#264653] h-16 items-center justify-between p-8">
        <h1
          className={`${googleFont.className} text-white text-2xl font-semibold flex-1`}
        >
          Assaify Developer
        </h1>
        <nav
          className={`flex flex-1 px-48 text-white font-semibold ${googleFont.className}`}
        >
          <ul className="flex justify-between flex-1">
            <li>Home</li>
            <li>About</li>
            <li>Resume</li>
            <li>Portfolio</li>
            <li>Service</li>
            <li>Blog</li>
          </ul>
        </nav>
      </header>
      <main className="bg-[#264653] h-148 text-white flex">
        <div className="flex-1 p-36">
          <p className="text-6xl my-4 text-[#e9c46a] text-shadow-md text-shadow-black">
            Assalamu Alaikum, Hi!
          </p>
          <p className="text-4xl">
            <Typed />
          </p>
        </div>
        <div className="border-2  rounded-[50%] h-108 w-108 overflow-hidden bg-[#e9c46a] m-24">
          <Image alt="Ziyan's Photo" src={Photo} />
        </div>
      </main>
    </main>
  );
}

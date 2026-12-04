import Image from "next/image";

import Photo from "@/public/Photo.png";
import Photo2 from "@/public/Photo-2.jpg";
import Typed from "./typed";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";
import { AtSign, Mail, MapPin, Menu } from "lucide-react";

export default function Home() {
  return (
    <main className="flex flex-col max-w-screen">
      <header className="flex flex-wrap max-w-screen bg-[#264653] items-center">
        <DropdownMenu>
          <DropdownMenuTrigger
            render={
              <Button
                className="md:hidden ml-8 flex aria-expanded:bg-transparent hover:bg-transparent"
                variant="ghost"
                size="icon"
              >
                <Menu className="text-white size-8" strokeWidth={2} />
              </Button>
            }
          >
            Open
          </DropdownMenuTrigger>
          <DropdownMenuContent className="w-[70vw]">
            <DropdownMenuGroup>
              <DropdownMenuItem>Home</DropdownMenuItem>
              <DropdownMenuItem>About</DropdownMenuItem>
              <DropdownMenuItem>Resume</DropdownMenuItem>
              <DropdownMenuItem>Portfolio</DropdownMenuItem>
              <DropdownMenuItem>Service</DropdownMenuItem>
              <DropdownMenuItem>Blog</DropdownMenuItem>
            </DropdownMenuGroup>
          </DropdownMenuContent>
        </DropdownMenu>
        <h1
          className={` text-white text-2xl m-8
           font-semibold max-w-screen wrap-break-word`}
        >
          Assaify Developer
        </h1>
        <nav
          className={`hidden md:flex flex-1 justify-center text-white font-semibold`}
        >
          <ul className="flex justify-between w-1/3 flex-wrap">
            <li className="hover:text-[#e9c46a] transition duration-300">
              <a href="#">Home</a>
            </li>
            <li className="hover:text-[#e9c46a] transition duration-300">
              <a href="#about-me">About</a>
            </li>
            <li className="hover:text-[#e9c46a] transition duration-300">
              <a href="#">Resume</a>
            </li>
            <li className="hover:text-[#e9c46a] transition duration-300">
              <a href="#">Portfolio</a>
            </li>
            <li className="hover:text-[#e9c46a] transition duration-300">
              <a href="#">Service</a>
            </li>
            <li className="hover:text-[#e9c46a] transition duration-300">
              <a href="#">Blog</a>
            </li>
          </ul>
        </nav>
      </header>
      <div className="flex flex-col-reverse items-center justify-around min-h-148 md:flex-row bg-[#264653] text-white">
        <div className="flex flex-col w-3/4 md:w-1/2 my-8 md:m-8 justify-center max-w-screen">
          <p className="text-4xl md:text-6xl mb-6 text-[#e9c46a] text-shadow-md text-shadow-black wrap-break-word">
            Assalamu Alaikum, Hi!
          </p>
          <p className="text-2xl md:text-4xl h-36">
            <Typed />
          </p>
        </div>
        <div className="flex flex-col overflow-hidden rounded-[10%] aspect-square  w-3/4 md:w-2/5 md:max-w-96 bg-[#e9c46a]">
          <Image
            alt="Ziyan's Photo"
            src={Photo}
            loading="eager"
            className="object-cover w-full"
          />
        </div>
      </div>
      <div id="about-me" className="flex bg-sky-50 h-148">
        <Image
          alt="Second Image"
          src={Photo2}
          className="w-auto h-148 opacity-50"
        />
        <div className="p-20">
          <h2 className="text-4xl mb-4">About Me</h2>
          <p className="text-justify indent-16 mb-4">
            Ziyan is a late-diagnosed person with Autism and ADHD. Had
            relatively strong math and physics in High School, he had ever
            pursued Engineering Physics Undergraduate Program at Institut
            Teknologi Sepuluh Nopember Surabaya. He had difficulty in studying
            in formal settings, that lead into his AuDHD diagnosis. He tried to
            help himself by creating an app for managing his productivity, that
            made he had interest in web development field for helping people
            with the similar condition in the future.
          </p>
          <p className="text-justify indent-16 mb-4">
            He is currently undergoing an online undergraduate program, a
            bachelor of Science in Information Technology at International Open
            University. Besides coding, as a neurodivergent person, he likes to
            learn and explore new things related to his special interests. He
            also likes to play single player video games. He is currently
            learning some of the foreign languages, like Arabic and German,
            hoping for getting new opportunities abroad.
          </p>
          <p className="flex items-center mb-4">
            <MapPin size={36} strokeWidth={1} className="text-red-700 mr-4" />
            Malang City, East Java, Indonesia
          </p>
          <p className="flex items-center">
            <Mail size={36} strokeWidth={1} className="text-blue-800 mr-4" />
            assaify.ziyan@assaifydeveloper.com
          </p>
        </div>
      </div>
      <div className="h-148"></div>
    </main>
  );
}

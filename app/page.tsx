import Image from "next/image";

import Photo from "@/public/Photo.png";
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
import { Menu } from "lucide-react";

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
              <a href="#">About</a>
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
        {/* <div className="flex flex-col items-center md:basis-2/5 justify-center">
          <div className="flex aspect-square w-3/5 md:m-8 rounded-[10%] bg-[#e9c46a] overflow-hidden">
            <Image
              alt="Ziyan's Photo"
              src={Photo}
              loading="eager"
              className="object-cover w-full"
            />
          </div>
        </div> */}
        <div className="flex flex-col overflow-hidden rounded-[10%] aspect-square  w-3/4 md:w-2/5 md:max-w-96 bg-[#e9c46a]">
          <Image
            alt="Ziyan's Photo"
            src={Photo}
            loading="eager"
            className="object-cover w-full"
          />
        </div>
      </div>
      <div className="bg-teal-50 h-148"></div>
    </main>
  );
}

import Image from "next/image";

import Photo from "@/public/Photo.png";
import Photo2 from "@/public/Photo-2.jpg";
import EduDoodle from "@/public/Pastel School Science Doodle Pattern.png";
import JobDoodle from "@/public/Pastel Career Doodle Wallpaper.png";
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
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card } from "@/components/ui/card";

export default function Home() {
  return (
    <main className="flex flex-col w-screen">
      <header className="flex max-w-screen bg-[#264653] items-center">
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
              <a href="#resume">Resume</a>
            </li>
            <li className="hover:text-[#e9c46a] transition duration-300">
              <a href="#portfolio">Portfolio</a>
            </li>
            <li className="hover:text-[#e9c46a] transition duration-300">
              <a href="#service">Service</a>
            </li>
            <li className="hover:text-[#e9c46a] transition duration-300">
              <a href="#blog">Blog</a>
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
            loading="lazy"
            className="object-cover w-full"
          />
        </div>
      </div>
      <div
        id="about-me"
        className="flex flex-col md:flex-row bg-sky-50 max-w-full "
      >
        <Image
          alt="Second Image"
          src={Photo2}
          className="md:w-1/2 aspect-auto object-cover opacity-50"
          loading="lazy"
        />
        <div className="flex flex-col md:pb-0">
          <h2 className="mx-20 my-10 text-4xl mb-4">About Me</h2>
          <p className="mx-10 md:mx-20 text-justify indent-16 mb-4">
            Ziyan is a late-diagnosed person with Autism and ADHD. He Had
            relatively strong math and physics in High School. After passed the
            National State University Test (SBMPTN), he enrolled in Engineering
            Physics Undergraduate Program at Institut Teknologi Sepuluh Nopember
            Surabaya. He had difficulty in studying in formal settings, that
            lead into his AuDHD diagnosis. He tried to help himself by creating
            an app for managing his productivity, that made he had interest in
            web development field for helping people with the similar condition
            in the future.
          </p>
          <p className="mx-10 md:mx-20 text-justify indent-16 mb-4">
            He is currently undergoing an online undergraduate program, a
            bachelor of Science in Information Technology at International Open
            University. Besides coding, as a neurodivergent person, he likes to
            learn and explore new things related to his special interests. He
            also likes to play single player video games. He is currently
            learning some of the foreign languages, like Arabic and German,
            hoping for getting new opportunities abroad.
          </p>
          <p className="flex flex-wrap mx-10 items-center mb-4 wrap-anywhere">
            <MapPin strokeWidth={1} className="text-red-700 m-4 size-8" />
            Malang City, East Java, Indonesia
          </p>
          <p className="flex flex-wrap mx-10 mb-10 items-center justify-self-center  text-ellipsis wrap-anywhere">
            <Mail strokeWidth={1} className="text-blue-800 m-4 size-8" />
            assaify.ziyan@assaifydeveloper.com
          </p>
        </div>
      </div>
      <div id="resume" className="flex flex-col bg-[#d8e2dc]">
        <h2 className="self-center text-4xl my-10">Resume</h2>
        <div className="flex flex-col md:flex-row py-10 min-h-148">
          <div className="flex flex-col flex-1 items-center">
            <EducationBlock
              schoolName="SMA Future Gate"
              degree="Senior High School - Natural Science (IPA)"
              year="2016 - 2019"
            />
            <EducationBlock
              schoolName="Institut Teknologi Sepuluh Nopember (Discontinued)"
              degree="S.T - Sarjana Teknik (Bachelor of Engineering in Engineering Physics)"
              year="2019 - 2023"
            />
            <EducationBlock
              schoolName="International Open University (Old Stream)"
              degree="B.Sc - Bachelor of Science in Information Technology (Old Curricula)"
              year="2023 - 2025"
            />
            <EducationBlock
              schoolName="International Open University (In Progress)"
              degree="B.Sc - Bachelor of Science in Information Technology (Revised Curricula)"
              year="2025 - now"
            />
          </div>
          <div className="flex flex-col flex-1 items-center">
            <ExperienceBlock
              positionName="Front End Developer"
              year="July 2025"
              degree="Intern"
            />
          </div>
        </div>
      </div>
      <div
        id="portfolio"
        className="flex flex-col min-h-148 items-center bg-sky-50"
      >
        <h2 className="my-8 text-4xl">My Portfolio</h2>
        <Tabs defaultValue="account" className="w-100">
          <TabsList>
            <TabsTrigger value="account">All</TabsTrigger>
            <TabsTrigger value="password">Front End App</TabsTrigger>
            <TabsTrigger value="password">Full Stack App</TabsTrigger>
          </TabsList>
          <TabsContent value="account">
            Make changes to your account here.
          </TabsContent>
          <TabsContent value="password">Change your password here.</TabsContent>
        </Tabs>
      </div>
      <div className="h-48 bg-[#264653] flex flex-col justify-center items-center">
        <p className="text-white text-xl">
          I am currently <span>available</span> for freelance, kindly refer to
          my google calendar booking page{" "}
          <a
            className="text-[#e9c46a]"
            href="https://calendar.app.google/xMYDiSotRepMzbA39"
            target="_blank"
          >
            here
          </a>
        </p>
      </div>
      <div id="service" className=" bg-mist-200 flex flex-col">
        <h2 className="text-4xl self-center my-6">Services</h2>
        <div className="grid w-4/5 self-center grid-cols-3 gap-4 mb-8">
          <ServiceBlock />
          <ServiceBlock />
          <ServiceBlock />
        </div>
      </div>
      <div id="blog" className="flex flex-col h-148">
        <h2 className="text-4xl self-center my-6">Blog</h2>
      </div>
    </main>
  );
}

function EducationBlock({
  schoolName = "School",
  degree = "Diploma",
  description = "Description",
  year = "2026",
}: {
  schoolName: string;
  degree: string;
  description: string;
  year: string;
}) {
  const animation = "animate-in  slide-in-from-left-10 duration-500 ease-in";
  const layout =
    "w-3/4 flex flex-col my-4 border-2 border-black rounded-lg h-72 shadow-2xl overflow-clip";
  return (
    <div className={`relative ${animation} ${layout} `}>
      <Image
        loading="eager"
        alt="background"
        src={EduDoodle}
        className=" z-0 opacity-40 h-full object-cover"
      />
      <div className="absolute m-8">
        <h2 className="text-xl mb-1 font-semibold">{schoolName}</h2>
        <p className="text-md font-medium mb-4 text-[#264653]">
          {degree} | {year}
        </p>
        <p className="">{description}</p>
      </div>
    </div>
  );
}
function ExperienceBlock({
  positionName = "School",
  degree = "Diploma",
  description = "Description",
  year = "2026",
}: {
  positionName: string;
  degree: string;
  description: string;
  year: string;
}) {
  const animation = "animate-in  slide-in-from-right-10 duration-500 ease-in";
  const layout =
    "w-3/4 h-72 flex flex-col my-4 border-2 border-black rounded-lg overflow-hidden shadow-2xl";
  return (
    <div className={`relative ${layout} ${animation}`}>
      <Image
        src={JobDoodle}
        alt="background"
        className=" z-0 opacity-60 h-full object-cover"
        loading="eager"
      />
      <div className="absolute m-8">
        <h2 className="text-xl mb-1 font-semibold">{positionName}</h2>
        <p className="text-md font-medium mb-4 text-[#264653]">
          {degree} | {year}
        </p>
        <p className="">{description}</p>
      </div>
    </div>
  );
}

function ServiceBlock() {
  return <div className="border-2 border-black h-48">A</div>;
}

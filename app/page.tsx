import { Google_Sans_Flex } from "next/font/google";
import Image from "next/image";

const googleFont = Google_Sans_Flex(
  {
    variable: "--google-sans-flex",
    subsets: ["latin"],
    weight: ["400"]
  }
)


export default function Home() {
  return (
    <main className="flex flex-col">
      <header className="flex bg-[#264653] h-16 items-center justify-between p-8">
        <h1 className={`${googleFont.className} text-white text-2xl font-semibold flex-1`}>Assaify Developer</h1>
        <nav className="flex flex-1 px-48 text-white font-semibold">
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
    </main>
  );
}

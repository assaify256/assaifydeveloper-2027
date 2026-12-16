"use client";

import { TypeAnimation } from "react-type-animation";

export default function Typed() {
  return (
    <TypeAnimation
      sequence={[
        1000,
        "I am Ziyan Nafis Assaify",
        1000,
        "I am a front-end developer",
        1000,
        "and a neurodivergent person",
      ]}
      repeat={Infinity}
      
    ></TypeAnimation>
  );
}

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { MusicPlayer } from "./music";
import { Footer } from "./footer";
import { TimeBox } from "./TimeBox";
import { first, second } from "@/data/data";

export function Event({ openEnvelope }: any) {
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    if (openEnvelope) {
      setIsPlaying(true);
    } else {
      setIsPlaying(false);
    }
  }, [openEnvelope]);
  
  return (
    <div
      className={`${openEnvelope ? "block" : "hidden"}`}
    >
      <div>
        <button
          onClick={() => setIsPlaying(!isPlaying)}
          className={` ${openEnvelope ? "block" : "hidden"} fixed z-100 text-2xl  rounded-2xl bg-[#08080873] right-7 top-7 w-15  h-15 flex justify-center items-center `}
        >
          <Image
            src="/formusic.png"
            alt="music"
            width={20}
            height={20}
            className="w-full p-3"
          />
        </button>

        <MusicPlayer isPlaying={isPlaying} />
      </div>

      <div>
        <div
          style={{ backgroundImage: 'url("/first.png")' }}
          className={` overflow-hidden rounded-xs h-screen bg-cover bg-center content-center  bg-[#ffffff] text-center text-base`}
        >
          <div className=" text-center flex flex-col gap-3  py-10 px-5">
            <h3 className="FontArmDecorativeU  relative text-3xl text-vrayi">
              {first.txt1}
              <p className="FontArmDecorativeU absolute z-1 text-4xl top-3 left-1/2 -translate-x-1/2 text-hetevi">
                {first.txt1}
              </p>
            </h3>
            <h3 className="FontArmDecorativeU relative text-2xl text-vrayi">
              {first.txt2}
              <br />
              <span className="FontArmDecorativeU tracking-[10%] font-bold text-[#C09049]">
                Արմինեի
              </span>
              <p className="FontArmDecorativeU text-nowrap absolute z-1 text-4xl top-3 left-1/2 -translate-x-1/2 text-hetevi">
                {first.txt2}
              </p>
            </h3>
            <h3 className="FontArmDecorativeU bold text-[#C09049] relative my-4 text-8xl">
              {first.age}
              <Image
                className="FontArmDecorativeU absolute z-1  -top-4 left-1/2 -translate-x-1/2 w-38"
                width={100}
                height={100}
                src="/icon.png"
                alt="age"
              />
            </h3>
            <h3 className="FontArmDecorativeU relative text-xl text-vrayi">
              {first.txt3}
              <p className="FontArmDecorativeU absolute z-1 text-4xl top-0 left-1/2 -translate-x-1/2 text-hetevi">
                {first.txt3}
              </p>
            </h3>
          </div>
          <TimeBox />
          <div className="mt-20 flex flex-col gap-3 text-vrayi px-4">
            <h2 className="FontArmDecorativeU w-max mx-auto text-4xl tracking-[13%]">
              {first.amis}
            </h2>
            <p className="FontArmDecorativeU w-max mx-auto text-4xl">
              {first.or} | {first.jam}
            </p>
          </div>
        </div>

        <div className=" py-10 px-5">
          <h2 className="FontArmDecorativeU text-2xl text-vrayi text-center">
            {second.title}
          </h2>
          <p className="FontArmDecorativeU text-xl tracking-[10%] my-3 mx-auto text-vrayi text-center ">
            {second.subtitle}
          </p>
          <Image
            src={second.src}
            width={500}
            height={500}
            alt="rest"
            className="mx-auto"
          />
          <Link
            href={second.loc}
            className="text-2xl text-vrayi flex justify-center items-center gap-2 mt-2"
          >
            <p className="text-xl tracking-[10%] my-2 underline">
              {second.txt}
            </p>
            <Image
              src={second.icon}
              width={40}
              height={40}
              alt="loc"
              className="w-7 h-7 inline-block "
            />
          </Link>
        </div>
        <Footer />
      </div>
    </div>
  );
}

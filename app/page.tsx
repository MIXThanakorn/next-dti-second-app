import React from "react";
import Image from "next/image";
import img1 from "./images/faust.png";
import img2 from "./images/GG.png";

export default function HomePage() {
  return (
    <div className="p-10">
      <h1 className="text-4xl font-bold text-center text-red-500">
        Welcome to the DTI-SAU Coffee Shop
      </h1>
      <h3 className="text-2xl font-bold text-center">
        Please sign in to place an order
      </h3>
      <hr className="my-5" />
      <p className="text-m font-bold text-center">
        Lorem ipsum dolor sit amet consectetur adipisicing elit. Optio, natus!
        Expedita ratione blanditiis sapiente ut eaque architecto modi officiis
        quasi?
      </p>
      <hr />
      <br />
      <div className="flex justify-center mt-5">
        <Image
          className="mx-auto"
          src="/evilchaninthon.png"
          alt="Coffee Shop"
          width={400}
          height={400}
        />
      </div>
      <br />
      <hr />
      <div className="flex justify-center mt-5 mb-3 gap-5">
        <Image
          className="mx-auto"
          src={img1}
          alt="faust"
          width={200}
          height={200}
        />
        <Image
          className="mx-auto"
          src={img2}
          alt="Git"
          width={200}
          height={200}
        />
      </div>
      <hr />
    </div>
  );
}

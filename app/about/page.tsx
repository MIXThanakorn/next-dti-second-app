import { Ubuntu, Federant } from "next/font/google";

const ubuntu = Ubuntu({
  subsets: ["latin"],
  weight: ["400"],
});

const federant = Federant({
  subsets: ["latin"],
  weight: ["400"],
});

export default function AboutPage() {
  return (
    <div className="p-10">
      <h1 className="text-4xl font-bold text-center text-red-500">
        About Coffee Shop
      </h1>
      <h3 className={ubuntu.className}>Hello</h3>
      <h3 className={federant.className}>Hi HI HI</h3>
      <hr className="my-5" />
      <p className="text-m font-bold text-center">
        Lorem ipsum dolor sit amet consectetur adipisicing elit. Optio, natus!
        Expedita ratione blanditiis sapiente ut eaque architecto modi officiis
        quasi?
      </p>
    </div>
  );
}

import { ChevronDown } from "lucide-react";
import DotGrid from "../UI/DottedBackground";

interface IProps {
  ProductsID: string;
}

const Landing = ({ ProductsID }: IProps) => {
  return (
    <div className="container">
      {/* DotGrid Background */}
      <div className="absolute inset-0 -z-10 w-full h-screen">
        <DotGrid
          dotSize={6}
          gap={15}
          baseColor="#FAFAFA"
          activeColor="#5227FF"
          proximity={120}
          shockRadius={250}
          shockStrength={5}
          resistance={750}
          returnDuration={1.0}
        />
      </div>

      {/* Navigation Bar */}
      <nav
        className="
        fixed flex items-center justify-between py-4 px-3 md:px-8 w-full 
        backdrop-blur-sm border border-white/20 hover:shadow-lg 
        transition-all duration-200 rounded-4xl left-1/2 transform -translate-x-1/2 max-w-screen-xl"
      >
        <a
          href="/"
          className="md:text-lg lg:text-xl text-[#5227FF] font-bold cursor-pointer"
        >
          <mark className="bg-indigo-700 text-white px-1 py-0.5 rounded">
            Stack
          </mark>
          <span className="text-indigo-700">OverLord </span>
        </a>
        <ul className="flex space-x-2 md:space-x-4">
          <li>
            <a
              href={ProductsID}
              onClick={(e) => {
                e.preventDefault();
                document.querySelector(ProductsID)?.scrollIntoView({
                  behavior: "smooth",
                });
              }}
              className="text-[14px] md:text-[18px] lg:text-[20px] cursor-pointer text-gray-700 hover:text-gray-900"
            >
              Products
            </a>
          </li>
        </ul>
      </nav>
      {/* Content Section */}
      <div className="container w-full h-screen text-center flex flex-col items-center justify-center">
        <h1 className="flex space-x-1 space-y-1 text-4xl flex-col md:flex-row md:text-6xl font-bold">
          <mark className="bg-indigo-700 text-white px-2 py-0.5 rounded">
            Stack
          </mark>
          <span className="text-indigo-700">OverLord </span>

          <span>Store</span>
        </h1>

        <p className="mt-4 text-gray-500 max-w-xl text-sm leading-relaxed">
          The easiest way to create, manage, and explore products. Start
          building your collection now!
        </p>
      </div>
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <button
          onClick={() => {
            document.querySelector(ProductsID)?.scrollIntoView({
              behavior: "smooth",
            });
          }}
          className="text-indigo-700 hover:text-indigo-800 transition-colors duration-200"
        >
          <ChevronDown size={40} />
        </button>
      </div>
    </div>
  );
};

export default Landing;

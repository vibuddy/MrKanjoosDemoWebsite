import Image from "next/image";

export default function Home() {
  return (
    <div className="">
      <div className="min-h-screen bg-white flex flex-col items-center justify-center px-6 ">
        {/* Optional illustration */}
        <div className="mt-5 w-48 h-48 md:w-64 md:h-64">
          <img
            src="/bigLogo.png"
            alt="Mr. Kanjoose Illustration"
            className="w-full h-full object-contain"
          />
        </div>
        <div className="max-w-2xl text-center space-y-6">
          <h1 className="text-4xl md:text-5xl font-bold text-yellow-900">
            Meet <span className="text-red-600">Mr. Kanjoose</span>
          </h1>
          <p className="text-lg md:text-xl text-gray-700">
            The smartest shopper in town – loves discounts more than samosas!
            Knows every **offer**, **hack**, and **coupon** that saves a rupee.
          </p>
          <p className="text-md text-gray-600">
            Whether it’s finding the cheapest deal online or avoiding
            unnecessary expenses, Mr. Kanjoose is your go-to guide for being
            smart with money without being boring.
          </p>
          <button className="mt-4 px-6 py-2 bg-red-600 hover:bg-red-700 text-white rounded-full shadow-md transition-all">
            Follow His Journey
          </button>
        </div>
      </div>
    </div>
  );
}

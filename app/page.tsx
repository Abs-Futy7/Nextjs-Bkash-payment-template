"use client";
import Image from "next/image";
import axios from "axios";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function Home() {
  const router = useRouter();
  
  // State management for payment form data
  const [paynetData, setPaynetData] = useState({
    email: "",
    name: "",
    phone: "",
  });

  // Handle payment submission and redirect
  const handlePayment = async () => {
    try {
      const { data } = await axios.post("/api/make-payment", paynetData);
      if (data.url) {
        router.push(data.url);
      }
    } catch (error) {
      console.log(error);
      alert("Something went wrong");
    }
  };

  return (
    // Main container - full screen with gradient background
    <div className="w-screen min-h-screen flex p-4 md:p-10 bg-gradient-to-br from-gray-50 to-blue-50">
      
      {/* Content wrapper - centered card layout */}
      <div className="w-full mx-auto flex flex-col lg:flex-row gap-8 p-16 md:p-20">
        
        {/* Left section - Product details */}
        <div className="w-full lg:w-2/3 flex flex-col justify-center gap-6">
          
          {/* Product image placeholder */}
          <div className="w-full aspect-auto bg-gradient-to-br from-gray-100 to-gray-200 rounded-xl flex items-center justify-center shadow-inner">
            
              <Image
                src="/image.png"
                alt="Product Image"
                width={400}
                height={225}
                className="mx-auto w-full h-auto object-contain"
              />
            
          </div>

          {/* Product information */}
          <div className="flex flex-col gap-4">
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <h1 className="text-2xl md:text-3xl font-bold text-gray-900 leading-tight">
                  Late 2019 Apple MacBook Pro with 2.6GHz Intel Core i7 (16-Inch, 16GB RAM, 512GB Storage) - Silver (Renewed)
                </h1>
                {/* Rating placeholder */}
                <div className="flex items-center gap-2 mt-3">
                  <div className="flex text-yellow-400">
                    {"★★★★★".split("").map((star, i) => (
                      <span key={i}>{star}</span>
                    ))}
                  </div>
                  <span className="text-sm text-gray-600">(4.5/5 - 128 reviews)</span>
                </div>
              </div>
              {/* Price tag */}
              <div className="ml-4 text-right">
                <p className="text-3xl font-bold text-blue-600">$1,299</p>
                <p className="text-sm text-gray-500 line-through">$1,599</p>
              </div>
            </div>

            {/* Product description */}
            <div className="bg-blue-50 border-l-4 border-blue-500 p-4 rounded-r-lg">
              <p className="text-sm text-gray-700 leading-relaxed">
                This pre-owned or refurbished product has been professionally inspected and tested to work and look like new. How a product becomes part of Amazon Renewed, your destination for pre-owned, refurbished products: A customer buys a new product and returns it or trades it in for a newer or different model. That product is inspected and tested to work and look like new by Amazon-qualified suppliers. Then, the product is sold as an Amazon Renewed product on Amazon. If not satisfied with the purchase, renewed products are eligible for replacement or refund under the Amazon Renewed Guarantee.
              </p>
            </div>

            {/* Product highlights */}
            <div className="grid grid-cols-2 gap-3 mt-2">
              <div className="flex items-center gap-2 text-sm text-gray-700">
                <span className="text-green-500">✓</span>
                <span>Free Shipping</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-gray-700">
                <span className="text-green-500">✓</span>
                <span>30-Day Returns</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-gray-700">
                <span className="text-green-500">✓</span>
                <span>1-Year Warranty</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-gray-700">
                <span className="text-green-500">✓</span>
                <span>Secure Payment</span>
              </div>
            </div>
          </div>
        </div>

        {/* Right section - Payment form */}
        <div className="w-full lg:w-1/3 flex flex-col justify-start h-[700px]">
          <div className="rounded-xl p-6 border-2 border-gray-400 h-[500px] shadow-sm bg-white/20 flex flex-col justify-center">
            
            {/* Form header */}
            <div className="text-center mb-6">
              <h2 className="text-xl font-bold text-gray-900">Complete Your Purchase</h2>
              <p className="text-sm text-gray-600 mt-1">Enter your details to proceed</p>
            </div>

            {/* Payment form inputs */}
            <div className="flex flex-col gap-5">
              
              {/* Name input field */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Full Name
                </label>
                <input
                  onChange={(d) => setPaynetData({ ...paynetData, name: d.target.value })}
                  type="text"
                  className="text-gray-800 w-full h-12 rounded-lg border-2 border-gray-300 px-4 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all outline-none"
                  placeholder="John Doe"
                />
              </div>

              {/* Email input field */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Email Address
                </label>
                <input
                  onChange={(d) => setPaynetData({ ...paynetData, email: d.target.value })}
                  type="email"
                  className="text-gray-800 w-full h-12 rounded-lg border-2 border-gray-300 px-4 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all outline-none"
                  placeholder="john.doe@example.com"
                />
              </div>

              {/* Phone input field */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Phone Number
                </label>
                <input
                  onChange={(d) => setPaynetData({ ...paynetData, phone: d.target.value })}
                  type="tel"
                  className="text-gray-800 w-full h-12 rounded-lg border-2 border-gray-300 px-4 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all outline-none"
                  placeholder="+880 1XXX-XXXXXX"
                />
              </div>

              {/* Submit button */}
              <button
                onClick={() => handlePayment()}
                className="w-full h-12 rounded-sm bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-medium text-lg shadow-lg hover:from-blue-700 hover:to-indigo-700 transform hover:scale-[1.02] transition-all duration-200 mt-10"
              >
                Proceed To Checkout
              </button>

              
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

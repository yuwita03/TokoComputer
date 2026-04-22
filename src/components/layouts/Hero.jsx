import React from "react";

export default function Hero () {
  return (
    <section className="w-full py-30">
      <div className="max-w-6xl mx-auto px-4 py-10 flex flex-col md:flex-row items-center gap-10">
        
        {/* Left - Text */}
        <div className="flex-1">
          <h1 className="text-4xl font-bold mb-4">
            Welcome to MyStore
          </h1>
          <p className="text-gray-600 mb-6">
            Temukan berbagai produk terbaik dengan kualitas tinggi dan harga terjangkau.
            Kami menyediakan pilihan lengkap untuk kebutuhan harian kamu.
          </p>
          <button className="px-6 py-2 bg-black text-white rounded-md">
            Shop Now
          </button>
        </div>

        {/* Right - Image */}
        <div className="flex-1">
          <img
            src="https://via.placeholder.com/500"
            alt="Hero"
            className="w-full rounded-lg"
          />
        </div>

      </div>
    </section>
  );
};

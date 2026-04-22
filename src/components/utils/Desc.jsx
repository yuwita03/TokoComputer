import React from "react";
export default function Desc() {
  return (
    <section className="w-full py-16">
      <div className="max-w-6xl mx-auto px-4 text-center">
        
        {/* Heading */}
        <h2 className="text-3xl font-bold mb-4">
          Kenapa Pilih MyStore?
        </h2>
        <p className="text-gray-600 max-w-2xl mx-auto mb-12">
          Kami berkomitmen memberikan pengalaman belanja terbaik dengan produk berkualitas,
          harga kompetitif, dan layanan yang cepat serta terpercaya.
        </p>

        {/* Features */}
        <div className="grid md:grid-cols-3 gap-8">
          
          <div className="p-6 border rounded-lg">
            <h3 className="font-semibold text-lg mb-2">
              Produk Berkualitas
            </h3>
            <p className="text-gray-600 text-sm">
              Semua produk telah melalui seleksi ketat untuk memastikan kualitas terbaik.
            </p>
          </div>

          <div className="p-6 border rounded-lg">
            <h3 className="font-semibold text-lg mb-2">
              Harga Terjangkau
            </h3>
            <p className="text-gray-600 text-sm">
              Dapatkan produk terbaik dengan harga yang sesuai di kantong.
            </p>
          </div>

          <div className="p-6 border rounded-lg">
            <h3 className="font-semibold text-lg mb-2">
              Pengiriman Cepat
            </h3>
            <p className="text-gray-600 text-sm">
              Proses pengiriman cepat dan aman ke seluruh wilayah.
            </p>
          </div>

        </div>

      </div>
    </section>
  );
};

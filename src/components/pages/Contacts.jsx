import Contact from "../features/contacts/Contact";

export default function Contacts() {
  return (
    <div className="max-w-6xl mx-auto px-4 py-12 grid md:grid-cols-2 gap-10">
      
      {/* LEFT SIDE */}
      <div className="flex flex-col justify-center gap-6">
        <h1 className="text-3xl font-bold">Get in Touch</h1>
        <p className="text-gray-600">
          Punya pertanyaan, saran, atau cuma mau ngobrol? 
          Feel free buat hubungi kami lewat form atau social media di bawah.
        </p>

        {/* Social */}
        <div className="flex flex-col gap-3">
          <a href="#" className="hover:text-gray-500">📸 Instagram</a>
          <a href="#" className="hover:text-gray-500">🐦 Twitter</a>
          <a href="#" className="hover:text-gray-500">💼 LinkedIn</a>
          <a href="#" className="hover:text-gray-500">📧 Email</a>
        </div>
      </div>

      {/* RIGHT SIDE (FORM) */}
      <div className="bg-white shadow-md rounded-xl p-6">
        <Contact />
      </div>

    </div>
  );
}
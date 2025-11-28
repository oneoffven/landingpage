"use client";
import { useState, useEffect } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import { Navigation, Pagination } from "swiper/modules";



export default function Home() {
  const heroImages = ["/hero.jpg", "/hero1.jpg", "/hero2.jpg", "/hero3.jpg", "/hero4.jpg", "/hero5.jpg"];
  const [currentIndex, setCurrentIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);


  const beautyTips = [
    {
      title: "Mugwort Acne Serum",
      description: "Rahasia kulit bebas jerawat dengan Mugwort Serum.",
      image: "/tip1.png",
    },
    {
      title: "Serum 20ml",
      description: "Mencerahkan kulit, membuat kulit sehat dan glowing",
      image: "/tip2.png",
    },
    {
      title: "Peach Glowing",
      description: "Memberikan perlindungan nyata untuk kulit wajah",
      image: "/tip3.png",
    },
  ];

  
  const products = [
    { name: "01 Dreamy", price: 27500, image: "/product1.png" },
    { name: "04 Sunset", price: 275000, image: "/product2.png" },
    { name: "10 Shell", price: 27500, image: "/product3.png" },
    { name: "11 Bumble", price: 27500, image: "/product4.png" },
    { name: "12 Scarlett", price: 27500, image: "/product5.png" },
    { name: "13 Latte", price: 27500, image: "/product6.png" },
    { name: "14 Cappucino", price: 27500, image: "/product7.png" },
    { name: "15 Espresso", price: 275000, image: "/product8.png" },
    { name: "18 Luxe", price: 27500, image: "/product9.png" },
    { name: "19 Spiced", price: 27500, image: "/product10.png" },
    { name: "20 Blossom", price: 27500, image: "/product11.png" },
    { name: "21 Passion", price: 27500, image: "/product12.png" },
    { name: "22 Crushed", price: 27500, image: "/product13.png" },
    { name: "23 Rose", price: 275000, image: "/product14.png" },
    { name: "24 Berry", price: 27500, image: "/product15.png" },
    { name: "25 Ruby", price: 27500, image: "/product16.png" },
    { name: "26 Extra", price: 27500, image: "/product17.png" },
    { name: "27 Strike", price: 27500, image: "/product18.png" },

    { name: "1 black", price: 36000, image: "/product19.png" },

    { name: "01 Crepe", price: 26000, image: "/product20.png" },
    { name: "02 Sienna", price: 26000, image: "/product21.png" },
    { name: "03 Spring", price: 26000, image: "/product22.png" },
    { name: "04 Burgundy", price: 26000, image: "/product23.png" },
    { name: "05 Caramel", price: 26000, image: "/product14.png" },

    { name: "21W Light", price: 28500, image: "/product24.png" },
    { name: "32N Natural", price: 28500, image: "/product25.png" },
    { name: "41W Sand", price: 28500, image: "/product26.png" },
    { name: "13C lvory", price: 23500, image: "/product27.png" },
    { name: "21W Light", price: 23499, image: "/product28.png" },
    { name: "31W Beige", price: 23500, image: "/product29.png" },
    { name: "32N Natural", price: 23500, image: "/product30.png" },
    { name: "41W Sand", price: 23498, image: "/product31.png" },
    { name: "52N Caramel", price: 23500, image: "/product32.png" },

    { name: "13C lvory", price: 67500, image: "/product33.png" },
    { name: "21W Light", price: 67500, image: "/product34.png" },
    { name: "31W Beige", price: 67500, image: "/product35.png" },
    { name: "32N Natural", price: 67500, image: "/product36.png" },
    { name: "41W Sand", price: 67500, image: "/product37.png" },
    { name: "50 Creme", price: 67500, image: "/product38.png" },
  ];

  useEffect(() => {
    if (paused) return;
    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % heroImages.length);
    }, 4000);
    return () => clearInterval(interval);
  }, [paused, heroImages.length]);

  return (
    <main className="bg-white text-gray-800 scroll-smooth">
      {/* Navbar */}
      <header className="w-full bg-white shadow-md fixed top-0 left-0 z-50">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <a href="#" className="text-xl font-bold tracking-wide">OMG Beauty</a>
          <nav className="hidden md:flex space-x-6">
            <a href="#beauty-tips" className="hover:text-red-500">Beauty Tips</a>
            <a href="#shop" className="hover:text-red-500">Shop</a>
            <a href="#about" className="hover:text-red-500">About Us</a>
            <a href="#contact" className="hover:text-red-500">Contact</a>
          </nav>
          <button
            className="md:hidden text-pink-500 focus:outline-none"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            ☰
          </button>
        </div>
        {menuOpen && (
          <div className="md:hidden bg-white border-t px-4 pb-4 space-y-2">
            <a href="#beauty-tips" className="block hover:text-red-500">Beauty Tips</a>
            <a href="#shop" className="block hover:text-red-500">Shop</a>
            <a href="#about" className="block hover:text-red-500">About Us</a>
            <a href="#contact" className="block hover:text-red-500">Contact</a>
          </div>
        )}
      </header>

      {/* Hero Section */}
      <section
        className="relative h-screen overflow-hidden"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
      >
        {heroImages.map((image, index) => (
          <div
            key={index}
            className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
              index === currentIndex ? "opacity-100" : "opacity-0"
            }`}
            style={{
              backgroundImage: `url(${image})`,
              backgroundSize: "cover",
              backgroundPosition: "center",
            }}
          ></div>
        ))}
      </section>

      {/* Beauty Tips Section */}
      <section id="beauty-tips" className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <a href="#beauty-tips" className="hover:text-[#FF1E6E]">Beauty Tips</a>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {beautyTips.map((tip, index) => (
              <div key={index} className="bg-white rounded-lg shadow hover:shadow-lg overflow-hidden transition-transform hover:scale-105">
                <img src={tip.image} alt={tip.title} className="w-full h-48 object-cover" />
                <div className="p-4">
                  <h3 className="text-xl font-semibold mb-2">{tip.title}</h3>
                  <p className="text-gray-600">{tip.description}</p>
                  <a href="#" className="text-pink-500 mt-2 inline-block">Read More →</a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

    {/* Shop Section */}
<section id="shop" className="py-16">
  <div className="container mx-auto px-4">
    <h2 className="text-3xl font-semibold mb-8 text-center">Shop</h2>

    <Swiper
      modules={[Pagination]}
      spaceBetween={20}
      slidesPerView={4}   
      pagination={{
        clickable: true,
        el: ".custom-pagination", 
      }}
      breakpoints={{
        320: { slidesPerView: 1 },   
        640: { slidesPerView: 2 },   
        1024: { slidesPerView: 4 },  
      }}
    >
      {products.map((item, index) => (
        <SwiperSlide key={index}>
          <div className="bg-white rounded-lg shadow hover:shadow-lg overflow-hidden transition-transform hover:scale-105">
            <img src={item.image} alt={item.name} className="w-full h-48 object-cover" />
            <div className="p-4">
              <h3 className="text-lg font-semibold mb-1">{item.name}</h3>
              <p className="text-gray-600 mb-2">Rp {item.price.toLocaleString()}</p>
              <button className="bg-black text-white px-4 py-2 rounded-md hover:bg-gray-800">
                Beli
              </button>
            </div>
          </div>
        </SwiperSlide>
      ))}
    </Swiper>

    {/* Custom Pagination biar agak jauh dari gambar */}
    <div className="custom-pagination flex justify-center mt-8"></div>
  </div>
</section>


     {/* About Section */}
{/* About Section dengan Video */}
<section
  id="about"
  className="relative py-32 bg-cover bg-center text-white"
  style={{ backgroundImage: "url('/bg-red.jpg')" }}
>
  <div className="absolute inset-0 bg-black/40"></div> {/* overlay */}

  <div className="relative container mx-auto px-4 flex flex-col md:flex-row items-center gap-12">
    {/* Teks Kiri */}
    <div className="md:w-1/2 text-center md:text-left">
      <h2 className="text-4xl font-bold mb-4">#NeverFade</h2>
      <p className="text-lg max-w-xl leading-relaxed mb-8">
        Untuk usahamu mewujudkan mimpi yang tak pernah hilang dengan <br />
        OMG Oh My Glam dan Oh My Glow
      </p>
      <a
        href="#about"
        className="inline-block mb-10 bg-black text-white font-semibold px-8 py-3 rounded-full shadow hover:bg-gray-900 transition"
      >
        About Us
      </a>
    </div>

    {/* Video Kanan */}
    <div className="md:w-1/2 relative shadow-lg">
      <iframe
        className="w-full h-64 md:h-96 rounded-lg"
        src="https://www.youtube.com/embed/mfa4uUiOBVs"
        title="YouTube video player"
        frameBorder="0"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowFullScreen
      ></iframe>
    </div>
  </div>
</section>




      {/* Footer */}
      <footer id="contact" className="bg-white border-t mt-16">
  <div className="container mx-auto px-4 py-10 grid grid-cols-1 md:grid-cols-4 gap-8">
    
    {/* Contact Us */}
    <div>
      <h3 className="text-xl font-semibold mb-4">Contact Us</h3>
      <p>WA: +62 858 6639 9370</p>
      <p>Email: hello@itsomgbeauty.com</p>
    </div>

    {/* Shop */}
    <div>
      <h3 className="text-xl font-semibold mb-4">Shop</h3>
      <div className="flex flex-wrap items-center gap-4">
        <img src="/shopee.jpg" alt="Shopee" className="h-6" />
        <img src="/tokopedia.jpg" alt="Tokopedia" className="h-6" />
        <img src="/lazada.jpg" alt="Lazada" className="h-6" />
        <img src="/blibli.jpg" alt="Blibli" className="h-6" />
        <img src="/whatsapp.jpg" alt="WhatsApp" className="h-6" />
        <img src="/tiktok.jpg" alt="TikTok" className="h-6" />
      </div>
    </div>

    {/* Quick Links */}
    <div>
      <h3 className="text-xl font-semibold mb-4">Quick Links</h3>
      <ul className="space-y-2">
        <li><a href="#" className="text-pink-500">Products</a></li>
        <li><a href="#" className="text-pink-500">About</a></li>
        <li><a href="#" className="text-pink-500">Contact</a></li>
      </ul>
    </div>
    

    {/* Follow Us */}
    <div>
      <h3 className="text-xl font-semibold mb-4">Follow Us</h3>
      <p>
        <a href="#" className="text-pink-500">Instagram</a> |
        <a href="#" className="text-pink-500 ml-2">TikTok</a> |
        <a href="#" className="text-pink-500 ml-2">Facebook</a>
      </p>
    </div>

  </div>

  {/* Copyright */}
  <div className="text-center py-4 text-gray-500">
    © OMG Beauty 2025
  </div>
</footer>
    </main>
  );
}

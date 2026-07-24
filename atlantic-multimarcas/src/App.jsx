import React, { useState, useEffect } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Icon } from '@iconify/react';

// --- Assets & Data ---
const ASSETS = {
  hero: "https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?q=80&w=2400&auto=format&fit=crop",
  inventory: [
    { id: 1, name: "Jeep Compass", price: "R$ 145.900", year: "2021", km: "32.000", gear: "Auto", fuel: "Diesel", img: "https://images.unsplash.com/photo-1494976388531-d1058494cdd8?q=80&w=1200&auto=format&fit=crop" },
    { id: 2, name: "Toyota Corolla", price: "R$ 138.500", year: "2022", km: "18.500", gear: "Auto", fuel: "Flex", img: "https://images.unsplash.com/photo-1549399542-7e3f8b79c341?q=80&w=1200&auto=format&fit=crop" },
    { id: 3, name: "Honda HR-V", price: "R$ 129.900", year: "2021", km: "25.000", gear: "Auto", fuel: "Flex", img: "https://images.unsplash.com/photo-1550355291-bbee04a92027?q=80&w=1200&auto=format&fit=crop" },
    { id: 4, name: "Hyundai Creta", price: "R$ 115.000", year: "2023", km: "12.000", gear: "Auto", fuel: "Flex", img: "https://images.unsplash.com/photo-1511919884226-fd3cad34687c?q=80&w=1200&auto=format&fit=crop" },
    { id: 5, name: "Chevrolet Onix", price: "R$ 89.900", year: "2022", km: "15.000", gear: "Manual", fuel: "Flex", img: "https://images.unsplash.com/photo-1502877338535-766e1452684a?q=80&w=1200&auto=format&fit=crop" },
    { id: 6, name: "VW Nivus", price: "R$ 132.000", year: "2023", km: "8.000", gear: "Auto", fuel: "Flex", img: "https://images.unsplash.com/photo-1489824904134-891ab64532f1?q=80&w=1200&auto=format&fit=crop" },
  ]
};

const SECTION_IDS = {
  HERO: 'inicio',
  ABOUT: 'sobre',
  HIGHLIGHTS: 'destaques',
  CONTACT: 'contato'
};

// --- Components ---

const Navbar = () => {
  const { scrollY } = useScroll();
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    return scrollY.onChange((latest) => {
      setIsScrolled(latest > 20);
    });
  }, [scrollY]);

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className={`fixed top-0 left-0 right-0 z-50 flex justify-center pt-6 px-4 transition-colors duration-300 ${
        isScrolled ? 'bg-black/55' : 'bg-black/30'
      }`}
    >
      <div className="backdrop-blur-xl bg-black/40 border border-white/10 rounded-full px-8 py-4 flex items-center justify-between w-full max-w-[1440px] shadow-2xl">
        <div className="text-white font-bold text-xl tracking-tight flex items-center gap-2">
          <div className="w-8 h-8 bg-[#D4D414] rounded-full flex items-center justify-center">
            <span className="text-black font-black text-lg">A</span>
          </div>
          ATLANTIC
        </div>
        
        <div className="hidden md:flex items-center gap-8">
          {Object.values(SECTION_IDS).map((id) => (
            <a 
              key={id}
              href={`#${id}`}
              className="text-sm font-medium text-gray-300 hover:text-[#D4D414] transition-colors uppercase tracking-wide"
            >
              {id}
            </a>
          ))}
        </div>

        <button className="bg-[#D4D414] hover:bg-[#baba12] text-black px-6 py-2 rounded-full text-sm font-bold transition-all hover:scale-105 active:scale-95">
          Fale Conosco
        </button>
      </div>
    </motion.nav>
  );
};

const Hero = () => {
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 500], [0, 150]);
  const opacity = useTransform(scrollY, [0, 300], [1, 0]);

  return (
    <section id={SECTION_IDS.HERO} className="relative w-full h-[88vh] md:h-[92vh] overflow-hidden bg-[#080805]">
      {/* Background Layer */}
      <motion.div style={{ y, scale: 1.05 }} className="absolute inset-0 w-full h-full">
        <img 
          src={ASSETS.hero} 
          alt="Hero Background" 
          className="w-full h-full object-cover"
        />
      </motion.div>

      {/* Overlays */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/50 to-[#080805]" />
      <div className="absolute inset-0 bg-gradient-to-r from-[#080805]/85 to-transparent" />

      {/* Foreground Content */}
      <div className="relative z-20 container mx-auto max-w-[1440px] h-full flex flex-col justify-center px-6 md:px-12 pt-20">
        <motion.div
          initial={{ y: 28, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="max-w-3xl"
        >
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-light text-white leading-[1.1] mb-8">
            Seminovos de <span className="font-medium text-[#D4D414]">qualidade</span> para você realizar seu sonho sobre rodas.
          </h1>
          
          <div className="grid grid-cols-3 gap-4 md:gap-12 mt-12 border-t border-white/20 pt-8 max-w-2xl">
            {[
              { label: 'Anos de Exp.', value: '+10', sub: 'Experiência' },
              { label: 'Clientes', value: '100%', sub: 'Satisfação' },
              { label: 'Veículos', value: 'SE', sub: 'Selecionados' },
            ].map((stat, idx) => (
              <motion.div 
                key={idx}
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.2 + (idx * 0.1), duration: 0.6 }}
              >
                <div className="text-3xl md:text-4xl font-bold text-[#D4D414]">{stat.value}</div>
                <div className="text-xs md:text-sm text-gray-400 uppercase tracking-wider mt-1">{stat.label}</div>
                {stat.sub && <div className="text-[10px] text-gray-500 mt-0.5">{stat.sub}</div>}
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
      
      {/* Scroll Indicator */}
      <motion.div 
        style={{ opacity }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white/50 flex flex-col items-center gap-2"
      >
        <span className="text-[10px] uppercase tracking-widest">Scroll</span>
        <div className="w-[1px] h-12 bg-gradient-to-b from-[#D4D414] to-transparent" />
      </motion.div>
    </section>
  );
};

const About = () => {
  return (
    <section id={SECTION_IDS.ABOUT} className="py-24 bg-[#080805] relative overflow-hidden">
      <div className="container mx-auto max-w-[1440px] px-6 md:px-12">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          {/* Left Column */}
          <motion.div 
            initial={{ x: -50, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="space-y-8"
          >
            <div className="flex items-center gap-4">
              <div className="w-5 h-1 bg-[#D4D414]" />
              <span className="text-[#D4D414] font-medium tracking-widest uppercase text-sm">Sobre Nós</span>
            </div>
            
            <h2 className="text-4xl md:text-5xl font-light text-white leading-tight">
              Excelência e transparência na compra do seu veículo.
            </h2>
            
            <p className="text-gray-400 leading-relaxed max-w-md">
              Na Atlantic Multimarcas, não vendemos apenas carros; realizamos sonhos com segurança jurídica e garantia de qualidade. Nosso estoque é rigorosamente selecionado.
            </p>

            <motion.a 
              href="https://wa.me/"
              target="_blank"
              rel="noreferrer"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="inline-flex items-center gap-3 group bg-white/5 hover:bg-[#D4D414] border border-white/10 hover:border-[#D4D414] text-white hover:text-black px-8 py-4 rounded-full transition-all duration-300"
            >
              <div className="w-10 h-10 rounded-full bg-white/10 group-hover:bg-black/10 flex items-center justify-center transition-colors">
                <Icon icon="solar:chat-round-linear" className="text-xl" />
              </div>
              <span className="font-medium">Falar no WhatsApp</span>
            </motion.a>
          </motion.div>

          {/* Right Column - Stats Grid */}
          <motion.div 
            initial={{ x: 50, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="grid grid-cols-2 gap-4"
          >
            {[
              { val: '+10', label: 'Anos de Mercado' },
              { val: '100%', label: 'Financiamento Aprovado' },
              { val: '500+', label: 'Veículos em Estoque' },
              { val: 'SE', label: 'Atendimento em Aracaju' },
            ].map((item, idx) => (
              <div key={idx} className="bg-white/5 border border-white/5 p-8 rounded-2xl hover:border-[#D4D414]/30 transition-colors group">
                <div className="text-3xl font-bold text-white group-hover:text-[#D4D414] transition-colors">{item.val}</div>
                <div className="text-sm text-gray-500 mt-2">{item.label}</div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

const Highlights = () => {
  return (
    <section id={SECTION_IDS.HIGHLIGHTS} className="py-24 bg-[#080805] border-t border-white/5">
      <div className="container mx-auto max-w-[1440px] px-6 md:px-12 mb-12 flex justify-between items-end">
        <div>
          <h2 className="text-4xl md:text-5xl font-light text-white mb-2">Destaques</h2>
          <p className="text-gray-400">Veículos selecionados para você</p>
        </div>
        <div className="hidden md:flex gap-2">
          <button className="w-12 h-12 rounded-full border border-white/20 text-white flex items-center justify-center hover:bg-[#D4D414] hover:text-black hover:border-[#D4D414] transition-all">
            <Icon icon="solar:arrow-left-linear" />
          </button>
          <button className="w-12 h-12 rounded-full border border-white/20 text-white flex items-center justify-center hover:bg-[#D4D414] hover:text-black hover:border-[#D4D414] transition-all">
            <Icon icon="solar:arrow-right-linear" />
          </button>
        </div>
      </div>

      {/* Carousel */}
      <div className="overflow-x-auto snap-x snap-mandatory pb-12 px-6 md:px-12 scrollbar-hide flex gap-6">
        {ASSETS.inventory.map((car, idx) => (
          <motion.div
            key={car.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: idx * 0.1 }}
            className="min-w-[25rem] md:min-w-[28rem] snap-start group relative"
          >
            <div className="relative h-[400px] rounded-3xl overflow-hidden cursor-pointer">
              {/* Image */}
              <img 
                src={car.img} 
                alt={car.name}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              
              {/* Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent opacity-80 group-hover:opacity-90 transition-opacity" />

              {/* Arrow Button (Revealed on Hover) */}
              <div className="absolute top-4 right-4 w-10 h-10 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center text-white opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-2 group-hover:translate-y-0 hover:bg-[#D4D414] hover:text-black">
                <Icon icon="solar:arrow-up-right-linear" />
              </div>

              {/* Glass Card Data */}
              <div className="absolute bottom-0 left-0 right-0 p-6 bg-black/35 backdrop-blur-xl border-t border-white/10">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h3 className="text-xl font-bold text-white">{car.name}</h3>
                    <p className="text-[#D4D414] font-medium text-lg">{car.price}</p>
                  </div>
                </div>
                
                <div className="grid grid-cols-2 gap-y-2 gap-x-4 text-xs text-gray-300">
                  <div className="flex items-center gap-2">
                    <Icon icon="solar:calendar-linear" className="text-[#D4D414]" />
                    <span>{car.year}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Icon icon="solar:gas-station-linear" className="text-[#D4D414]" />
                    <span>{car.fuel}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Icon icon="solar:danger-triangle-linear" className="text-[#D4D414]" />
                    <span>{car.km} km</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Icon icon="solar:settings-linear" className="text-[#D4D414]" />
                    <span>{car.gear}</span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

const Contact = () => {
  return (
    <section id={SECTION_IDS.CONTACT} className="py-24 bg-gradient-to-br from-[#111111] to-[#080805] relative overflow-hidden">
      {/* Decorative Circle */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#D4D414]/10 rounded-full blur-[10rem] -translate-y-1/2 translate-x-1/3 pointer-events-none" />

      <div className="container mx-auto max-w-[1440px] px-6 md:px-12 relative z-10">
        <div className="max-w-4xl mx-auto text-center mb-16">
          <h2 className="text-4xl md:text-6xl font-light text-white mb-6">Pronto para dirigir?</h2>
          <p className="text-gray-400 text-lg mb-10">Agende uma visita ou fale conosco agora mesmo.</p>
          
          <div className="flex flex-col md:flex-row gap-4 justify-center">
            {[
              { icon: "solar:phone-linear", label: "Ligar Agora", href: "tel:+557999999999" },
              { icon: "solar:map-point-linear", label: "Ver Localização", href: "#" },
              { icon: "solar:chat-round-linear", label: "WhatsApp", href: "#", primary: true }
            ].map((btn, idx) => (
              <motion.a
                key={idx}
                href={btn.href}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className={`min-w-[16rem] flex items-center justify-center gap-3 px-8 py-4 rounded-full font-medium transition-all ${
                  btn.primary 
                    ? 'bg-[#D4D414] text-black hover:bg-[#baba12]' 
                    : 'bg-white/5 text-white border border-white/10 hover:bg-white/10 hover:border-white/20'
                }`}
              >
                <Icon icon={btn.icon} className={btn.primary ? "stroke-[2px]" : ""} />
                {btn.label}
              </motion.a>
            ))}
          </div>
        </div>

        {/* Footer Simple */}
        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-gray-500">
          <div>&copy; 2024 Atlantic Multimarcas. Todos os direitos reservados.</div>
          <div className="flex gap-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-[#D4D414] transition-colors">Instagram</a>
            <a href="#" className="hover:text-[#D4D414] transition-colors">Facebook</a>
          </div>
        </div>
      </div>
    </section>
  );
};

const WhatsAppFloat = () => (
  <motion.a
    href="https://wa.me/"
    target="_blank"
    rel="noreferrer"
    initial={{ scale: 0 }}
    animate={{ scale: 1 }}
    whileHover={{ scale: 1.1 }}
    whileTap={{ scale: 0.9 }}
    className="fixed bottom-6 right-6 z-50 w-14 h-14 bg-[#25D366] rounded-full flex items-center justify-center text-white shadow-lg shadow-black/40 hover:shadow-[#25D366]/40 transition-shadow"
  >
    <Icon icon="solar:chat-round-linear" className="text-2xl" />
  </motion.a>
);

export default function App() {
  return (
    <div className="bg-[#080805] min-h-screen text-slate-200 selection:bg-[#D4D414] selection:text-black overflow-x-hidden font-figtree">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Figtree:wght@300;400;500&display=swap');
        
        body {
          font-family: 'Figtree', sans-serif;
          -webkit-font-smoothing: antialiased;
          -moz-osx-font-smoothing: grayscale;
          overflow-x: hidden;
        }
        
        .scrollbar-hide::-webkit-scrollbar {
            display: none;
        }
        .scrollbar-hide {
            -ms-overflow-style: none;
            scrollbar-width: none;
        }
        
        :root {
          --svg-stroke-width: 1.5;
        }
        .iconify {
          stroke-width: var(--svg-stroke-width);
        }
      `}</style>
      
      <Navbar />
      <main>
        <Hero />
        <About />
        <Highlights />
        <Contact />
      </main>
      <WhatsAppFloat />
    </div>
  );
}

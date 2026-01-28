"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MapPin, Clock, Gift, Music, Heart } from "lucide-react";
import confetti from "canvas-confetti";

// --- CONFIGURACIÓN ---
const WEDDING_DATE = new Date("2026-05-23T16:00:00"); 
const GOOGLE_MAPS_URL = "https://www.google.com/maps/search/?api=1&query=Calle+Hortencia+40+Santa+Lucia";
const MUSIC_URL = "/musica.mp3";

// --- COMPONENTE PRINCIPAL ---
export default function WeddingInvitation() {
  const [isOpen, setIsOpen] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });
  
  // 1. CORRECCIÓN DE TYPESCRIPT AQUÍ:
  // Definimos explícitamente que la referencia es un elemento de Audio HTML o null
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    const timer = setInterval(() => {
      const now = new Date();
      const difference = WEDDING_DATE.getTime() - now.getTime();

      if (difference > 0) {
        setTimeLeft({
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
          minutes: Math.floor((difference / 1000 / 60) % 60),
          seconds: Math.floor((difference / 1000) % 60),
        });
      } else {
        clearInterval(timer);
      }
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const handleOpenInvitation = () => {
    setIsOpen(true);
    setIsPlaying(true);
    if (audioRef.current) {
      audioRef.current.volume = 0.4;
      audioRef.current.play().catch((e) => console.log("Audio autoplay blocked", e));
    }
    triggerConfetti();
  };

  const toggleMusic = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
      } else {
        audioRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  const triggerConfetti = () => {
    const duration = 3000;
    const end = Date.now() + duration;

    (function frame() {
      confetti({
        particleCount: 3,
        angle: 60,
        spread: 55,
        origin: { x: 0 },
        colors: ['#722F37', '#C5A059', '#FFFFFF']
      });
      confetti({
        particleCount: 3,
        angle: 120,
        spread: 55,
        origin: { x: 1 },
        colors: ['#722F37', '#C5A059', '#FFFFFF']
      });

      if (Date.now() < end) {
        requestAnimationFrame(frame);
      }
    }());
  };

  return (
    <main className="min-h-screen relative bg-[#FAF9F6] selection:bg-[#722F37] selection:text-white overflow-hidden font-sans">
      <audio ref={audioRef} src={MUSIC_URL} loop />

      {/* Botón Flotante de Música */}
      {isOpen && (
        <button
          onClick={toggleMusic}
          className="fixed bottom-5 right-5 z-50 bg-[#722F37] text-white p-3 rounded-full shadow-lg hover:scale-110 transition-transform animate-pulse-slow border-2 border-[#C5A059]"
        >
          <Music size={24} className={isPlaying ? "animate-spin-slow" : ""} />
        </button>
      )}

      {/* --- PANTALLA DE BIENVENIDA (SOBRE CERRADO) --- */}
      <AnimatePresence>
        {!isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, y: -1000, scale: 0.9 }}
            transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#722F37] text-white p-4 text-center overflow-hidden"
          >
            
            {/* Tarjeta del Sobre */}
            <motion.div
              initial={{ scale: 0.8, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.8 }}
              className="relative border border-[#C5A059] p-8 md:p-12 rounded-tl-[3rem] rounded-br-[3rem] shadow-2xl bg-[#5a232b] max-w-md w-full overflow-visible"
            >
              
              {/* --- ROSAS DEL SOBRE --- */}
              {/* Rosa Izquierda */}
              <div className="absolute -top-12 -left-10 w-40 md:w-48 pointer-events-none z-20">
                <img 
                    src="/rosas.png" 
                    alt="Rosas decoración" 
                    className="w-full h-auto object-contain drop-shadow-xl"
                />
              </div>

              {/* Rosa Derecha (Espejo) */}
              <div className="absolute -top-12 -right-10 w-40 md:w-48 pointer-events-none z-20">
                <img 
                    src="/rosas.png" 
                    alt="Rosas decoración" 
                    className="w-full h-auto object-contain drop-shadow-xl scale-x-[-1]" 
                />
              </div>
              
              {/* Textura de lino de fondo */}
              <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/linen.png')] mix-blend-overlay rounded-tl-[3rem] rounded-br-[3rem] overflow-hidden pointer-events-none"></div>
              
              <p className="tracking-[0.3em] text-xs md:text-sm uppercase text-[#C5A059] mb-6 relative z-10 mt-4">Invitación Digital</p>
              <h1 className="text-5xl md:text-7xl mb-8 script-font relative z-10 text-[#C5A059] leading-tight">Luz & Fabián</h1>
              
              <button
                onClick={handleOpenInvitation}
                className="group relative z-10 px-10 py-4 bg-[#C5A059] text-[#722F37] font-bold text-lg rounded-full overflow-hidden transition-all hover:shadow-[0_0_30px_rgba(197,160,89,0.5)] hover:scale-105 active:scale-95"
              >
                <span className="relative z-10 flex items-center gap-3">
                  <Gift size={22} className="group-hover:rotate-12 transition-transform" /> Abrir Sobre
                </span>
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* --- INVITACIÓN PRINCIPAL (ABIERTA) --- */}
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, y: 100 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.5, ease: "easeOut" }}
          // "overflow-visible" es importante aquí si quieres que las rosas salgan un poco del borde
          className="max-w-3xl mx-auto shadow-2xl bg-[#fffcf7] my-0 md:my-10 relative rounded-lg overflow-visible"
        >
          
          {/* --- ROSAS DE LA INVITACIÓN PRINCIPAL (NUEVO) --- */}
          {/* Rosa Izquierda Superior */}
          <div className="absolute -top-10 -left-10 w-40 md:w-56 pointer-events-none z-40">
            <img 
              src="/rosas.png" 
              alt="Decoración floral" 
              className="w-full h-auto object-contain drop-shadow-lg opacity-90"
            />
          </div>
          {/* Rosa Derecha Superior */}
          <div className="absolute -top-10 -right-10 w-40 md:w-56 pointer-events-none z-40">
            <img 
              src="/rosas.png" 
              alt="Decoración floral espejo" 
              className="w-full h-auto object-contain drop-shadow-lg scale-x-[-1] opacity-90"
            />
          </div>
          {/* ------------------------------------------------ */}

          {/* --- HEADER CON FOTO DE FONDO --- */}
          <div className="relative h-[60vh] flex flex-col items-center justify-center text-center p-6 overflow-hidden rounded-t-lg">
            <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1519225421980-715cb0202128?q=80&w=1000&auto=format&fit=crop')] bg-cover bg-center scale-105 animate-kenburns"></div>
            <div className="absolute inset-0 bg-white/60 backdrop-blur-[2px]"></div>
            
            <motion.div 
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.8, duration: 1 }}
              className="relative z-10 border-y-2 border-[#722F37] py-10 px-6 w-full max-w-lg bg-white/40 backdrop-blur-md shadow-sm"
            >
              <p className="uppercase tracking-[0.2em] text-[#722F37] font-bold text-xs md:text-sm mb-4">Nuestra Boda Civil</p>
              <h1 className="text-7xl md:text-9xl script-font text-[#722F37] mb-2 leading-none drop-shadow-sm">Luz & Fabián</h1>
              <p className="text-xl md:text-2xl text-[#722F37] font-serif italic mt-4">23 de Mayo, 2026</p>
            </motion.div>
          </div>

          <div className="relative z-30 px-6 py-16 md:px-16 md:py-20 text-center space-y-20">
            {/* Textura de papel de fondo del cuerpo */}
            <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cream-paper.png')] opacity-50 pointer-events-none"></div>
            
            {/* MENSAJE DE BIENVENIDA */}
            <Section delay={0.2} className="relative">
              <h2 className="text-3xl md:text-5xl text-[#722F37] mb-8 font-serif">¡Nos Casamos!</h2>
              <p className="text-[#4a4a4a] leading-loose text-lg md:text-xl max-w-2xl mx-auto font-light">
                Con inmensa alegría y amor, queremos compartir con ustedes el comienzo de nuestra vida juntos. Su compañía será el mejor testigo de nuestra unión.
              </p>
            </Section>

            {/* CONTADOR */}
            <Section delay={0.4} className="relative">
              <div className="grid grid-cols-4 gap-3 md:gap-6 text-[#722F37] max-w-xl mx-auto">
                <TimeBox value={timeLeft.days} label="Días" />
                <TimeBox value={timeLeft.hours} label="Hs" />
                <TimeBox value={timeLeft.minutes} label="Min" />
                <TimeBox value={timeLeft.seconds} label="Seg" />
              </div>
            </Section>

            {/* DIVISOR ORNAMENTAL */}
            <div className="flex items-center justify-center gap-4 opacity-40 py-4">
              <div className="h-[1px] bg-[#722F37] w-24"></div>
              <Heart size={20} className="text-[#722F37]" fill="#722F37" />
              <div className="h-[1px] bg-[#722F37] w-24"></div>
            </div>

            {/* DETALLES (Cuándo y Dónde) */}
            <Section delay={0.6} className="grid md:grid-cols-2 gap-8 items-stretch max-w-4xl mx-auto relative">
              {/* Tarjeta Hora */}
              <div className="flex flex-col items-center p-8 bg-[#FAF9F6] border border-[#722F37]/20 rounded-xl shadow-[0_4px_20px_rgba(0,0,0,0.05)]">
                <Clock className="w-12 h-12 text-[#722F37] mb-4" strokeWidth={1} />
                <h3 className="text-2xl text-[#722F37] mb-2 font-serif">Horario</h3>
                <div className="h-px w-10 bg-[#C5A059] mb-4"></div>
                <div className="space-y-3 text-gray-700">
                  <p className="text-lg"><strong className="text-[#722F37]">4:00 PM</strong> — Recepción</p>
                  <p className="text-lg"><strong className="text-[#722F37]">5:00 PM</strong> — Ceremonia Civil</p>
                </div>
              </div>

              {/* Tarjeta Lugar */}
              <div className="flex flex-col items-center p-8 bg-[#FAF9F6] border border-[#722F37]/20 rounded-xl shadow-[0_4px_20px_rgba(0,0,0,0.05)]">
                <MapPin className="w-12 h-12 text-[#722F37] mb-4" strokeWidth={1} />
                <h3 className="text-2xl text-[#722F37] mb-2 font-serif">Ubicación</h3>
                <div className="h-px w-10 bg-[#C5A059] mb-4"></div>
                <p className="font-semibold text-lg text-[#2c2c2c] mb-1">Salón "La Presa"</p>
                <p className="text-gray-600 mb-6">Calle Hortencia #40, Santa Lucía</p>
                <a 
                  href={GOOGLE_MAPS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-8 py-2 bg-[#722F37] text-white rounded-full text-sm uppercase tracking-widest hover:bg-[#5a232b] transition-colors shadow-md"
                >
                  Ver Mapa
                </a>
              </div>
            </Section>

            {/* CÓDIGO DE VESTIMENTA */}
            <Section delay={0.8} className="relative">
              <div className="bg-[#722F37] text-white p-10 rounded-2xl shadow-xl relative overflow-hidden text-center mx-auto max-w-2xl border-4 border-double border-[#C5A059]/30">
                 {/* Patrón de fondo sutil */}
                 <div className="absolute top-0 left-0 w-full h-full opacity-10 bg-[radial-gradient(circle,_#ffffff_1px,_transparent_1px)] bg-[length:20px_20px]"></div>
                 
                 <div className="relative z-10 flex flex-col items-center">
                   <h3 className="text-2xl font-serif mb-4 italic">Código de Vestimenta</h3>
                   <div className="flex items-center justify-center gap-6 mb-4">
                      <span className="text-4xl bg-white/10 p-2 rounded-full">👔</span>
                      <span className="text-4xl bg-white/10 p-2 rounded-full">👗</span>
                   </div>
                   <p className="text-xl uppercase tracking-[0.3em] font-bold text-[#C5A059] mb-2">Formal</p>
                   <p className="text-sm opacity-80">Agradecemos su elegancia para este día especial</p>
                 </div>
              </div>
            </Section>

            {/* REGALOS (Lluvia de Sobres) */}
            <Section delay={1.0} className="relative">
              <div className="border border-[#C5A059] bg-white/80 p-8 rounded-lg relative mt-8 max-w-2xl mx-auto shadow-sm">
                <div className="absolute -top-6 left-1/2 transform -translate-x-1/2 bg-[#fffcf7] px-4 py-1 rounded-full border border-[#C5A059]">
                  <Gift className="w-8 h-8 text-[#C5A059]" />
                </div>
                <h3 className="text-2xl text-[#722F37] mt-4 mb-4 font-serif">Detalle de Regalo</h3>
                <p className="text-gray-600 mb-6 text-sm md:text-base">
                  Su presencia es nuestro regalo más valioso. Si desean tener un detalle con nosotros, ponemos a su disposición un buzón para:
                </p>
                <div className="flex flex-col items-center justify-center p-4 bg-[#FAF9F6] border border-dashed border-[#722F37]/30 rounded-lg">
                   <span className="text-3xl mb-2">✉️</span>
                   <h4 className="text-xl font-bold text-[#722F37] uppercase tracking-wider">Lluvia de Sobres</h4>
                </div>
              </div>
            </Section>

            {/* FOOTER */}
            <footer className="text-center pt-10 pb-4 text-[#722F37]/60 text-sm relative z-30">
              <p className="script-font text-4xl mb-2">Gracias por acompañarnos</p>
              <p className="font-bold tracking-widest text-[#722F37]">LUZ Y FABIÁN</p>
            </footer>

          </div>
        </motion.div>
      )}
    </main>
  );
}

// --- COMPONENTES AUXILIARES ---

function TimeBox({ value, label }: { value: number; label: string }) {
  return (
    <div className="flex flex-col items-center bg-white p-3 md:p-5 rounded-lg shadow-sm border-b-2 border-[#722F37]/50">
      <span className="text-3xl md:text-5xl font-bold font-serif text-[#722F37]">{value.toString().padStart(2, '0')}</span>
      <span className="text-[10px] md:text-xs uppercase tracking-widest text-gray-500 mt-1">{label}</span>
    </div>
  );
}

function Section({ children, className = "", delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.8, delay, ease: "easeOut" }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
import React, { useCallback, useEffect, useState, useRef } from 'react';
import { motion, useScroll, useTransform, AnimatePresence, useInView } from 'framer-motion';
import useEmblaCarousel from 'embla-carousel-react';
import { Building2, Ruler, FileText, ClipboardList, HardHat, Users, MapPin, Phone, Mail, ChevronRight, ChevronLeft, CheckCircle2, ArrowUpRight } from 'lucide-react';
import { Button } from '@/components/ui/button';

import logo from "@assets/LOGO_EC_TRAVAUX_(2)_1776421896217.png";
import img1a from "@assets/image_1776422305383.png";
import img1b from "@assets/image_1776422309813.png";
import img1c from "@assets/image_1776422315534.png";
import img2a from "@assets/image_1776422442969.png";
import img2b from "@assets/image_1776422451276.png";
import img2c from "@assets/image_1776422455212.png";
import img3a from "@assets/image_1776423000114.png";
import img3b from "@assets/image_1776423005662.png";
import img4 from "@assets/image_1776421524101.png";
import img5 from "@assets/image_1776421532515.png";
import img6 from "@assets/image_1776421541954.png";
import img7 from "@assets/image_1776421546021.png";
import imgPileFace from "@assets/image_1776659034448.png";
import img8 from "@assets/image_1776421563973.png";
import img9 from "@assets/image_1776421569961.png";
import img10 from "@assets/image_1776421575392.png";

const particulierServices = [
  {
    icon: <Ruler className="w-8 h-8" />,
    title: "Conception Plan Architectural 2D",
    desc: "Pour obtention de permis de construction",
  },
  {
    icon: <Building2 className="w-8 h-8" />,
    title: "Conception Plan 3D",
    desc: "Pour visualisation réaliste de votre projet",
  },
  {
    icon: <FileText className="w-8 h-8" />,
    title: "Élaboration Plan d'Exécution",
    desc: "Plan de coffrage, Plan de ferraillage, Plan des détails…",
  },
  {
    icon: <ClipboardList className="w-8 h-8" />,
    title: "Établissement de Devis",
    desc: "Devis détaillé et précis, estimation précise des matériaux",
  },
  {
    icon: <Users className="w-8 h-8" />,
    title: "Conseil et Suivi des Travaux",
    desc: "Supervision technique, contrôle qualité et accompagnement",
  },
  {
    icon: <HardHat className="w-8 h-8" />,
    title: "Construction",
    desc: "Réaliser vos projets de construction avec précision",
  },
];

const entreprisesServices = [
  "Avant métré détaillé pour réponse au appel d'offre ou vérification (selon DPGF ET CCTP)",
  "Recherche Fiche technique, PV selon CCTP",
  "Établissement des Plans : architecturaux, de structure, CEA (Corps d'état Architecturaux), Détails constructifs",
  "Élaboration des Notes de calcul (Béton, Structure métallique)",
  "Élaboration des études APS, APD ainsi que le DAO (pour les Entreprises situé à Madagascar)",
];

const projects = [
  {
    id: 1,
    date: "Janvier 2018",
    title: "Logements d'habitation",
    location: "Fianarantsoa, Madagascar",
    description: "Construction de plusieurs logements d'habitation avec architecture traditionnelle revisitée.",
    images: [img1a, img1b, img1c],
  },
  {
    id: 2,
    date: "Février 2019",
    title: "Maison d'habitation multi-étages",
    location: "Fianarantsoa, Madagascar",
    description: "Construction complète d'une maison d'habitation avec balcons et finitions soignées.",
    images: [img2a, img2b, img2c],
  },
  {
    id: 3,
    date: "Juillet 2019",
    title: "Bassins piscicoles et bureaux",
    location: "Toamasina, Madagascar",
    description: "Conception d'infrastructures techniques intégrant bassins d'élevage et espaces administratifs.",
    images: [img3a, img3b],
  },
  {
    id: 4,
    date: "Février 2020",
    title: "Résidence panoramique",
    location: "Antsirabe, Madagascar",
    description: "Conception d'une maison d'habitation parfaitement intégrée dans son environnement montagneux.",
    image: img4,
  },
  {
    id: 5,
    date: "Mai 2021",
    title: "Rénovation et extension",
    location: "France",
    description: "Projet de rénovation complète d'une maison existante avec création d'une extension moderne.",
    image: img5,
  },
  {
    id: 6,
    date: "Mai 2021",
    title: "Maison contemporaine",
    location: "France",
    description: "Construction neuve au design épuré, toiture sombre et larges ouvertures.",
    image: img6,
  },
  {
    id: 7,
    date: "2023",
    title: "Bâtiment administratif R+2",
    location: "Antananarivo, Madagascar",
    description: "Étude et conception 3D d'un bâtiment administratif R+2 pour le client PILE ET FACE.",
    image: imgPileFace,
  },
  {
    id: 8,
    date: "Récent",
    title: "Complexe moderne",
    location: "Madagascar",
    description: "Bâtiment à étages contemporain avec espace garage intégré.",
    image: img8,
  },
  {
    id: 9,
    date: "Récent",
    title: "Villa avec terrasse",
    location: "Madagascar",
    description: "Villa moderne alliant pierre, couleurs chaudes et vastes terrasses.",
    image: img9,
  },
  {
    id: 10,
    date: "Récent",
    title: "Espace commercial",
    location: "Madagascar",
    description: "Construction du salon Mireille Gaëy Hair avec façade identitaire marron et blanche.",
    image: img10,
  },
];

// Split text animation variants
const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.3
    }
  }
};

const wordAnimation = {
  hidden: { opacity: 0, y: 50, rotateX: -45 },
  visible: { 
    opacity: 1, 
    y: 0, 
    rotateX: 0,
    transition: { type: "spring", damping: 15, stiffness: 100 }
  }
};

const AnimatedText = ({ text, className }: { text: string, className?: string }) => {
  const words = text.split(" ");
  return (
    <motion.div 
      variants={staggerContainer}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-10%" }}
      className={`flex flex-wrap ${className}`}
    >
      {words.map((word, i) => (
        <motion.span key={i} variants={wordAnimation} className="inline-block mr-[0.25em]">
          {word}
        </motion.span>
      ))}
    </motion.div>
  );
};

function ProjectCarousel() {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true, align: "center" });
  const [selectedIndex, setSelectedIndex] = useState(0);

  const scrollPrev = useCallback(() => emblaApi && emblaApi.scrollPrev(), [emblaApi]);
  const scrollNext = useCallback(() => emblaApi && emblaApi.scrollNext(), [emblaApi]);
  const scrollTo = useCallback((i: number) => emblaApi && emblaApi.scrollTo(i), [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    const onSelect = () => setSelectedIndex(emblaApi.selectedScrollSnap());
    emblaApi.on('select', onSelect);
    onSelect();
  }, [emblaApi]);

  return (
    <section id="projets" className="bg-secondary relative py-20 md:py-24 overflow-hidden">
      {/* Subtle grain overlay */}
      <div className="absolute inset-0 opacity-5 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] pointer-events-none" />

      {/* Header */}
      <div className="container relative z-10 px-6 pb-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-4"
        >
          <div>
            <div className="flex items-center gap-4 mb-3">
              <div className="w-10 h-px bg-primary" />
              <p className="text-primary text-xs font-bold uppercase tracking-widest">Notre héritage</p>
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-white font-display">
              Des réalisations <span className="text-primary">qui durent.</span>
            </h2>
          </div>
          {/* Counter */}
          <div className="flex items-center gap-3">
            <span className="text-4xl font-display font-bold text-white/20 leading-none">
              {String(selectedIndex + 1).padStart(2, '0')}
            </span>
            <span className="text-white/30 text-lg">/</span>
            <span className="text-sm font-bold text-white/40">
              {String(projects.length).padStart(2, '0')}
            </span>
          </div>
        </motion.div>
      </div>

      {/* Carousel with side buttons */}
      <div className="relative">
        {/* Prev button — left side */}
        <button
          onClick={scrollPrev}
          aria-label="Précédent"
          className="absolute left-2 md:left-6 top-1/2 -translate-y-1/2 z-30
                     w-12 h-12 md:w-14 md:h-14
                     bg-white/10 hover:bg-primary
                     border border-white/20 hover:border-primary
                     backdrop-blur-sm
                     rounded-full flex items-center justify-center
                     text-white
                     shadow-xl hover:shadow-primary/30
                     transition-all duration-300 hover:scale-110
                     group"
        >
          <ChevronLeft className="w-5 h-5 md:w-6 md:h-6 group-hover:-translate-x-0.5 transition-transform" />
        </button>

        {/* Next button — right side */}
        <button
          onClick={scrollNext}
          aria-label="Suivant"
          className="absolute right-2 md:right-6 top-1/2 -translate-y-1/2 z-30
                     w-12 h-12 md:w-14 md:h-14
                     bg-white/10 hover:bg-primary
                     border border-white/20 hover:border-primary
                     backdrop-blur-sm
                     rounded-full flex items-center justify-center
                     text-white
                     shadow-xl hover:shadow-primary/30
                     transition-all duration-300 hover:scale-110
                     group"
        >
          <ChevronRight className="w-5 h-5 md:w-6 md:h-6 group-hover:translate-x-0.5 transition-transform" />
        </button>

        {/* Embla viewport */}
        <div className="overflow-hidden px-12 md:px-20" ref={emblaRef}>
          <div className="flex items-stretch gap-4 md:gap-6">
            {projects.map((project, i) => {
              const imgs = 'images' in project && project.images ? project.images : [(project as any).image];
              const isActive = i === selectedIndex;

              return (
                <motion.div
                  key={project.id}
                  className="flex-none w-[85vw] md:w-[65vw] lg:w-[55vw]"
                  animate={{
                    scale: isActive ? 1 : 0.93,
                    opacity: isActive ? 1 : 0.45,
                  }}
                  transition={{ duration: 0.5, type: "spring", bounce: 0.15 }}
                >
                  <div className="relative rounded-2xl overflow-hidden shadow-2xl group bg-secondary/80 h-[360px] md:h-[460px]">
                    {/* Slide number watermark */}
                    <div className="absolute right-4 bottom-4 text-[8rem] md:text-[11rem] font-display font-bold text-white/[0.04] z-0 select-none pointer-events-none leading-none">
                      {(i + 1).toString().padStart(2, '0')}
                    </div>

                    {/* Background image */}
                    <div className="absolute inset-0 z-0">
                      <img
                        src={imgs[0]}
                        alt={project.title}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-black/10" />
                    </div>

                    {/* Top badge — always visible on active */}
                    <div className={`absolute top-5 left-5 z-10 bg-primary text-white px-3 py-1.5 flex items-center gap-2 rounded-full shadow-lg transition-all duration-500 ${isActive ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-2'}`}>
                      <HardHat className="w-3.5 h-3.5" />
                      <span className="font-bold text-xs tracking-wide">{project.date}</span>
                    </div>

                    {/* Content — bottom */}
                    <div className="absolute inset-x-0 bottom-0 z-10 p-5 md:p-7">
                      <div className="flex items-center gap-2 text-primary mb-2">
                        <MapPin className="w-3.5 h-3.5" />
                        <span className="text-xs uppercase tracking-widest font-bold">{project.location}</span>
                      </div>
                      <h3 className="text-xl md:text-2xl font-bold text-white font-display mb-1">{project.title}</h3>
                      <p className={`text-gray-300 text-sm leading-relaxed transition-all duration-500 overflow-hidden ${isActive ? 'max-h-16 opacity-100 mt-2' : 'max-h-0 opacity-0'}`}>
                        {project.description}
                      </p>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Progress dots + bar */}
      <div className="container px-6 mt-8">
        <div className="flex items-center justify-center gap-2">
          {projects.map((_, i) => (
            <button
              key={i}
              onClick={() => scrollTo(i)}
              aria-label={`Slide ${i + 1}`}
              className="transition-all duration-300 rounded-full"
              style={{
                width: i === selectedIndex ? '2rem' : '0.5rem',
                height: '0.4rem',
                backgroundColor: i === selectedIndex ? 'hsl(var(--primary))' : 'rgba(255,255,255,0.25)',
              }}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

// Counter Hook
function useCounter(end: number, duration: number = 2) {
  const [count, setCount] = useState(0);
  const nodeRef = useRef(null);
  const inView = useInView(nodeRef, { once: true });

  useEffect(() => {
    if (inView) {
      let startTimestamp: number;
      const step = (timestamp: number) => {
        if (!startTimestamp) startTimestamp = timestamp;
        const progress = Math.min((timestamp - startTimestamp) / (duration * 1000), 1);
        setCount(Math.floor(progress * end));
        if (progress < 1) {
          window.requestAnimationFrame(step);
        }
      };
      window.requestAnimationFrame(step);
    }
  }, [inView, end, duration]);

  return { count, nodeRef };
}

export default function Home() {
  const { scrollYProgress } = useScroll();
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "40%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.2], [1, 0]);
  
  const { count: yearsCount, nodeRef: yearsRef } = useCounter(2, 1.5);
  const { count: projectsCount, nodeRef: projectsRef } = useCounter(10, 2);

  return (
    <div className="min-h-screen bg-background text-foreground font-sans overflow-x-hidden selection:bg-primary selection:text-white">
      
      {/* Top Progress Bar */}
      <motion.div 
        className="fixed top-0 left-0 right-0 h-1 bg-primary z-[60] origin-left"
        style={{ scaleX: scrollYProgress }}
      />

      {/* HEADER */}
      <header className="fixed top-0 w-full z-50 py-4 transition-all duration-300 bg-background/80 backdrop-blur-xl border-b border-border/40">
        <div className="container mx-auto px-6 flex justify-between items-center">
          <div className="flex items-center gap-4 group cursor-pointer">
            <div className="relative">
              <img src={logo} alt="EC Travaux Logo" className="h-14 w-14 object-contain relative z-10" />
              <div className="absolute inset-0 bg-primary/20 blur-xl rounded-full scale-150 opacity-0 group-hover:opacity-100 transition-opacity" />
            </div>
            <div className="flex flex-col leading-tight">
              <span className="font-display font-bold text-xl uppercase tracking-widest text-foreground">EC Travaux</span>
              <span className="text-xs text-primary font-medium italic tracking-wide">à vos côtés...</span>
            </div>
          </div>
          
          <nav className="hidden md:flex gap-10 text-sm font-bold tracking-widest uppercase">
            {['À propos', 'Services', 'Projets', 'Contact'].map((item) => (
              <a 
                key={item}
                href={`#${item.toLowerCase().replace('à propos', 'about')}`} 
                className="relative group text-muted-foreground hover:text-foreground transition-colors py-2"
              >
                {item}
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-primary transition-all duration-300 group-hover:w-full" />
              </a>
            ))}
          </nav>

          <a
            href="#contact"
            className="hidden md:inline-flex items-center gap-2 bg-secondary text-white px-8 py-3 text-sm font-bold uppercase tracking-widest hover:bg-primary transition-colors group overflow-hidden relative"
          >
            <span className="relative z-10 flex items-center gap-2">
              <Phone className="w-4 h-4" />
              Nous contacter
            </span>
            <div className="absolute inset-0 bg-primary transform scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-500 ease-out" />
          </a>
        </div>
      </header>

      {/* HERO */}
      <section className="relative min-h-[100dvh] flex items-center pt-24 pb-32 overflow-hidden bg-secondary clip-diagonal">
        <motion.div style={{ y, opacity }} className="absolute inset-0 z-0">
          <img
            src={imgPileFace}
            alt="EC Travaux réalisation"
            className="w-full h-full object-cover object-center scale-105"
          />
        </motion.div>
        <div className="absolute inset-0 bg-gradient-to-r from-secondary via-secondary/80 to-secondary/30 z-0" />
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 mix-blend-overlay z-0 pointer-events-none" />

        <div className="container relative z-10 px-6">
          <div className="max-w-4xl">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2, duration: 0.8 }}
              className="inline-flex items-center gap-3 mb-8"
            >
              <div className="w-12 h-px bg-primary" />
              <span className="text-primary text-sm font-bold uppercase tracking-widest">Génie civil & Développement durable</span>
            </motion.div>

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white uppercase leading-[0.9] tracking-tighter mb-6 font-display">
              <AnimatedText text="Bâtir l'avenir" />
              <div className="text-primary mt-2">
                <AnimatedText text="avec solidité." />
              </div>
            </h1>
            
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8, duration: 0.8 }}
              className="text-base md:text-lg text-gray-300 font-light max-w-2xl mb-8 leading-relaxed border-l-2 border-primary/50 pl-5"
            >
              De la conception 3D à la réalisation sur site — EC Travaux donne vie à vos projets résidentiels, commerciaux et industriels.
            </motion.p>
            
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1, duration: 0.8 }}
              className="flex flex-wrap gap-6"
            >
              <a
                href="#projets"
                className="inline-flex items-center justify-center gap-3 bg-primary text-white px-7 py-3.5 text-sm font-bold uppercase tracking-widest hover:bg-white hover:text-primary transition-colors group"
              >
                Voir nos réalisations 
                <ArrowUpRight className="w-5 h-5 group-hover:rotate-45 transition-transform" />
              </a>
            </motion.div>
          </div>
        </div>

        {/* Floating Stat Bar */}
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2, type: "spring", stiffness: 50 }}
          className="absolute bottom-8 right-8 z-20 bg-background/10 backdrop-blur-md border border-white/10 p-4 hidden lg:flex items-center gap-6"
        >
          <div>
            <p className="text-xl font-display font-bold text-white mb-1">+10</p>
            <p className="text-xs text-gray-400 uppercase tracking-widest">Projets réalisés</p>
          </div>
          <div className="w-px h-12 bg-white/20" />
          <div>
            <p className="text-xl font-display font-bold text-white mb-1">MG & FR</p>
            <p className="text-xs text-gray-400 uppercase tracking-widest">Présence internationale</p>
          </div>
          <div className="w-px h-10 bg-white/20" />
          <div>
            <p className="text-xl font-display font-bold text-white mb-1">2022</p>
            <p className="text-xs text-gray-400 uppercase tracking-widest">Année de création</p>
          </div>
        </motion.div>
      </section>

      {/* À PROPOS */}
      <section id="about" className="py-20 md:py-24 bg-background relative">
        <div className="absolute top-0 right-0 w-1/3 h-1/2 bg-muted -skew-y-6 transform origin-top-right z-0" />
        
        <div className="container relative z-10 px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-8 items-center">
            
            {/* Images block */}
            <motion.div 
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-10%" }}
              transition={{ duration: 1 }}
              className="lg:col-span-5 relative"
            >
              <div className="relative z-10 rounded-xl overflow-hidden shadow-2xl">
                <img src={img10} alt="EC Travaux équipe" className="w-full aspect-[4/5] object-cover" />
              </div>
              
              <div className="absolute -right-12 -bottom-12 w-2/3 rounded-xl overflow-hidden shadow-xl z-20 border-8 border-background">
                <img src={img4} alt="Architecture" className="w-full aspect-square object-cover" />
              </div>
              
              <div className="absolute -left-12 top-1/4 w-24 h-24 bg-primary rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-pulse" />
            </motion.div>

            {/* Content block */}
            <motion.div 
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-10%" }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="lg:col-span-6 lg:col-start-7 pt-12 lg:pt-0"
            >
              <div className="flex items-center gap-4 mb-6">
                <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center">
                  <div className="w-2 h-2 rounded-full bg-primary" />
                </div>
                <p className="text-primary text-sm font-bold uppercase tracking-widest">L'Entreprise</p>
              </div>
              
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6 leading-[1.1] font-display">
                L'ingénierie au service de vos <span className="text-primary">ambitions.</span>
              </h2>
              
              <div className="space-y-4 text-base text-muted-foreground font-light">
                <p>
                  <strong className="text-foreground font-semibold">EC TRAVAUX</strong>, créée en 2022, est née de l'association de deux ingénieurs issus d'une même université, spécialisés respectivement en génie civil et en développement durable.
                </p>
                <p>
                  Leur complémentarité technique ainsi que leurs expériences professionnelles communes ont permis de fonder une entreprise alliant <strong className="text-foreground font-semibold">expertise, rigueur et durabilité</strong>.
                </p>
                <p>
                  Notre présence couvre Madagascar (Fianarantsoa, Toamasina, Antsirabe) et la France, nous permettant d'apporter une expertise internationale aux contraintes locales.
                </p>
              </div>

              {/* Animated Counters */}
              <div className="grid grid-cols-2 gap-6 mt-8 pt-8 border-t border-border">
                <div ref={yearsRef}>
                  <div className="text-3xl font-display font-bold text-foreground mb-1 flex items-baseline">
                    +{yearsCount}
                  </div>
                  <p className="text-xs font-bold uppercase tracking-widest text-primary">Années d'expérience</p>
                </div>
                <div ref={projectsRef}>
                  <div className="text-3xl font-display font-bold text-foreground mb-1 flex items-baseline">
                    +{projectsCount}
                  </div>
                  <p className="text-xs font-bold uppercase tracking-widest text-primary">Projets réalisés</p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section id="services" className="py-20 md:py-24 bg-muted relative">
        <div className="container px-6 relative z-10">
          
          <div className="flex flex-col md:flex-row justify-between items-end gap-8 mb-12">
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="max-w-2xl"
            >
              <div className="flex items-center gap-4 mb-4">
                <div className="w-12 h-px bg-primary" />
                <p className="text-primary text-sm font-bold uppercase tracking-widest">Expertise</p>
              </div>
              <h2 className="text-3xl md:text-4xl font-bold text-foreground leading-tight font-display">
                Des solutions pour chaque étape.
              </h2>
            </motion.div>
            <motion.p 
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="text-lg text-muted-foreground max-w-md md:text-right"
            >
              Équipes qualifiées composées de dessinateurs projeteurs et d'ingénieurs.
            </motion.p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            {/* Particuliers */}
            <div className="lg:col-span-7">
              <h3 className="text-2xl font-bold mb-10 inline-flex items-center gap-4 font-display">
                <span className="w-8 h-8 rounded-full bg-primary/20 text-primary flex items-center justify-center text-sm">1</span>
                Pour les particuliers
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {particulierServices.map((svc, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                    className="bg-background p-6 rounded-2xl border border-border hover:border-primary group transition-all duration-300 hover:-translate-y-2 hover:shadow-xl relative overflow-hidden"
                  >
                    <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-bl-[100px] -z-10 transition-transform duration-500 group-hover:scale-150" />
                    
                    <div className="w-12 h-12 rounded-xl bg-primary/10 text-primary flex items-center justify-center mb-4 group-hover:bg-primary group-hover:text-white transition-colors duration-300">
                      {svc.icon}
                    </div>
                    <h4 className="text-base font-bold text-foreground mb-2 font-display">{svc.title}</h4>
                    <p className="text-muted-foreground text-sm leading-relaxed">{svc.desc}</p>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Entreprises */}
            <div className="lg:col-span-5">
              <h3 className="text-2xl font-bold mb-10 inline-flex items-center gap-4 font-display">
                <span className="w-8 h-8 rounded-full bg-secondary text-white flex items-center justify-center text-sm">2</span>
                Pour les entreprises
              </h3>
              
              <motion.div 
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="bg-secondary text-secondary-foreground rounded-2xl p-8 md:p-10 relative overflow-hidden"
              >
                <div className="absolute top-0 right-0 w-full h-full bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-10 mix-blend-overlay pointer-events-none" />
                
                <p className="text-gray-300 mb-8 leading-relaxed font-light">
                  Services dédiés aux Entreprises ou Bureau d'étude. Nos équipes interviennent sur toutes les phases :
                </p>
                
                <div className="space-y-6 relative z-10">
                  {entreprisesServices.map((item, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, x: 20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.3 + (i * 0.1) }}
                      className="flex gap-4 group"
                    >
                      <div className="mt-1">
                        <div className="w-2 h-2 rounded-full bg-primary group-hover:scale-150 transition-transform" />
                      </div>
                      <p className="text-white text-sm leading-relaxed">{item}</p>
                    </motion.div>
                  ))}
                </div>

                <div className="mt-12 p-6 bg-white/5 border border-white/10 rounded-xl">
                  <p className="text-sm text-gray-300 italic">
                    "De l'étude de faisabilité à la réception des travaux, nous sommes votre partenaire technique."
                  </p>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* PORTFOLIO CAROUSEL */}
      <ProjectCarousel />

      {/* CONTACT */}
      <section id="contact" className="relative py-20 md:py-24 bg-secondary overflow-hidden clip-diagonal-reverse">
        <div className="absolute inset-0 opacity-10">
          <img src={img7} alt="" className="w-full h-full object-cover" />
        </div>
        <div className="absolute top-0 right-0 w-1/2 h-full bg-primary clip-split opacity-90" />
        
        <div className="container relative z-10 px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <div className="flex items-center gap-4 mb-6">
                <div className="w-12 h-px bg-primary" />
                <p className="text-primary text-sm font-bold uppercase tracking-widest">Travaillons ensemble</p>
              </div>
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-6 leading-tight font-display">
                Prêt à lancer<br/>votre projet ?
              </h2>
              <p className="text-base text-gray-300 max-w-lg mb-8 font-light">
                Contactez nos experts pour une étude personnalisée et une modélisation de vos futures infrastructures.
              </p>

              <div className="space-y-6">
                <a href="mailto:Ectravaux4@gmail.com" className="flex items-center gap-4 p-4 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 transition-colors group">
                  <div className="w-11 h-11 rounded-full bg-primary flex items-center justify-center group-hover:scale-110 transition-transform shrink-0">
                    <Mail className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <p className="text-xs text-gray-400 uppercase tracking-widest font-bold mb-0.5">Email</p>
                    <p className="text-base text-white font-medium">Ectravaux4@gmail.com</p>
                  </div>
                </a>
                
                <a href="tel:+261331326648" className="flex items-center gap-4 p-4 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 transition-colors group">
                  <div className="w-11 h-11 rounded-full bg-primary flex items-center justify-center group-hover:scale-110 transition-transform shrink-0">
                    <Phone className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <p className="text-xs text-gray-400 uppercase tracking-widest font-bold mb-0.5">Téléphone</p>
                    <p className="text-base text-white font-medium">033 13 266 48</p>
                  </div>
                </a>
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="bg-white p-7 md:p-10 rounded-3xl shadow-2xl"
            >
              <h3 className="text-2xl font-bold text-secondary mb-6 font-display">Envoyez-nous un message</h3>
              <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-secondary uppercase tracking-wider">Nom complet</label>
                    <input type="text" className="w-full bg-muted border-none rounded-xl p-4 focus:ring-2 focus:ring-primary outline-none transition-all" placeholder="Jean Dupont" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-secondary uppercase tracking-wider">Téléphone</label>
                    <input type="tel" className="w-full bg-muted border-none rounded-xl p-4 focus:ring-2 focus:ring-primary outline-none transition-all" placeholder="+33 6 12 34 56 78" />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-secondary uppercase tracking-wider">Email</label>
                  <input type="email" className="w-full bg-muted border-none rounded-xl p-4 focus:ring-2 focus:ring-primary outline-none transition-all" placeholder="jean@exemple.com" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-secondary uppercase tracking-wider">Votre Projet</label>
                  <textarea rows={4} className="w-full bg-muted border-none rounded-xl p-4 focus:ring-2 focus:ring-primary outline-none transition-all resize-none" placeholder="Décrivez votre projet..." />
                </div>
                <button className="w-full bg-primary text-white font-bold uppercase tracking-widest py-5 rounded-xl hover:bg-secondary transition-colors duration-300 mt-4">
                  Demander un devis
                </button>
              </form>
            </motion.div>
            
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-secondary text-white pt-16 pb-10 border-t border-white/10 relative">
        <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-primary to-transparent" />
        <div className="container px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 lg:gap-24 mb-16">
            <div className="md:col-span-1">
              <img src={logo} alt="EC Travaux Logo" className="h-20 w-auto mb-6" />
              <p className="text-xl font-display font-bold text-white mb-2">EC Travaux</p>
              <p className="text-primary italic mb-6">à vos côtés...</p>
              <p className="text-gray-400 text-sm leading-relaxed max-w-sm">
                Entreprise de génie civil et développement durable opérant à Madagascar et en France.
              </p>
            </div>
            
            <div>
              <h4 className="text-lg font-bold mb-6 font-display uppercase tracking-widest">Navigation</h4>
              <ul className="space-y-4 text-gray-400">
                <li><a href="#about" className="hover:text-primary transition-colors">À propos</a></li>
                <li><a href="#services" className="hover:text-primary transition-colors">Services</a></li>
                <li><a href="#projets" className="hover:text-primary transition-colors">Projets</a></li>
                <li><a href="#contact" className="hover:text-primary transition-colors">Contact</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="text-lg font-bold mb-6 font-display uppercase tracking-widest">Bureaux</h4>
              <ul className="space-y-4 text-gray-400">
                <li className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                  <span>Fianarantsoa, Madagascar</span>
                </li>
                <li className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                  <span>Toamasina, Madagascar</span>
                </li>
                <li className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                  <span>France</span>
                </li>
              </ul>
            </div>
          </div>
          
          <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-gray-500">
            <p>&copy; {new Date().getFullYear()} EC Travaux. Tous droits réservés.</p>
            <div className="flex gap-6">
              <a href="#" className="hover:text-white transition-colors">Mentions légales</a>
              <a href="#" className="hover:text-white transition-colors">Politique de confidentialité</a>
            </div>
          </div>
        </div>
      </footer>

    </div>
  );
}

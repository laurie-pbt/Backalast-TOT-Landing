import { useState, useEffect, useRef, useCallback } from "react";
import { motion, AnimatePresence, useScroll, useTransform } from "framer-motion";
import { ChevronDown, ChevronLeft, ChevronRight, Check, RotateCcw, Shield, Sparkles, CalendarCheck, Package, Truck, Plus, Minus } from "lucide-react";
import useEmblaCarousel from "embla-carousel-react";

import logoWhite from "@assets/Backalast_Logo_WHITE_1767909619909.png";
import logoBlack from "@assets/logo_backalast_1767909619910.png";
import figureWhite from "@assets/Backalast_Figure_Only_White_1767909619909.png";
import figureBlack from "@assets/Backalast_Figure_Only_1767909619909.png";
import heroBanner from "@assets/3_16x9_1767909726386.png";
import heroMobile from "@assets/3_9X16_1767934077754.png";

import logoPBT from "@assets/PBT_Logo_1767916956982.png";
import logoPBTChinese from "@assets/PBT_CHINESE_DANCE_1767916956981.png";
import logoPCT from "@assets/PCT_LOGO_1767916956982.png";
import logoYAGP from "@assets/YAGP_logo_1767916956982.png";
import logoSydney from "@assets/UNIVERSITY_OF_SYDNEY_LOGO_1767916956983.png";
import logoIADMS from "@assets/IADMS_Logo_1767916956983.png";
import logoMissouri from "@assets/Missouri_State_Logo_1767916956983.png";
import logoMacquarie from "@assets/Macquarie_University_Logo_1767916956983.png";
import logoBloch from "@assets/Bloch_Logo_1767916956983.png";

import proofHipStability from "@assets/2_9x16_1767919804220.png";
import proofKneeSupport from "@assets/10_9x16_1767919804219.png";
import proofGluteEngagement from "@assets/12_1x1_(1)_1767919804220.png";
import fabricTexture from "@assets/4_1x1_1767924981254.png";
import macroTexture from "@assets/macro-tot_1767928393315.png";
import premiumFabricBg from "@assets/generated_images/pure_matte_fabric_texture.png";
import innerCoreImage from "@assets/inner_fabric_compression_1768265493482.png";
import outerShellImage from "@assets/black_tights_outer_surface_1768265493482.png";
import jacketImage from "@assets/Darkblue2Edit2-square-blank_1767927164041-CfbHTZKK_1768270717375.png";
import techAnatomyBg from "@assets/Backalast_leggings_BG_1768262293401.png";
import anatomyImage from "@assets/Backalast_tights_compression_with_arrows_1768258189749.png";
import luxuryTexture from "@assets/generated_images/subtle_luxury_silk_texture.png";

interface SizeResult {
  size: string;
  us: string;
  uk: string;
  fitType: string;
}

export default function Landing() {
  const [openAccordion, setOpenAccordion] = useState<string | null>(null);
  const [unit, setUnit] = useState<"cm" | "inch">("cm");
  const [height, setHeight] = useState("");
  const [waist, setWaist] = useState("");
  const [hip, setHip] = useState("");
  const [sizeResult, setSizeResult] = useState<SizeResult | null>(null);
  const [calcError, setCalcError] = useState<string | null>(null);
  const [techSectionVisible, setTechSectionVisible] = useState(false);
  const techSectionRef = useRef<HTMLDivElement>(null);
  const [sizeChartOpen, setSizeChartOpen] = useState(false);
  
  // Parallax effect for hero
  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"]
  });
  const heroScale = useTransform(scrollYProgress, [0, 1], [1, 1.15]);
  
  // Carousel for proof images on mobile
  const [proofCarouselRef, proofCarouselApi] = useEmblaCarousel({ loop: true });
  const [proofCurrentIndex, setProofCurrentIndex] = useState(0);
  
  // Carousel for pre-order steps on mobile
  const [stepsCarouselRef, stepsCarouselApi] = useEmblaCarousel({ loop: true });
  const [stepsCurrentIndex, setStepsCurrentIndex] = useState(0);
  
  const onProofSelect = useCallback(() => {
    if (!proofCarouselApi) return;
    setProofCurrentIndex(proofCarouselApi.selectedScrollSnap());
  }, [proofCarouselApi]);
  
  const onStepsSelect = useCallback(() => {
    if (!stepsCarouselApi) return;
    setStepsCurrentIndex(stepsCarouselApi.selectedScrollSnap());
  }, [stepsCarouselApi]);
  
  useEffect(() => {
    if (!proofCarouselApi) return;
    proofCarouselApi.on("select", onProofSelect);
    return () => { proofCarouselApi.off("select", onProofSelect); };
  }, [proofCarouselApi, onProofSelect]);
  
  useEffect(() => {
    if (!stepsCarouselApi) return;
    stepsCarouselApi.on("select", onStepsSelect);
    return () => { stepsCarouselApi.off("select", onStepsSelect); };
  }, [stepsCarouselApi, onStepsSelect]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTechSectionVisible(true);
        }
      },
      { threshold: 0.3 }
    );

    if (techSectionRef.current) {
      observer.observe(techSectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const sizes = [
    { label: "XXS", us: "0", uk: "4", maxWaist: 60, maxHip: 84 },
    { label: "XS", us: "2", uk: "6", maxWaist: 66, maxHip: 90 },
    { label: "S", us: "4", uk: "8", maxWaist: 72, maxHip: 97 },
    { label: "M", us: "6", uk: "10", maxWaist: 79, maxHip: 104 },
    { label: "L", us: "8", uk: "12", maxWaist: 88, maxHip: 112 },
    { label: "XL", us: "10", uk: "14", maxWaist: 98, maxHip: 120 },
    { label: "2XL", us: "12", uk: "16", maxWaist: 108, maxHip: 130 }
  ];

  const sizeChartData = [
    { size: "XXS", us: "0", uk: "4", waistMin: 55, waistMax: 60, hipMin: 78, hipMax: 84, note: "*" },
    { size: "XS", us: "2", uk: "6", waistMin: 60, waistMax: 66, hipMin: 84, hipMax: 90 },
    { size: "S", us: "4", uk: "8", waistMin: 66, waistMax: 72, hipMin: 90, hipMax: 97 },
    { size: "M", us: "6", uk: "10", waistMin: 73, waistMax: 79, hipMin: 97, hipMax: 104 },
    { size: "L", us: "8", uk: "12", waistMin: 80, waistMax: 88, hipMin: 105, hipMax: 112 },
    { size: "XL", us: "10", uk: "14", waistMin: 89, waistMax: 98, hipMin: 113, hipMax: 120 },
    { size: "2XL", us: "12", uk: "16", waistMin: 99, waistMax: 108, hipMin: 121, hipMax: 130 }
  ];

  const calculateSize = () => {
    let h = parseFloat(height);
    let w = parseFloat(waist);
    let hp = parseFloat(hip);

    if (!h || !w || !hp) {
      setCalcError("Please enter Height, Waist, and Hip measurements.");
      setSizeResult(null);
      return;
    }

    if (unit === "inch") {
      h = h * 2.54;
      w = w * 2.54;
      hp = hp * 2.54;
    }

    const minWaist = 50, minHip = 74;
    const maxWaist = 115, maxHip = 135;

    if (w < minWaist || hp < minHip || w > maxWaist || hp > maxHip) {
      setCalcError("Your measurements are currently outside our available size range.");
      setSizeResult(null);
      return;
    }

    let waistIndex = sizes.findIndex(s => w <= s.maxWaist);
    let hipIndex = sizes.findIndex(s => hp <= s.maxHip);

    if (waistIndex === -1) waistIndex = 6;
    if (hipIndex === -1) hipIndex = 6;

    const finalIndex = Math.max(waistIndex, hipIndex);
    const recommendedSize = sizes[finalIndex];

    let fitType = h < 166 ? "Petite Fit" : "Standard Fit";

    if (finalIndex === 0 && fitType === "Petite Fit") {
      fitType = "Standard Fit";
    }

    setCalcError(null);
    setSizeResult({
      size: recommendedSize.label,
      us: recommendedSize.us,
      uk: recommendedSize.uk,
      fitType
    });
  };

  const formatRange = (min: number, max: number) => {
    if (unit === "cm") {
      return `${min} - ${max}`;
    }
    return `${Math.round(min / 2.54)} - ${Math.round(max / 2.54)}`;
  };

  const accordionItems = [
    {
      title: "TARGETED TURNOUT",
      content: "Precision-engineered silicone grip zones strategically placed along inner thigh and glute regions. Each zone is calibrated to provide tactile feedback during rotation, helping dancers achieve optimal external rotation without overcompensation."
    },
    {
      title: "DUAL COMPRESSION",
      content: "Our proprietary dual-layer compression system combines medical-grade support with athletic flexibility. The outer layer provides structural integrity while the inner mesh maintains breathability and muscle activation awareness."
    },
    {
      title: "ACTIVE RECOVERY",
      content: "Integrated recovery technology accelerates muscle restoration between sessions. The graduated compression profile promotes blood flow from ankle to hip, reducing lactic acid buildup and enhancing post-training recovery time by up to 40%."
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      <div 
        className="fixed top-0 left-0 right-0 z-50 bg-black text-white py-3"
        data-testid="announcement-bar"
      >
        <div className="max-w-6xl mx-auto px-8 flex items-center justify-between">
          <img 
            src={logoWhite} 
            alt="Backalast" 
            className="h-6 md:h-8"
            data-testid="logo-header"
          />
          <p className="text-xs md:text-sm tracking-widest uppercase font-body">
            🌍 Global Pre-Order: June 2026
          </p>
        </div>
      </div>
      <section 
        ref={heroRef}
        className="relative min-h-[85vh] md:h-[85vh] flex items-end overflow-hidden"
        data-testid="hero-section"
      >
        {/* Mobile hero image with parallax */}
        <motion.div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat md:hidden"
          style={{
            backgroundImage: `url(${heroMobile})`,
            scale: heroScale
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-black/10" />
        </motion.div>
        {/* Desktop hero image with parallax */}
        <motion.div 
          className="absolute inset-0 bg-cover bg-no-repeat hidden md:block"
          style={{
            backgroundImage: `url(${heroBanner})`,
            backgroundPosition: 'center 30%',
            scale: heroScale
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
        </motion.div>
        
        {/* Left gradient for text contrast - stops at center */}
        <div className="absolute inset-y-0 left-0 w-1/2 bg-gradient-to-r from-black/60 via-black/30 to-transparent pointer-events-none hidden md:block" />
        
        <div className="relative z-10 p-6 pt-24 pb-12 md:p-16 lg:p-24 max-w-3xl w-full">
          <h1 
            className="font-heading text-4xl md:text-6xl lg:text-7xl font-bold uppercase text-white tracking-tight leading-none mb-3 md:mb-4"
            data-testid="hero-title"
          >
            <span style={{ fontStyle: 'italic' }}>MASTER</span><br/><span style={{ fontFamily: '"Perfectly Nineties", serif', fontStyle: 'italic', fontWeight: 300, textTransform: 'lowercase', fontSize: '1.1em' }}>your</span> <span style={{ fontStyle: 'italic' }}>TURNOUT</span>
          </h1>
          <p className="text-white/80 text-base md:text-xl tracking-wide mb-6 md:mb-8 font-body">
            Dual Layer Compression Technology
          </p>
          <div className="relative w-full md:w-auto group">
            <div className="absolute -inset-[1px] overflow-hidden">
              <div 
                className="absolute inset-0 animate-border-sweep"
                style={{
                  background: 'conic-gradient(from 45deg, transparent 0%, transparent 70%, #6F79C0 85%, #a5aadb 92%, white 100%)',
                }}
              />
            </div>
            <button 
              className="relative w-full bg-black text-white px-6 md:px-8 py-4 uppercase tracking-widest text-sm font-semibold hover:bg-white hover:text-black transition-colors duration-300 border border-white"
              data-testid="button-preorder-hero"
            >
              Pre-Order Priority Access
            </button>
          </div>
        </div>
      </section>
      <section 
        className="bg-black text-white py-20 md:py-32 relative overflow-hidden"
        data-testid="tech-anatomy-section"
      >
        <div className="absolute inset-0" aria-hidden="true">
          <img 
            src={techAnatomyBg} 
            alt="" 
            className="w-full h-full object-cover"
          />
        </div>
                <div className="max-w-6xl mx-auto px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <div className="relative flex justify-center order-2 lg:order-1">
              {/* Floor reflection/shadow */}
              <div 
                className="absolute -bottom-4 left-1/2 w-[70%] h-6 pointer-events-none"
                style={{
                  background: 'radial-gradient(ellipse 100% 100% at 50% 50%, rgba(255,255,255,0.15) 0%, rgba(255,255,255,0.08) 40%, transparent 70%)',
                  filter: 'blur(8px)',
                  transform: 'translateX(-50%)',
                }}
              />
              <img 
                src={anatomyImage}
                alt="Backalast Turnout Tights on ballet dancer"
                className="w-full max-w-md relative z-10"
                data-testid="img-tech-anatomy"
              />
              {/* Sequential pulsing glow spots - overlaid on top */}
              {/* Glute/Hip zone glow */}
              <motion.div 
                className="absolute top-[28%] left-[30%] w-44 h-44 rounded-full pointer-events-none mix-blend-screen"
                style={{ 
                  background: 'radial-gradient(circle, rgba(72,83,176,0.75) 0%, rgba(72,83,176,0.5) 30%, transparent 60%)',
                  filter: 'blur(20px)'
                }}
                animate={{ opacity: [0, 1, 1, 0, 0, 0] }}
                transition={{ 
                  duration: 6,
                  repeat: Infinity,
                  times: [0, 0.05, 0.28, 0.33, 0.66, 1],
                  ease: "easeInOut"
                }}
              />
              {/* Knee zone glow */}
              <motion.div 
                className="absolute top-[48%] right-[8%] w-40 h-40 rounded-full pointer-events-none mix-blend-screen"
                style={{ 
                  background: 'radial-gradient(circle, rgba(72,83,176,0.75) 0%, rgba(72,83,176,0.5) 30%, transparent 60%)',
                  filter: 'blur(20px)'
                }}
                animate={{ opacity: [0, 0, 0, 1, 1, 0, 0] }}
                transition={{ 
                  duration: 6,
                  repeat: Infinity,
                  times: [0, 0.28, 0.33, 0.38, 0.61, 0.66, 1],
                  ease: "easeInOut"
                }}
              />
              {/* Leg line glow */}
              <motion.div 
                className="absolute top-[45%] left-[12%] w-28 h-52 rounded-full pointer-events-none mix-blend-screen"
                style={{ 
                  background: 'radial-gradient(circle, rgba(72,83,176,0.65) 0%, rgba(72,83,176,0.4) 30%, transparent 60%)',
                  filter: 'blur(20px)'
                }}
                animate={{ opacity: [0, 0, 0, 0, 1, 1, 0] }}
                transition={{ 
                  duration: 6,
                  repeat: Infinity,
                  times: [0, 0.33, 0.61, 0.66, 0.71, 0.95, 1],
                  ease: "easeInOut"
                }}
              />
            </div>
            
            <div className="order-1 lg:order-2">
              <h2 className="font-heading text-4xl md:text-5xl font-bold uppercase tracking-tight mb-6 leading-tight">
                It doesn't just<br/>fit your body,<br/><span style={{ fontFamily: '"Perfectly Nineties", serif', fontStyle: 'italic', fontWeight: 300, textTransform: 'lowercase', fontSize: '1.1em' }}>it teaches it.</span>
              </h2>
              <p className="text-white/70 font-body leading-relaxed mb-8">
                Introducing the world's first Turnout Tights by Backalast. Born from 18 months of R&D, these tights fuse technical nylon-spandex with a dual-acting compression system to actively aid your turnout. Get the dynamic feedback you need to hold your alignment longer and recover faster.
              </p>
              
              <ul className="space-y-4 mb-10">
                <li className="flex items-start gap-4">
                  <span className="w-2.5 h-2.5 rounded-full border-2 mt-1.5 shrink-0" style={{ borderColor: '#6F79C0' }}></span>
                  <div>
                    <span className="text-sm font-heading font-semibold uppercase tracking-widest text-white">Hip & Glute Alignment:</span>
                    <span className="text-sm font-body text-white/70 ml-2">Turnout originates from the hips through to the inner glutes—our compression maps this path to support sustained external rotation.</span>
                  </div>
                </li>
                <li className="flex items-start gap-4">
                  <span className="w-2.5 h-2.5 rounded-full border-2 mt-1.5 shrink-0" style={{ borderColor: '#6F79C0' }}></span>
                  <div>
                    <span className="text-sm font-heading font-semibold uppercase tracking-widest text-white">Hamstring Guide:</span>
                    <span className="text-sm font-body text-white/70 ml-2">Runs across the top of the inner thigh, providing tactile feedback to aid and reinforce proper turnout.</span>
                  </div>
                </li>
                <li className="flex items-start gap-4">
                  <span className="w-2.5 h-2.5 rounded-full border-2 mt-1.5 shrink-0" style={{ borderColor: '#6F79C0' }}></span>
                  <div>
                    <span className="text-sm font-heading font-semibold uppercase tracking-widest text-white">Knee Support:</span>
                    <span className="text-sm font-body text-white/70 ml-2">Graduated compression around the knee reduces strain and supports proper alignment during jumps and landings.</span>
                  </div>
                </li>
              </ul>
              
              <button 
                className="bg-transparent text-white border border-white px-8 py-4 uppercase tracking-widest text-sm font-semibold hover:bg-white hover:text-black transition-colors duration-300"
                data-testid="button-preorder-june"
              >
                Pre-Order for June 2026
              </button>
            </div>
          </div>
        </div>
      </section>
      {/* Comparison Section */}
      <section 
        className="py-20 md:py-32 bg-[#F6F6FA]"
        data-testid="comparison-section"
      >
        <div className="max-w-5xl mx-auto px-4 md:px-8">
          <h2 className="font-heading text-2xl md:text-4xl font-bold uppercase text-center mb-3 md:mb-4 tracking-tight">
            The <span style={{ fontFamily: '"Perfectly Nineties", serif', fontStyle: 'italic', fontWeight: 300, textTransform: 'lowercase', fontSize: '1.1em' }}>Technical</span> Difference
          </h2>
          <p className="text-black/60 font-body text-center mb-8 md:mb-12 max-w-2xl mx-auto text-sm md:text-base">
            See how Backalast Turnout Tights outperform standard ballet tights in every category.
          </p>
          
          <div className="relative">
            {/* Subtle glow behind the table */}
            <div className="absolute -inset-4 md:-inset-8 bg-gradient-to-b from-black/5 via-transparent to-black/5 rounded-sm blur-2xl opacity-50" />
            
            <div className="relative border border-black/10 overflow-hidden shadow-[0_4px_60px_-15px_rgba(0,0,0,0.25)]">
              {/* Header Row */}
              <div className="grid" style={{ gridTemplateColumns: 'minmax(60px, 0.7fr) 1fr 1fr' }}>
                <div className="px-2 py-4 md:px-6 md:py-5 bg-black font-heading text-[10px] md:text-xs uppercase tracking-widest font-semibold border-r border-white/10 flex items-center justify-center text-white">
                  Feature
                </div>
                <div className="px-2 py-4 md:px-6 md:py-5 bg-[#9B9BB0] font-heading text-[10px] md:text-xs uppercase tracking-widest font-semibold text-center border-r border-black/10 text-white flex flex-col items-center justify-center">
                  <span>Standard</span>
                  <span>Tights</span>
                </div>
                <div className="px-2 py-5 md:px-6 md:py-6 bg-black font-heading text-xs md:text-sm uppercase tracking-widest font-semibold text-center flex items-center justify-center">
                  <img src={logoWhite} alt="Backalast" className="h-10 md:h-12" />
                </div>
              </div>
              
              {/* Row 1: Origin & R&D */}
              <div className="grid border-t border-black/10 group transition-colors duration-300" style={{ gridTemplateColumns: 'minmax(60px, 0.7fr) 1fr 1fr' }}>
                <div className="p-2 md:p-6 bg-[#FAFAFA] border-r border-black/10 flex items-center">
                  <p className="font-heading text-[10px] md:text-xs font-bold uppercase tracking-wider md:tracking-widest text-black">Origin & R&D</p>
                </div>
                <div className="p-4 md:p-6 border-r border-black/10 bg-white group-hover:bg-[#F8F8FC] transition-colors">
                  <div className="flex items-start gap-1.5 md:gap-3">
                    <div className="w-4 h-4 md:w-6 md:h-6 rounded-full bg-[#9B9BB0] flex items-center justify-center shrink-0 mt-0.5">
                      <span className="text-white text-[10px] md:text-sm font-bold">✕</span>
                    </div>
                    <div>
                      <p className="font-heading text-xs md:text-sm font-medium text-black/60">Factory White-Label</p>
                      <p className="text-[11px] text-black/40 mt-1 hidden md:block leading-relaxed">Selected from a generic catalog. Zero innovation.</p>
                    </div>
                  </div>
                </div>
                <div className="p-4 md:p-6 bg-white group-hover:bg-[#F8F8FC] transition-colors">
                  <div className="flex items-start gap-1.5 md:gap-3">
                    <div className="w-4 h-4 md:w-6 md:h-6 rounded-full flex items-center justify-center shrink-0 mt-0.5" style={{ backgroundColor: '#505485' }}>
                      <Check className="w-2.5 h-2.5 md:w-3.5 md:h-3.5 text-white" strokeWidth={3} />
                    </div>
                    <div>
                      <p className="font-heading text-xs md:text-sm font-bold text-black">2-Year Custom Engineering</p>
                      <p className="text-[11px] text-black/60 mt-1 hidden md:block leading-relaxed">12+ prototypes developed, tested, and refined in-studio.</p>
                    </div>
                  </div>
                </div>
              </div>
              
              {/* Row 2: Structural Composition */}
              <div className="grid border-t border-black/10 group transition-colors duration-300" style={{ gridTemplateColumns: 'minmax(60px, 0.7fr) 1fr 1fr' }}>
                <div className="p-2 md:p-6 bg-[#FAFAFA] border-r border-black/10 flex items-center">
                  <p className="font-heading text-[10px] md:text-xs font-bold uppercase tracking-wider md:tracking-widest text-black">Structure</p>
                </div>
                <div className="p-4 md:p-6 border-r border-black/10 bg-white group-hover:bg-[#F8F8FC] transition-colors">
                  <div className="flex items-start gap-1.5 md:gap-3">
                    <div className="w-4 h-4 md:w-6 md:h-6 rounded-full bg-[#9B9BB0] flex items-center justify-center shrink-0 mt-0.5">
                      <span className="text-white text-[10px] md:text-sm font-bold">✕</span>
                    </div>
                    <div>
                      <p className="font-heading text-xs md:text-sm font-medium text-black/60">Single-Layer Nylon</p>
                      <p className="text-[11px] text-black/40 mt-1 hidden md:block leading-relaxed">Thin fabric offering cosmetic coverage only.</p>
                    </div>
                  </div>
                </div>
                <div className="p-4 md:p-6 bg-white group-hover:bg-[#F8F8FC] transition-colors">
                  <div className="flex items-start gap-1.5 md:gap-3">
                    <div className="w-4 h-4 md:w-6 md:h-6 rounded-full flex items-center justify-center shrink-0 mt-0.5" style={{ backgroundColor: '#505485' }}>
                      <Check className="w-2.5 h-2.5 md:w-3.5 md:h-3.5 text-white" strokeWidth={3} />
                    </div>
                    <div>
                      <p className="font-heading text-xs md:text-sm font-bold text-black">Dual-Layer System</p>
                      <p className="text-[11px] text-black/60 mt-1 hidden md:block leading-relaxed">Inner compression shell + Outer sculpting layer.</p>
                    </div>
                  </div>
                </div>
              </div>
              
              {/* Row 3: Alignment Guidance */}
              <div className="grid border-t border-black/10 group transition-colors duration-300" style={{ gridTemplateColumns: 'minmax(60px, 0.7fr) 1fr 1fr' }}>
                <div className="p-2 md:p-6 bg-[#FAFAFA] border-r border-black/10 flex items-center">
                  <p className="font-heading text-[10px] md:text-xs font-bold uppercase tracking-wider md:tracking-widest text-black">Alignment</p>
                </div>
                <div className="p-4 md:p-6 border-r border-black/10 bg-white group-hover:bg-[#F8F8FC] transition-colors">
                  <div className="flex items-start gap-1.5 md:gap-3">
                    <div className="w-4 h-4 md:w-6 md:h-6 rounded-full bg-[#9B9BB0] flex items-center justify-center shrink-0 mt-0.5">
                      <span className="text-white text-[10px] md:text-sm font-bold">✕</span>
                    </div>
                    <div>
                      <p className="font-heading text-xs md:text-sm font-medium text-black/60">Passive Elasticity</p>
                      <p className="text-[11px] text-black/40 mt-1 hidden md:block leading-relaxed">Relies entirely on your muscle force to maintain rotation.</p>
                    </div>
                  </div>
                </div>
                <div className="p-4 md:p-6 bg-white group-hover:bg-[#F8F8FC] transition-colors">
                  <div className="flex items-start gap-1.5 md:gap-3">
                    <div className="w-4 h-4 md:w-6 md:h-6 rounded-full flex items-center justify-center shrink-0 mt-0.5" style={{ backgroundColor: '#505485' }}>
                      <Check className="w-2.5 h-2.5 md:w-3.5 md:h-3.5 text-white" strokeWidth={3} />
                    </div>
                    <div>
                      <p className="font-heading text-xs md:text-sm font-bold text-black">3D Directional Cues</p>
                      <p className="text-[11px] text-black/60 mt-1 hidden md:block leading-relaxed">Silicone mapping guides turnout through glutes & knees.</p>
                    </div>
                  </div>
                </div>
              </div>
              
              {/* Row 4: Fit Profiling */}
              <div className="grid border-t border-black/10 group transition-colors duration-300" style={{ gridTemplateColumns: 'minmax(60px, 0.7fr) 1fr 1fr' }}>
                <div className="p-2 md:p-6 bg-[#FAFAFA] border-r border-black/10 flex items-center">
                  <p className="font-heading text-[10px] md:text-xs font-bold uppercase tracking-wider md:tracking-widest text-black">Fit</p>
                </div>
                <div className="p-4 md:p-6 border-r border-black/10 bg-white group-hover:bg-[#F8F8FC] transition-colors">
                  <div className="flex items-start gap-1.5 md:gap-3">
                    <div className="w-4 h-4 md:w-6 md:h-6 rounded-full bg-[#9B9BB0] flex items-center justify-center shrink-0 mt-0.5">
                      <span className="text-white text-[10px] md:text-sm font-bold">✕</span>
                    </div>
                    <div>
                      <p className="font-heading text-xs md:text-sm font-medium text-black/60">Universal Tube Sizing</p>
                      <p className="text-[11px] text-black/40 mt-1 hidden md:block leading-relaxed">One length fits all; prone to bagging or gaps.</p>
                    </div>
                  </div>
                </div>
                <div className="p-4 md:p-6 bg-white group-hover:bg-[#F8F8FC] transition-colors">
                  <div className="flex items-start gap-1.5 md:gap-3">
                    <div className="w-4 h-4 md:w-6 md:h-6 rounded-full flex items-center justify-center shrink-0 mt-0.5" style={{ backgroundColor: '#505485' }}>
                      <Check className="w-2.5 h-2.5 md:w-3.5 md:h-3.5 text-white" strokeWidth={3} />
                    </div>
                    <div>
                      <p className="font-heading text-xs md:text-sm font-bold text-black">Precision Fit Options</p>
                      <p className="text-[11px] text-black/60 mt-1 hidden md:block leading-relaxed">Available in Standard & Petite for tailored inseam sculpting.</p>
                    </div>
                  </div>
                </div>
              </div>
              
              {/* Row 5: Finish & Feel */}
              <div className="grid border-t border-black/10 group transition-colors duration-300" style={{ gridTemplateColumns: 'minmax(60px, 0.7fr) 1fr 1fr' }}>
                <div className="p-2 md:p-6 bg-[#FAFAFA] border-r border-black/10 flex items-center">
                  <p className="font-heading text-[10px] md:text-xs font-bold uppercase tracking-wider md:tracking-widest text-black">Finish</p>
                </div>
                <div className="p-4 md:p-6 border-r border-black/10 bg-white group-hover:bg-[#F8F8FC] transition-colors">
                  <div className="flex items-start gap-1.5 md:gap-3">
                    <div className="w-4 h-4 md:w-6 md:h-6 rounded-full bg-[#9B9BB0] flex items-center justify-center shrink-0 mt-0.5">
                      <span className="text-white text-[10px] md:text-sm font-bold">✕</span>
                    </div>
                    <div>
                      <p className="font-heading text-xs md:text-sm font-medium text-black/60">High-Friction Synthetic</p>
                      <p className="text-[11px] text-black/40 mt-1 hidden md:block leading-relaxed">Often feels dry or scratchy against the skin.</p>
                    </div>
                  </div>
                </div>
                <div className="p-4 md:p-6 bg-white group-hover:bg-[#F8F8FC] transition-colors">
                  <div className="flex items-start gap-1.5 md:gap-3">
                    <div className="w-4 h-4 md:w-6 md:h-6 rounded-full flex items-center justify-center shrink-0 mt-0.5" style={{ backgroundColor: '#505485' }}>
                      <Check className="w-2.5 h-2.5 md:w-3.5 md:h-3.5 text-white" strokeWidth={3} />
                    </div>
                    <div>
                      <p className="font-heading text-xs md:text-sm font-bold text-black">Silky Premium Finish</p>
                      <p className="text-[11px] text-black/60 mt-1 hidden md:block leading-relaxed">Ultra-smooth, second-skin glide with a sophisticated glow.</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Experience the Difference - Material Science Section */}
      <section 
        className="relative py-20 md:py-28 overflow-hidden"
        style={{ background: 'radial-gradient(ellipse at center 65%, #555C80 0%, #101010 70%)' }}
        data-testid="experience-difference-section"
      >
        <div className="relative z-10 max-w-5xl mx-auto px-8">
          {/* Headline */}
          <div className="text-center mb-12">
            <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold uppercase tracking-tight text-white mb-4">
              Feel The <span style={{ fontFamily: '"Perfectly Nineties", serif', fontStyle: 'italic', fontWeight: 300, textTransform: 'lowercase', fontSize: '1.1em' }}>Difference</span>
            </h2>
            <p className="text-white/70 font-body max-w-2xl mx-auto text-sm md:text-base leading-relaxed">
              Backalast's custom dual-compression shell supports you through every moment.
            </p>
          </div>

          {/* Dual Lens Layout */}
          <div className="flex flex-col md:flex-row items-center justify-center gap-10 md:gap-8">
            {/* Lens A - Inner Core */}
            <div className="flex flex-col md:flex-row items-center gap-4 md:gap-6 group cursor-pointer">
              <div className="text-right hidden md:block transition-all duration-300 group-hover:scale-105 origin-right">
                <p className="font-heading text-sm font-bold uppercase tracking-widest text-white mb-1">Inner Core</p>
                <p className="text-white/60 text-sm max-w-[180px] transition-all duration-300 group-hover:text-white/80">Sweat-wicking grip layer that locks to the skin without stickiness.</p>
              </div>
              <div className="text-center md:hidden mb-2">
                <p className="font-heading text-sm font-bold uppercase tracking-widest text-white mb-1">Inner Core</p>
                <p className="text-white/60 text-sm">Sweat-wicking grip layer.</p>
              </div>
              <div className="relative">
                <div className="w-64 h-44 md:w-40 md:h-28 lg:w-56 lg:h-36 rounded-[10px] border border-white/80 overflow-hidden shadow-[0_0_30px_rgba(255,255,255,0.2)] transition-all duration-300 ease-out group-hover:scale-110 group-hover:shadow-[0_0_50px_rgba(255,255,255,0.4)]">
                  <img 
                    src={innerCoreImage}
                    alt="Inner core fabric detail"
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                  />
                </div>
              </div>
            </div>

            {/* Lens B - Outer Shell */}
            <div className="flex flex-col md:flex-row items-center gap-4 md:gap-6 group cursor-pointer">
              <div className="text-center md:hidden mb-2">
                <p className="font-heading text-sm font-bold uppercase tracking-widest text-white mb-1">Outer Shell</p>
                <p className="text-white/60 text-sm">Matte compression shield.</p>
              </div>
              <div className="relative">
                <div className="w-64 h-44 md:w-40 md:h-28 lg:w-56 lg:h-36 rounded-[10px] border border-white/80 overflow-hidden shadow-[0_0_30px_rgba(255,255,255,0.2)] transition-all duration-300 ease-out group-hover:scale-110 group-hover:shadow-[0_0_50px_rgba(255,255,255,0.4)]">
                  <img 
                    src={outerShellImage}
                    alt="Outer shell fabric detail"
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                  />
                </div>
              </div>
              <div className="text-left hidden md:block transition-all duration-300 group-hover:scale-105 origin-left">
                <p className="font-heading text-sm font-bold uppercase tracking-widest text-white mb-1">Outer Shell</p>
                <p className="text-white/60 text-sm max-w-[180px] transition-all duration-300 group-hover:text-white/80">Matte-finish compression shield with sophisticated low-luster glow.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section 
        className="py-20 md:py-32 bg-[#F6F6FA]"
        data-testid="fit-calculator-section"
      >
        <div className="max-w-5xl mx-auto px-8">
          <h2 className="font-heading text-3xl md:text-4xl font-bold uppercase mb-4 tracking-tight text-center">
            Find <span style={{ fontFamily: '"Perfectly Nineties", serif', fontStyle: 'italic', fontWeight: 300, textTransform: 'lowercase', fontSize: '1.1em' }}>your</span> Fit
          </h2>
          <p className="text-black/60 font-body mb-8 text-center">
            Use the calculator or chart below to determine your fit.
          </p>

          <div className="flex justify-center mb-8">
            <div className="inline-flex bg-white border border-black/10 shadow-[0_2px_20px_-5px_rgba(0,0,0,0.1)]" data-testid="unit-toggle">
              <button
                onClick={() => setUnit("cm")}
                className={`px-6 py-3 uppercase tracking-widest text-xs font-semibold font-heading transition-colors ${
                  unit === "cm" ? "bg-black text-white" : "bg-white text-black hover:bg-black/5"
                }`}
                data-testid="button-unit-cm"
              >
                Centimeter
              </button>
              <button
                onClick={() => setUnit("inch")}
                className={`px-6 py-3 uppercase tracking-widest text-xs font-semibold font-heading transition-colors ${
                  unit === "inch" ? "bg-black text-white" : "bg-white text-black hover:bg-black/5"
                }`}
                data-testid="button-unit-inch"
              >
                Inch
              </button>
            </div>
          </div>

          <div className="relative">
            {/* Subtle glow behind */}
            <div className="absolute -inset-4 md:-inset-8 bg-gradient-to-b from-black/5 via-transparent to-black/5 rounded-sm blur-2xl opacity-50" />
            
            <div className="relative grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-0">
              <div className="bg-white border border-black/10 p-8 shadow-[0_4px_60px_-15px_rgba(0,0,0,0.25)] lg:border-r-0">
                <h3 className="font-heading text-sm font-bold uppercase tracking-widest mb-6 pb-4 border-b border-black/10 text-black/80">
                  Size Calculator
                </h3>
              
              <div className="grid grid-cols-3 gap-4 mb-6">
                <div>
                  <label className="block text-xs uppercase tracking-widest font-semibold h-5 font-heading text-black/70">
                    Height ({unit})
                  </label>
                  <input
                    type="number"
                    value={height}
                    onChange={(e) => setHeight(e.target.value)}
                    placeholder={unit === "cm" ? "168" : "66"}
                    className="w-full bg-transparent border-b border-black/20 py-3 text-lg focus:outline-none focus:border-black/50 transition-colors font-body mt-2"
                    data-testid="input-height"
                  />
                </div>
                <div>
                  <label className="block text-xs uppercase tracking-widest font-semibold h-5 font-heading text-black/70">
                    Waist ({unit})
                  </label>
                  <input
                    type="number"
                    value={waist}
                    onChange={(e) => setWaist(e.target.value)}
                    placeholder={unit === "cm" ? "70" : "28"}
                    className="w-full bg-transparent border-b border-black/20 py-3 text-lg focus:outline-none focus:border-black/50 transition-colors font-body mt-2"
                    data-testid="input-waist"
                  />
                </div>
                <div>
                  <label className="block text-xs uppercase tracking-widest font-semibold h-5 font-heading text-black/70">
                    Hip ({unit})
                  </label>
                  <input
                    type="number"
                    value={hip}
                    onChange={(e) => setHip(e.target.value)}
                    placeholder={unit === "cm" ? "95" : "38"}
                    className="w-full bg-transparent border-b border-black/20 py-3 text-lg focus:outline-none focus:border-black/50 transition-colors font-body mt-2"
                    data-testid="input-hip"
                  />
                </div>
              </div>

              <button
                onClick={calculateSize}
                className="w-full bg-black text-white border border-black px-8 py-4 uppercase tracking-widest text-sm font-semibold hover:bg-white hover:text-black transition-colors duration-300"
                data-testid="button-calculate"
              >
                Calculate Size
              </button>

              <AnimatePresence mode="wait">
                {calcError && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="mt-6 p-4 border border-black/10 bg-[#FAFAFA] text-center"
                    data-testid="calc-error"
                  >
                    <p className="text-sm font-body text-black/70">{calcError}</p>
                  </motion.div>
                )}

                {sizeResult && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="mt-6 p-6 border border-black/10 bg-[#FAFAFA] text-center shadow-[0_2px_20px_-5px_rgba(0,0,0,0.1)]"
                    data-testid="calc-result"
                  >
                    <p className="text-sm font-body text-black/60 mb-2">We recommend:</p>
                    <p className="font-heading text-3xl font-bold uppercase tracking-tight" data-testid="text-recommended-size">
                      {sizeResult.size}
                    </p>
                    <p className="text-sm font-body text-black/70 mt-1">
                      US {sizeResult.us} / UK {sizeResult.uk}
                    </p>
                    <p className="text-sm font-body text-black/60 mt-2">
                      in <span className="font-semibold">{sizeResult.fitType}</span>
                    </p>
                    <div className="flex items-center justify-center gap-2 mt-4 text-black/60">
                      <Check className="w-4 h-4" />
                      <span className="text-xs font-body uppercase tracking-widest">Perfect fit guaranteed</span>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              <p className="text-xs text-black/50 font-body mt-4 italic">
                *We use your height to recommend Standard or Petite fit.
              </p>
            </div>

              <div className="bg-white border border-black/10 p-8 shadow-[0_4px_60px_-15px_rgba(0,0,0,0.25)]">
                {/* Desktop size chart - always visible */}
                <div className="hidden lg:block">
                  <h3 className="font-heading text-sm font-bold uppercase tracking-widest mb-6 pb-4 border-b border-black/10 text-black/80">
                    Size Chart
                  </h3>

                  <div className="mb-6 space-y-2">
                    <p className="text-sm font-body text-black/70">
                      <span className="font-semibold text-black">Standard Fit:</span> Best for heights 166cm (5'5") and above.
                    </p>
                    <p className="text-sm font-body text-black/70">
                      <span className="font-semibold text-black">Petite Fit:</span> Best for heights under 166cm (5'5"). Features a shorter inseam.
                    </p>
                  </div>

                  <div className="overflow-x-auto border border-black/10">
                    <table className="w-full text-sm" data-testid="size-chart-table">
                      <thead>
                        <tr className="border-b border-black/10 bg-[#9B9BB0]">
                          <th className="text-left py-3 px-4 font-heading text-xs uppercase tracking-widest text-white">Size</th>
                          <th className="text-left py-3 px-4 font-heading text-xs uppercase tracking-widest text-white">US</th>
                          <th className="text-left py-3 px-4 font-heading text-xs uppercase tracking-widest text-white">UK/AU</th>
                          <th className="text-left py-3 px-4 font-heading text-xs uppercase tracking-widest text-white">Waist ({unit})</th>
                          <th className="text-left py-3 px-4 font-heading text-xs uppercase tracking-widest text-white">Hip ({unit})</th>
                        </tr>
                      </thead>
                      <tbody>
                        {sizeChartData.map((row, index) => (
                          <tr 
                            key={row.size} 
                            className={`${index % 2 === 0 ? "bg-white" : "bg-[#F8F8FC]"} hover:bg-[#F3F3F8] transition-colors`}
                            data-testid={`size-row-${row.size}`}
                          >
                            <td className="py-3 px-4 font-semibold border-r border-black/5">
                              {row.size}{row.note && <span className="text-black/50">*</span>}
                            </td>
                            <td className="py-3 px-4 text-black/70">{row.us}</td>
                            <td className="py-3 px-4 text-black/70">{row.uk}</td>
                            <td className="py-3 px-4 text-black/70">{formatRange(row.waistMin, row.waistMax)}</td>
                            <td className="py-3 px-4 text-black/70">{formatRange(row.hipMin, row.hipMax)}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                  <p className="text-xs text-black/50 font-body mt-4 italic">
                    *Size XXS is only available in Standard Fit.
                  </p>
                </div>
              
              {/* Mobile size chart accordion */}
                <div className="lg:hidden">
                  <button
                    onClick={() => setSizeChartOpen(!sizeChartOpen)}
                    className="w-full flex items-center justify-between py-4 border-b border-black/10"
                    data-testid="size-chart-accordion-toggle"
                  >
                    <h3 className="font-heading text-sm font-bold uppercase tracking-widest text-black/80">
                      Size Chart
                    </h3>
                    <div className="w-8 h-8 border border-black/20 flex items-center justify-center">
                      {sizeChartOpen ? <Minus className="w-4 h-4 text-black/60" /> : <Plus className="w-4 h-4 text-black/60" />}
                    </div>
                  </button>
                
                <AnimatePresence>
                    {sizeChartOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3 }}
                        className="overflow-hidden"
                      >
                        <div className="py-4">
                          <div className="mb-4 space-y-2">
                            <p className="text-xs font-body text-black/70">
                              <span className="font-semibold text-black">Standard:</span> 166cm+ (5'5"+)
                            </p>
                            <p className="text-xs font-body text-black/70">
                              <span className="font-semibold text-black">Petite:</span> Under 166cm (5'5")
                            </p>
                          </div>
                          
                          <div className="overflow-x-auto -mx-4 px-4 border border-black/10">
                            <table className="w-full text-xs" data-testid="size-chart-table-mobile">
                              <thead>
                                <tr className="border-b border-black/10 bg-[#9B9BB0]">
                                  <th className="text-left py-2 px-2 font-heading uppercase tracking-wider text-white">Size</th>
                                  <th className="text-left py-2 px-2 font-heading uppercase tracking-wider text-white">US</th>
                                  <th className="text-left py-2 px-2 font-heading uppercase tracking-wider text-white">UK</th>
                                  <th className="text-left py-2 px-2 font-heading uppercase tracking-wider text-white">Waist</th>
                                  <th className="text-left py-2 pl-2 font-heading uppercase tracking-wider text-white">Hip</th>
                                </tr>
                              </thead>
                              <tbody>
                                {sizeChartData.map((row, index) => (
                                  <tr 
                                    key={row.size} 
                                    className={index % 2 === 0 ? "bg-white" : "bg-[#F8F8FC]"}
                                  >
                                    <td className="py-2 px-2 font-semibold border-r border-black/5">
                                      {row.size}{row.note && <span className="text-black/50">*</span>}
                                    </td>
                                    <td className="py-2 px-2 text-black/70">{row.us}</td>
                                    <td className="py-2 px-2 text-black/70">{row.uk}</td>
                                    <td className="py-2 px-2 whitespace-nowrap text-black/70">{formatRange(row.waistMin, row.waistMax)}</td>
                                    <td className="py-2 pl-2 whitespace-nowrap text-black/70">{formatRange(row.hipMin, row.hipMax)}</td>
                                  </tr>
                                ))}
                              </tbody>
                            </table>
                          </div>
                          <p className="text-xs text-black/50 font-body mt-3 italic">
                            *XXS: Standard Fit only. Units: {unit}
                          </p>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section 
        className="py-20 md:py-32 bg-white"
        data-testid="visual-proof-section"
      >
        <div className="max-w-6xl mx-auto px-4 md:px-8 relative z-10">
          <h2 className="font-heading text-2xl md:text-4xl font-bold uppercase text-center mb-8 md:mb-16 tracking-tight">
            Support in <span style={{ fontFamily: '"Perfectly Nineties", serif', fontStyle: 'italic', fontWeight: 300, textTransform: 'lowercase', fontSize: '1.1em' }}>every</span> Move
          </h2>
          
          {/* Desktop grid */}
          <div className="hidden md:grid md:grid-cols-3 gap-8">
            {[
              { img: proofHipStability, title: "Hip Stability" },
              { img: proofKneeSupport, title: "Knee Support" },
              { img: proofGluteEngagement, title: "Glute Engagement" }
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                viewport={{ once: true }}
                className="group"
                data-testid={`visual-proof-${index + 1}`}
              >
                <div className="relative overflow-hidden border border-black aspect-[3/4]">
                  <img 
                    src={item.img}
                    alt={item.title}
                    className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <h3 className="font-heading text-lg font-bold uppercase tracking-widest mt-4 text-center">
                  {item.title}
                </h3>
              </motion.div>
            ))}
          </div>
          
          {/* Mobile carousel */}
          <div className="md:hidden">
            <div className="overflow-hidden" ref={proofCarouselRef}>
              <div className="flex">
                {[
                  { img: proofHipStability, title: "Hip Stability" },
                  { img: proofKneeSupport, title: "Knee Support" },
                  { img: proofGluteEngagement, title: "Glute Engagement" }
                ].map((item, index) => (
                  <div key={index} className="flex-[0_0_85%] min-w-0 mr-4 first:ml-4">
                    <div className="relative overflow-hidden border border-black aspect-[3/4]">
                      <img 
                        src={item.img}
                        alt={item.title}
                        className="w-full h-full object-cover object-center"
                      />
                    </div>
                    <h3 className="font-heading text-base font-bold uppercase tracking-widest mt-4 text-center">
                      {item.title}
                    </h3>
                  </div>
                ))}
              </div>
            </div>
            {/* Carousel dots */}
            <div className="flex justify-center gap-2 mt-6">
              {[0, 1, 2].map((index) => (
                <button
                  key={index}
                  onClick={() => proofCarouselApi?.scrollTo(index)}
                  className={`w-2 h-2 transition-all duration-300 ${proofCurrentIndex === index ? 'bg-black w-6' : 'bg-black/30'}`}
                  aria-label={`Go to slide ${index + 1}`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>
      <section 
        className="bg-[#F6F6FA] py-20 md:py-32 relative overflow-hidden"
        data-testid="timeline-section"
      >
        <img 
          src={figureBlack}
          alt=""
          className="absolute -left-20 top-1/2 -translate-y-1/2 h-[400px] opacity-[0.03] pointer-events-none"
          aria-hidden="true"
        />
        <div className="max-w-7xl mx-auto px-4 relative z-10">
          <h2 className="font-heading text-2xl md:text-4xl font-bold uppercase text-center mb-2 md:mb-4 tracking-tight">
            The Pre-Order <span style={{ fontFamily: '"Perfectly Nineties", serif', fontStyle: 'italic', fontWeight: 300, textTransform: 'lowercase', fontSize: '1.1em' }}>Process</span>
          </h2>
          <p className="text-center text-black/60 font-body mb-8 md:mb-16 text-sm md:text-base">3 easy steps to secure your Turnout Tights</p>
          
          {/* Desktop grid */}
          <div className="hidden md:grid md:grid-cols-3 gap-6 md:gap-12 relative">
            {[
              { icon: CalendarCheck, title: "RESERVE", desc: "Secure your pair with a 50% deposit. Priority access guaranteed.", detail: "Step 1" },
              { icon: Package, title: "CRAFTED", desc: "Your order is taken and preferred sizing is reserved as part of the production run. You'll be notified when your pre-order is fulfilled and dispatched.", detail: "Step 2" },
              { icon: Truck, title: "DELIVERED", desc: "Delivered by our trusted worldwide fulfilment network. Pay the remaining balance when your order is fulfilled from the warehouse.", detail: "Step 3" }
            ].map((item, index) => (
              <div 
                key={index} 
                className="relative text-center px-6 py-10 group cursor-pointer transition-all duration-300 hover:bg-black/[0.02]"
                data-testid={`timeline-step-${index + 1}`}
              >
                {index < 2 && (
                  <div className="hidden md:block absolute -right-6 top-1/2 -translate-y-1/2 w-px h-32 bg-black/20" />
                )}
                <span className="text-xs font-heading uppercase tracking-widest text-black/40 mb-4 block">
                  {item.detail}
                </span>
                <div className="w-16 h-16 mx-auto mb-6 border border-black/10 bg-white flex items-center justify-center transition-all duration-300 shadow-[0_4px_20px_-5px_rgba(0,0,0,0.1)] group-hover:bg-[#505485] group-hover:text-white group-hover:border-[#505485]">
                  <item.icon className="w-7 h-7 text-[#505485] group-hover:text-white transition-colors" strokeWidth={1.5} />
                </div>
                <h3 className="font-heading text-lg font-bold uppercase tracking-widest mb-3">
                  {item.title}
                </h3>
                <p className="text-sm text-black/60 font-body leading-relaxed max-w-xs mx-auto">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
          
          {/* Mobile carousel */}
          <div className="md:hidden">
            <div className="overflow-hidden" ref={stepsCarouselRef}>
              <div className="flex">
                {[
                  { icon: CalendarCheck, title: "RESERVE", desc: "Secure your pair with a 50% deposit. Priority access guaranteed.", detail: "Step 1" },
                  { icon: Package, title: "CRAFTED", desc: "Your order is taken and preferred sizing is reserved as part of the production run. You'll be notified when fulfilled.", detail: "Step 2" },
                  { icon: Truck, title: "DELIVERED", desc: "Delivered by our trusted worldwide fulfilment network. Pay remaining balance when fulfilled.", detail: "Step 3" }
                ].map((item, index) => (
                  <div key={index} className="flex-[0_0_85%] min-w-0 mr-4 first:ml-4 text-center py-6">
                    <span className="text-xs font-heading uppercase tracking-widest text-black/40 mb-4 block">
                      {item.detail}
                    </span>
                    <div className="w-14 h-14 mx-auto mb-4 border border-black/10 bg-white flex items-center justify-center shadow-[0_4px_20px_-5px_rgba(0,0,0,0.1)]">
                      <item.icon className="w-6 h-6 text-[#505485]" strokeWidth={1.5} />
                    </div>
                    <h3 className="font-heading text-base font-bold uppercase tracking-widest mb-3">
                      {item.title}
                    </h3>
                    <p className="text-sm text-black/60 font-body leading-relaxed px-4">
                      {item.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>
            {/* Carousel dots */}
            <div className="flex justify-center gap-2 mt-4">
              {[0, 1, 2].map((index) => (
                <button
                  key={index}
                  onClick={() => stepsCarouselApi?.scrollTo(index)}
                  className={`w-2 h-2 transition-all duration-300 ${stepsCurrentIndex === index ? 'bg-black w-6' : 'bg-black/30'}`}
                  aria-label={`Go to step ${index + 1}`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>
      <section 
        className="py-20 md:py-32 bg-black text-white relative overflow-hidden"
        data-testid="brand-authority-section"
      >
        <img 
          src={figureBlack}
          alt=""
          className="absolute -right-32 bottom-0 h-[500px] opacity-[0.03] pointer-events-none"
          aria-hidden="true"
        />
        <div className="max-w-6xl mx-auto px-8 relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div className="relative">
              <img 
                src={jacketImage}
                alt="Backalast Jacket"
                className="w-full"
                data-testid="img-jacket"
              />
            </div>
            
            <div className="text-center">
              <img 
                src={logoWhite}
                alt="Backalast"
                className="h-16 md:h-20 mb-8 mx-auto"
                data-testid="logo-brand-section"
              />
              <h2 className="font-heading text-3xl md:text-4xl font-bold uppercase mb-6 tracking-tight leading-tight">
                Built on the <span style={{ fontFamily: '"Perfectly Nineties", serif', fontStyle: 'italic', fontWeight: 300, textTransform: 'lowercase', fontSize: '1.1em' }}>Legacy</span> of the Backalast Jacket
              </h2>
              <p className="text-white/70 font-body leading-relaxed mb-8">We spent four years perfecting the Backalast Jacket, proving that the right compression can transform a dancer's posture. Now, we've brought that expertise to your legs. By applying the same rigorous R&D principles, we've created the Turnout Tights, designed to activate and support your lower body with the same precision we brought to your upper body.</p>
              <a 
                href="#"
                className="inline-block border-b-2 border-white uppercase tracking-widest text-sm font-semibold font-heading hover:border-white/50 transition-colors"
                data-testid="link-explore-collection"
              >
                Explore Full Collection
              </a>
            </div>
          </div>
        </div>
      </section>
      <p className="text-center text-xs uppercase tracking-widest text-black/40 font-heading pt-6 pb-2 bg-white">
          Trusted by Global Leaders & Institutions
        </p>
      <section 
        className="py-4 bg-white overflow-hidden"
        data-testid="partners-marquee-section"
      >
        <div className="relative">
          <div className="absolute left-0 top-0 bottom-0 w-20 bg-gradient-to-r from-white to-transparent z-10 pointer-events-none" />
          <div className="absolute right-0 top-0 bottom-0 w-20 bg-gradient-to-l from-white to-transparent z-10 pointer-events-none" />
          <div className="flex animate-marquee">
            {[...Array(2)].map((_, setIndex) => (
              <div key={setIndex} className="flex items-center gap-16 md:gap-24 shrink-0 mr-16 md:mr-24">
                <img src={logoPBT} alt="PBT" className="h-24 md:h-28 object-contain" />
                <img src={logoPBTChinese} alt="PBT Chinese Dance" className="h-24 md:h-28 object-contain" />
                <img src={logoPCT} alt="PCT" className="h-24 md:h-28 object-contain" />
                <img src={logoYAGP} alt="Youth America Grand Prix" className="h-24 md:h-28 object-contain" />
                <img src={logoSydney} alt="University of Sydney" className="h-20 md:h-24 object-contain" />
                <img src={logoIADMS} alt="IADMS" className="h-20 md:h-24 object-contain" />
                <img src={logoMissouri} alt="Missouri State University" className="h-20 md:h-24 object-contain" />
                <img src={logoMacquarie} alt="Macquarie University" className="h-20 md:h-24 object-contain" />
                <img src={logoBloch} alt="Bloch" className="h-14 md:h-16 object-contain" />
              </div>
            ))}
          </div>
        </div>
      </section>
      <section 
        className="py-20 md:py-32 bg-[#1a1a1a] text-white text-center relative overflow-hidden"
        data-testid="guarantee-section"
      >
        <div 
          className="absolute -inset-1/2 opacity-[0.08] pointer-events-none rotate-45"
          aria-hidden="true"
          style={{
            backgroundImage: `url(${figureWhite})`,
            backgroundSize: '8px',
            backgroundRepeat: 'repeat',
            width: '200%',
            height: '200%',
          }}
        />
        <div className="max-w-3xl mx-auto px-8 relative z-10">
          <h2 className="font-heading text-3xl md:text-5xl font-bold uppercase mb-6 tracking-tight">
            30-Day <span style={{ fontFamily: '"Perfectly Nineties", serif', fontStyle: 'italic', fontWeight: 300, textTransform: 'lowercase', fontSize: '1.1em' }}>Risk-Free</span> Trial
          </h2>
          <p className="text-white/70 font-body leading-relaxed mb-4 text-base">
            We're confident you'll love the Backalast Turnout Tights. Try them in class, feel the difference in your turnout, and experience the support for yourself. If they're not right for you, return them within 30 days for a full refund.
          </p>
          <p className="text-white/50 font-body text-sm">
            Customer is responsible for return shipping. Please review our FAQ and Returns Policy for full terms and conditions.
          </p>
          <div className="grid grid-cols-3 gap-4 md:gap-8 mt-12 max-w-lg mx-auto">
            <div className="text-center group cursor-pointer">
              <div className="w-14 h-14 border border-white flex items-center justify-center mx-auto mb-4 transition-all duration-300 group-hover:bg-white group-hover:shadow-lg">
                <RotateCcw className="w-6 h-6 transition-colors duration-300 group-hover:text-[#505485]" strokeWidth={1.5} />
              </div>
              <p className="text-xs uppercase tracking-widest font-heading">Easy Returns</p>
            </div>
            <div className="text-center group cursor-pointer">
              <div className="w-14 h-14 border border-white flex items-center justify-center mx-auto mb-4 transition-all duration-300 group-hover:bg-white group-hover:shadow-lg">
                <Shield className="w-6 h-6 transition-colors duration-300 group-hover:text-[#505485]" strokeWidth={1.5} />
              </div>
              <p className="text-xs uppercase tracking-widest font-heading">Full Refund</p>
            </div>
            <div className="text-center group cursor-pointer">
              <div className="w-14 h-14 border border-white flex items-center justify-center mx-auto mb-4 transition-all duration-300 group-hover:bg-white group-hover:shadow-lg">
                <Sparkles className="w-6 h-6 transition-colors duration-300 group-hover:text-[#505485]" strokeWidth={1.5} />
              </div>
              <p className="text-xs uppercase tracking-widest font-heading">No Risk</p>
            </div>
          </div>
        </div>
        
        <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-b from-transparent to-[#0a0a0a] pointer-events-none" />
      </section>
      <section 
        className="py-12 md:py-20 bg-[#0a0a0a] text-white"
        data-testid="faq-section"
      >
        <div className="max-w-4xl mx-auto px-8">
          <img 
            src={logoWhite}
            alt="Backalast"
            className="h-8 md:h-10 mx-auto mb-8"
            data-testid="logo-faq-section"
          />
          <h2 className="font-heading text-3xl md:text-4xl font-bold uppercase text-center mb-16 tracking-tight">
            Frequently <span style={{ fontFamily: '"Perfectly Nineties", serif', fontStyle: 'italic', fontWeight: 300, textTransform: 'lowercase', fontSize: '1.1em' }}>Asked</span> Questions
          </h2>
          
          <div className="mb-12">
            <h3 className="font-heading text-sm uppercase tracking-widest text-white/50 mb-6">
              Product & Benefits
            </h3>
            <div className="border-t border-white/20">
              {[
                {
                  q: "What are the Backalast Turnout Tights?",
                  a: "The Backalast Turnout Tights are a world-first compression garment designed to aid ballet technique. Unlike standard tights, they feature a dual-layer compression system that provides tactile feedback to your glutes and hamstrings. This design helps you \"find\" and hold your turnout muscles, stabilizes the leg to prevent rolling in, and supports active recovery."
                },
                {
                  q: "How do the tights help with turnout?",
                  a: "The tights don't \"force\" your legs into position—they teach your body to do it. The targeted compression panels create a sensory connection (proprioception) with your rotation muscles. This heightens your awareness of your alignment, encouraging you to engage your external rotators and maintain sustained turnout throughout your class."
                },
                {
                  q: "How quickly will I see results?",
                  a: "You will feel the feedback immediately. As soon as you put them on, the compression creates an awareness of your leg alignment. With consistent wear during class, this builds muscle memory, helping you maintain better turnout even when you aren't wearing the tights."
                }
              ].map((item, index) => (
                <div 
                  key={`product-${index}`}
                  className="border-b border-white/20"
                  data-testid={`faq-product-${index}`}
                >
                  <button
                    onClick={() => setOpenAccordion(openAccordion === `product-${index}` ? null : `product-${index}`)}
                    className="w-full flex items-center justify-between py-5 text-left hover:bg-white/5 transition-colors cursor-pointer"
                    data-testid={`button-faq-product-${index}`}
                  >
                    <span className="font-heading font-semibold text-base pr-8">
                      {item.q}
                    </span>
                    <span className="text-2xl font-light shrink-0 w-6 h-6 flex items-center justify-center">
                      {openAccordion === `product-${index}` ? "−" : "+"}
                    </span>
                  </button>
                  <AnimatePresence>
                    {openAccordion === `product-${index}` && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3 }}
                        className="overflow-hidden"
                      >
                        <p className="pb-6 text-white/70 font-body leading-relaxed pr-12">
                          {item.a}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ))}
            </div>
          </div>

          <div className="mb-12">
            <h3 className="font-heading text-sm uppercase tracking-widest text-white/50 mb-6">
              Fit & Wear
            </h3>
            <div className="border-t border-white/20">
              {[
                {
                  q: "The tights feel really tight. Do I have the wrong size?",
                  a: "These are compression tights, so they are designed to fit much more snugly than traditional ballet tights. A proper fit should take a little effort to pull on—this indicates the compression zones are active and sitting correctly against your muscles. If they are painful or restrict your circulation, you may need a larger size."
                },
                {
                  q: "How long should I wear them?",
                  a: "We recommend starting with one class (1–1.5 hours) to allow your body to adjust to the sensory feedback and compression. As you get used to the support, you can wear them for full days of training."
                },
                {
                  q: "Will the compression lines show on stage?",
                  a: "The tights feature a subtle, low-profile design. While they are perfect for class, rehearsals, and workshops, some strict classical examinations or performances may require traditional pink/black tights. We recommend checking with your artistic director for stage use."
                }
              ].map((item, index) => (
                <div 
                  key={`fit-${index}`}
                  className="border-b border-white/20"
                  data-testid={`faq-fit-${index}`}
                >
                  <button
                    onClick={() => setOpenAccordion(openAccordion === `fit-${index}` ? null : `fit-${index}`)}
                    className="w-full flex items-center justify-between py-5 text-left hover:bg-white/5 transition-colors cursor-pointer"
                    data-testid={`button-faq-fit-${index}`}
                  >
                    <span className="font-heading font-semibold text-base pr-8">
                      {item.q}
                    </span>
                    <span className="text-2xl font-light shrink-0 w-6 h-6 flex items-center justify-center">
                      {openAccordion === `fit-${index}` ? "−" : "+"}
                    </span>
                  </button>
                  <AnimatePresence>
                    {openAccordion === `fit-${index}` && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3 }}
                        className="overflow-hidden"
                      >
                        <p className="pb-6 text-white/70 font-body leading-relaxed pr-12">
                          {item.a}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h3 className="font-heading text-sm uppercase tracking-widest text-white/50 mb-6">
              Care & Policy
            </h3>
            <div className="border-t border-white/20">
              {[
                {
                  q: "How do I care for my Turnout Tights?",
                  a: "Machine wash on a cold, gentle cycle and lay flat to dry. Do not bleach, use fabric softeners, or tumble dry, as high heat can damage the compression fibres and silicone detailing."
                },
                {
                  q: "What is the return policy?",
                  a: "We offer a 30-day risk-free trial. You have 30 calendar days from the date of delivery to try the Backalast Turnout Tights. If it's not right for you, you may return it for a full refund or exchange, provided the tags are attached and the garment is unwashed, undamaged, and free of any marks, odours, or signs of wear."
                }
              ].map((item, index) => (
                <div 
                  key={`care-${index}`}
                  className="border-b border-white/20"
                  data-testid={`faq-care-${index}`}
                >
                  <button
                    onClick={() => setOpenAccordion(openAccordion === `care-${index}` ? null : `care-${index}`)}
                    className="w-full flex items-center justify-between py-5 text-left hover:bg-white/5 transition-colors cursor-pointer"
                    data-testid={`button-faq-care-${index}`}
                  >
                    <span className="font-heading font-semibold text-base pr-8">
                      {item.q}
                    </span>
                    <span className="text-2xl font-light shrink-0 w-6 h-6 flex items-center justify-center">
                      {openAccordion === `care-${index}` ? "−" : "+"}
                    </span>
                  </button>
                  <AnimatePresence>
                    {openAccordion === `care-${index}` && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3 }}
                        className="overflow-hidden"
                      >
                        <p className="pb-6 text-white/70 font-body leading-relaxed pr-12">
                          {item.a}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
      <div className="h-24 md:h-20" />
      <div 
        className="fixed bottom-0 left-0 right-0 z-50 bg-white border-t-2 border-black"
        data-testid="sticky-buy-bar"
      >
        <div className="max-w-6xl mx-auto px-8 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <img 
              src={figureBlack}
              alt=""
              className="h-10 hidden md:block"
              aria-hidden="true"
            />
            <div>
              <p className="font-heading text-xl md:text-2xl font-bold">$119 AUD</p>
              <p className="text-xs text-black/60 uppercase tracking-widest font-body">
                50% Deposit Today
              </p>
            </div>
          </div>
          
          <button 
            className="bg-black text-white border border-black px-6 md:px-8 py-3 md:py-4 uppercase tracking-widest text-xs md:text-sm font-semibold hover:bg-white hover:text-black transition-colors duration-300"
            data-testid="button-secure-preorder"
          >
            Secure Pre-Order
          </button>
        </div>
      </div>
    </div>
  );
}
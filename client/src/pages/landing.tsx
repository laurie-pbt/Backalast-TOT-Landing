import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, Check } from "lucide-react";

import logoWhite from "@assets/Backalast_Logo_WHITE_1767909619909.png";
import logoBlack from "@assets/logo_backalast_1767909619910.png";
import figureWhite from "@assets/Backalast_Figure_Only_White_1767909619909.png";
import figureBlack from "@assets/Backalast_Figure_Only_1767909619909.png";
import heroBanner from "@assets/3_16x9_1767909726386.png";

export default function Landing() {
  const [openAccordion, setOpenAccordion] = useState<number | null>(null);
  const [height, setHeight] = useState("");
  const [weight, setWeight] = useState("");
  const [recommendedSize, setRecommendedSize] = useState<string | null>(null);
  const [techSectionVisible, setTechSectionVisible] = useState(false);
  const techSectionRef = useRef<HTMLDivElement>(null);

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

  const calculateSize = () => {
    const h = parseFloat(height);
    const w = parseFloat(weight);
    
    if (isNaN(h) || isNaN(w)) {
      setRecommendedSize(null);
      return;
    }

    if (h < 155 || w < 45) {
      setRecommendedSize("XS");
    } else if (h < 165 || w < 55) {
      setRecommendedSize("S");
    } else if (h < 175 || w < 65) {
      setRecommendedSize("M");
    } else if (h < 185 || w < 80) {
      setRecommendedSize("L");
    } else {
      setRecommendedSize("XL");
    }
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
        className="relative h-screen flex items-end"
        data-testid="hero-section"
      >
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: `url(${heroBanner})`
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
        </div>
        
        <div className="relative z-10 p-8 md:p-16 lg:p-24 max-w-3xl">
          <h1 
            className="font-heading text-5xl md:text-6xl lg:text-7xl font-bold uppercase text-white tracking-tight leading-none mb-4"
            data-testid="hero-title"
          >
            Master Your Turnout
          </h1>
          <p className="text-white/80 text-lg md:text-xl tracking-wide mb-8 font-body">
            Dual Layer Compression Technology
          </p>
          <button 
            className="bg-black text-white border-2 border-white px-8 py-4 uppercase tracking-widest text-sm font-semibold hover:bg-white hover:text-black transition-colors duration-300"
            data-testid="button-preorder-hero"
          >
            Pre-Order Priority Access
          </button>
        </div>
      </section>

      <section 
        className="bg-black text-white py-20 md:py-32 relative overflow-hidden"
        data-testid="tech-anatomy-section"
      >
        <div 
          className="absolute -inset-1/2 opacity-[0.12] pointer-events-none rotate-45"
          aria-hidden="true"
          style={{
            backgroundImage: `url(${figureWhite})`,
            backgroundSize: '8px',
            backgroundRepeat: 'repeat',
            width: '200%',
            height: '200%',
          }}
        />
        <div 
          className="absolute inset-0 pointer-events-none"
          aria-hidden="true"
          style={{
            background: 'linear-gradient(to right, transparent 0%, transparent 50%, rgba(0,0,0,0.7) 65%, black 75%)',
          }}
        />
        <div className="max-w-6xl mx-auto px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <div className="relative flex justify-center order-2 lg:order-1">
              <div className="relative">
                <img 
                  src="https://placehold.co/400x500/0a0a0a/1a1a1a?text=Tech+Diagram+Image"
                  alt="Backalast Tech Diagram"
                  className="w-full max-w-sm"
                  data-testid="img-tech-anatomy"
                />
                
                <div className="absolute top-[20%] left-0 flex items-center">
                  <div className="text-right pr-3">
                    <p className="text-xs uppercase tracking-widest font-heading font-semibold text-white/90">Glute</p>
                    <p className="text-xs uppercase tracking-widest font-heading font-semibold text-white/90">Activation</p>
                    <p className="text-xs uppercase tracking-widest font-heading font-semibold text-white/90">Zone</p>
                  </div>
                  <div className="w-16 h-px bg-gradient-to-r from-transparent via-neutral-400 to-neutral-300"></div>
                </div>
                
                <div className="absolute top-[45%] left-0 flex items-center">
                  <div className="text-right pr-3">
                    <p className="text-xs uppercase tracking-widest font-heading font-semibold text-white/90">Hamstring</p>
                    <p className="text-xs uppercase tracking-widest font-heading font-semibold text-white/90">Guide</p>
                  </div>
                  <div className="w-20 h-px bg-gradient-to-r from-transparent via-neutral-400 to-neutral-300"></div>
                </div>
                
                <div className="absolute top-[70%] left-0 flex items-center">
                  <div className="text-right pr-3">
                    <p className="text-xs uppercase tracking-widest font-heading font-semibold text-white/90">Dual</p>
                    <p className="text-xs uppercase tracking-widest font-heading font-semibold text-white/90">Compression</p>
                    <p className="text-xs uppercase tracking-widest font-heading font-semibold text-white/90">Layer</p>
                  </div>
                  <div className="w-12 h-px bg-gradient-to-r from-transparent via-neutral-400 to-neutral-300"></div>
                </div>
              </div>
            </div>
            
            <div className="order-1 lg:order-2">
              <h2 className="font-heading text-4xl md:text-5xl font-bold uppercase tracking-tight mb-6 leading-tight">
                It doesn't just fit your body—it teaches it.
              </h2>
              <p className="text-white/70 font-body leading-relaxed mb-8">
                Introducing the world's first Turnout Tights by Backalast. Born from 18 months of R&D, these tights fuse technical nylon-spandex with a dual-acting compression system to actively aid your turnout. Get the dynamic feedback you need to hold your alignment longer and recover faster.
              </p>
              
              <ul className="space-y-4 mb-10">
                <li className="flex items-start gap-4">
                  <span className="w-2 h-2 bg-neutral-300 mt-2 shrink-0"></span>
                  <div>
                    <span className="text-sm font-heading font-semibold uppercase tracking-widest text-white">Glute Activation:</span>
                    <span className="text-sm font-body text-white/70 ml-2">Targeted compression layers engage the glutes to support sustained external rotation.</span>
                  </div>
                </li>
                <li className="flex items-start gap-4">
                  <span className="w-2 h-2 bg-neutral-300 mt-2 shrink-0"></span>
                  <div>
                    <span className="text-sm font-heading font-semibold uppercase tracking-widest text-white">Hamstring Guide:</span>
                    <span className="text-sm font-body text-white/70 ml-2">Strategic tension zones stabilize the leg to prevent inward rolling.</span>
                  </div>
                </li>
                <li className="flex items-start gap-4">
                  <span className="w-2 h-2 bg-neutral-300 mt-2 shrink-0"></span>
                  <div>
                    <span className="text-sm font-heading font-semibold uppercase tracking-widest text-white">Dual Compression:</span>
                    <span className="text-sm font-body text-white/70 ml-2">Medical-grade gradient support reduces fatigue and powers active recovery.</span>
                  </div>
                </li>
              </ul>
              
              <button 
                className="bg-transparent text-white border-2 border-white px-8 py-4 uppercase tracking-widest text-sm font-semibold hover:bg-white hover:text-black transition-colors duration-300"
                data-testid="button-preorder-june"
              >
                Pre-Order for June 2026
              </button>
            </div>
          </div>
        </div>
      </section>

      <section 
        className="bg-[#F5F5F5] py-20 md:py-32 relative overflow-hidden"
        data-testid="timeline-section"
      >
        <img 
          src={figureBlack}
          alt=""
          className="absolute -left-20 top-1/2 -translate-y-1/2 h-[400px] opacity-[0.03] pointer-events-none"
          aria-hidden="true"
        />
        <div className="max-w-6xl mx-auto px-8 relative z-10">
          <h2 className="font-heading text-3xl md:text-4xl font-bold uppercase text-center mb-16 tracking-tight">
            The Process
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 relative">
            {[
              { step: "01", title: "RESERVE", desc: "Secure your pair with a 50% deposit. Priority access guaranteed." },
              { step: "02", title: "RELAX", desc: "We manufacture your order with precision. Updates sent monthly." },
              { step: "03", title: "RECEIVE", desc: "Your Backalast Tights arrive. Pay remaining balance on delivery." }
            ].map((item, index) => (
              <div 
                key={index} 
                className="relative text-center px-8 py-8"
                data-testid={`timeline-step-${index + 1}`}
              >
                {index < 2 && (
                  <div className="hidden md:block absolute right-0 top-1/2 -translate-y-1/2 w-px h-24 bg-black/20" />
                )}
                <span className="text-5xl font-heading font-light text-black/20 mb-4 block">
                  {item.step}
                </span>
                <h3 className="font-heading text-xl font-bold uppercase tracking-widest mb-4">
                  {item.title}
                </h3>
                <p className="text-sm text-black/60 font-body leading-relaxed max-w-xs mx-auto">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section 
        ref={techSectionRef}
        className="py-20 md:py-32 bg-white overflow-hidden"
        data-testid="tech-spec-section"
      >
        <div className="max-w-6xl mx-auto px-8">
          <h2 className="font-heading text-3xl md:text-4xl font-bold uppercase text-center mb-4 tracking-tight">
            Technology Breakdown
          </h2>
          <p className="text-center text-black/60 mb-16 font-body">
            Every detail engineered for performance
          </p>
          
          <div className="relative flex justify-center items-center min-h-[600px]">
            <div className="relative">
              <img 
                src="https://placehold.co/400x600/e5e5e5/666666?text=Tech+Leggings+Image"
                alt="Backalast Technical Leggings"
                className="w-full max-w-md"
                data-testid="img-tech-leggings"
              />
              
              <svg 
                className="absolute inset-0 w-full h-full pointer-events-none"
                viewBox="0 0 400 600"
                preserveAspectRatio="xMidYMid meet"
              >
                {techSectionVisible && (
                  <>
                    <line 
                      x1="280" y1="150" x2="380" y2="100"
                      className="animate-draw-line"
                      stroke="black"
                      strokeWidth="1"
                    />
                    <line 
                      x1="270" y1="280" x2="380" y2="280"
                      className="animate-draw-line delay-200"
                      stroke="black"
                      strokeWidth="1"
                    />
                    <line 
                      x1="130" y1="350" x2="20" y2="350"
                      className="animate-draw-line delay-400"
                      stroke="black"
                      strokeWidth="1"
                    />
                    <line 
                      x1="200" y1="450" x2="20" y2="500"
                      className="animate-draw-line delay-600"
                      stroke="black"
                      strokeWidth="1"
                    />
                  </>
                )}
              </svg>

              <AnimatePresence>
                {techSectionVisible && (
                  <>
                    <motion.div 
                      className="absolute -right-48 top-12 w-44"
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.3, duration: 0.5 }}
                    >
                      <div className="border-l-2 border-black pl-4">
                        <h4 className="font-heading text-sm font-bold uppercase tracking-widest">
                          Glute Activation
                        </h4>
                        <p className="text-xs text-black/60 mt-1 font-body">
                          Silicone grip zones
                        </p>
                      </div>
                    </motion.div>

                    <motion.div 
                      className="absolute -right-48 top-64 w-44"
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.5, duration: 0.5 }}
                    >
                      <div className="border-l-2 border-black pl-4">
                        <h4 className="font-heading text-sm font-bold uppercase tracking-widest">
                          Hamstring Guide
                        </h4>
                        <p className="text-xs text-black/60 mt-1 font-body">
                          Directional support
                        </p>
                      </div>
                    </motion.div>

                    <motion.div 
                      className="absolute -left-48 top-80 w-44 text-right"
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.7, duration: 0.5 }}
                    >
                      <div className="border-r-2 border-black pr-4">
                        <h4 className="font-heading text-sm font-bold uppercase tracking-widest">
                          Hip Alignment
                        </h4>
                        <p className="text-xs text-black/60 mt-1 font-body">
                          Rotational feedback
                        </p>
                      </div>
                    </motion.div>

                    <motion.div 
                      className="absolute -left-48 bottom-16 w-44 text-right"
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.9, duration: 0.5 }}
                    >
                      <div className="border-r-2 border-black pr-4">
                        <h4 className="font-heading text-sm font-bold uppercase tracking-widest">
                          Knee Tracking
                        </h4>
                        <p className="text-xs text-black/60 mt-1 font-body">
                          Patella support system
                        </p>
                      </div>
                    </motion.div>
                  </>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </section>

      <section 
        className="py-20 md:py-32 bg-[#F5F5F5]"
        data-testid="benefits-section"
      >
        <div className="max-w-3xl mx-auto px-8">
          <h2 className="font-heading text-3xl md:text-4xl font-bold uppercase text-center mb-16 tracking-tight">
            Benefits
          </h2>
          
          <div className="space-y-0">
            {accordionItems.map((item, index) => (
              <div 
                key={index}
                className="border-t-2 border-black last:border-b-2"
                data-testid={`accordion-item-${index}`}
              >
                <button
                  onClick={() => setOpenAccordion(openAccordion === index ? null : index)}
                  className="w-full flex items-center justify-between py-6 text-left hover:bg-black/5 transition-colors px-4"
                  data-testid={`button-accordion-${index}`}
                >
                  <span className="font-heading text-lg font-bold uppercase tracking-widest">
                    {item.title}
                  </span>
                  <ChevronDown 
                    className={`w-5 h-5 transition-transform duration-300 ${
                      openAccordion === index ? "rotate-180" : ""
                    }`}
                  />
                </button>
                
                <AnimatePresence>
                  {openAccordion === index && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      className="overflow-hidden"
                    >
                      <p className="px-4 pb-6 text-black/70 font-body leading-relaxed">
                        {item.content}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section 
        className="py-20 md:py-32 bg-white"
        data-testid="fit-calculator-section"
      >
        <div className="max-w-5xl mx-auto px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="font-heading text-3xl md:text-4xl font-bold uppercase mb-4 tracking-tight">
                Find Your Fit
              </h2>
              <p className="text-black/60 font-body mb-8">
                Enter your measurements for a personalized size recommendation.
              </p>
              
              <div className="space-y-8">
                <div>
                  <label className="block text-sm uppercase tracking-widest font-semibold mb-3 font-heading">
                    Height (cm)
                  </label>
                  <input
                    type="number"
                    value={height}
                    onChange={(e) => setHeight(e.target.value)}
                    placeholder="165"
                    className="w-full bg-transparent border-b-2 border-black py-3 text-lg focus:outline-none focus:border-black/50 transition-colors font-body"
                    data-testid="input-height"
                  />
                </div>
                
                <div>
                  <label className="block text-sm uppercase tracking-widest font-semibold mb-3 font-heading">
                    Weight (kg)
                  </label>
                  <input
                    type="number"
                    value={weight}
                    onChange={(e) => setWeight(e.target.value)}
                    placeholder="55"
                    className="w-full bg-transparent border-b-2 border-black py-3 text-lg focus:outline-none focus:border-black/50 transition-colors font-body"
                    data-testid="input-weight"
                  />
                </div>
                
                <button
                  onClick={calculateSize}
                  className="bg-black text-white border-2 border-black px-8 py-4 uppercase tracking-widest text-sm font-semibold hover:bg-white hover:text-black transition-colors duration-300 w-full md:w-auto"
                  data-testid="button-calculate"
                >
                  Calculate
                </button>
              </div>
            </div>
            
            <div className="flex items-center justify-center">
              <AnimatePresence mode="wait">
                {recommendedSize ? (
                  <motion.div
                    key="result"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    className="text-center"
                  >
                    <div className="w-32 h-32 border-2 border-black flex items-center justify-center mb-4 mx-auto">
                      <span 
                        className="font-heading text-5xl font-bold"
                        data-testid="text-recommended-size"
                      >
                        {recommendedSize}
                      </span>
                    </div>
                    <p className="uppercase tracking-widest text-sm font-heading font-semibold">
                      Recommended Size
                    </p>
                    <div className="flex items-center justify-center gap-2 mt-4 text-black/60">
                      <Check className="w-4 h-4" />
                      <span className="text-sm font-body">Perfect fit guaranteed</span>
                    </div>
                  </motion.div>
                ) : (
                  <motion.div
                    key="placeholder"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="w-32 h-32 border-2 border-dashed border-black/30 flex items-center justify-center"
                  >
                    <span className="text-black/30 font-heading text-lg">?</span>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </section>

      <section 
        className="py-20 md:py-32 bg-[#F5F5F5] relative overflow-hidden"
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
            <div>
              <img 
                src="https://placehold.co/600x400/1a1a1a/444444?text=Backalast+Jacket"
                alt="Backalast Jacket"
                className="w-full"
                data-testid="img-jacket"
              />
            </div>
            
            <div>
              <img 
                src={logoBlack}
                alt="Backalast"
                className="h-10 mb-6"
                data-testid="logo-brand-section"
              />
              <h2 className="font-heading text-3xl md:text-4xl font-bold uppercase mb-6 tracking-tight leading-tight">
                Research & Development You Can Trust
              </h2>
              <p className="text-black/60 font-body leading-relaxed mb-8">
                Developed in collaboration with elite ballet companies and sports physiotherapists. 
                Two years of research. Hundreds of prototypes. One perfect product.
              </p>
              <a 
                href="#"
                className="inline-block border-b-2 border-black uppercase tracking-widest text-sm font-semibold font-heading hover:border-black/50 transition-colors"
                data-testid="link-explore-collection"
              >
                Explore Full Collection
              </a>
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
            className="bg-black text-white border-2 border-black px-6 md:px-8 py-3 md:py-4 uppercase tracking-widest text-xs md:text-sm font-semibold hover:bg-white hover:text-black transition-colors duration-300"
            data-testid="button-secure-preorder"
          >
            Secure Pre-Order
          </button>
        </div>
      </div>
    </div>
  );
}
  "use client";

  import { useState, useEffect } from "react";
  import { motion, AnimatePresence, useMotionValue, useTransform } from "framer-motion";
  import { characters, Character } from "@/data/characters";
  import Navbar from "@/components/Navbar";
  import CharacterCarousel from "@/components/CharacterCarousel";
  import CharacterDetails from "@/components/CharacterDetails";

  const BACKGROUND_BLUE = "#1a3673"; // Estimated from reference

  export default function Home() {
    const [selectedCharacter, setSelectedCharacter] = useState<Character>(characters[0]);
    const [detailsVisible, setDetailsVisible] = useState(false);

    // Parallax values
    const mouseX = useMotionValue(0);
    const mouseY = useMotionValue(0);

    const handleMouseMove = (e: React.MouseEvent) => {
      const { innerWidth, innerHeight } = window;
      mouseX.set((e.clientX - innerWidth / 2) / innerWidth);
      mouseY.set((e.clientY - innerHeight / 2) / innerHeight);
    };

    // Layer 1 - Background gradient (2-4px)
    const bgX = useTransform(mouseX, [-0.5, 0.5], [-4, 4]);
    const bgY = useTransform(mouseY, [-0.5, 0.5], [-4, 4]);

    // Layer 2 - Glow / Overlays (6-10px)
    const glowX = useTransform(mouseX, [-0.5, 0.5], [-10, 10]);
    const glowY = useTransform(mouseY, [-0.5, 0.5], [-10, 10]);

    // Layer 3 - Main hero image (15-25px)
    const heroX = useTransform(mouseX, [-0.5, 0.5], [-25, 25]);
    const heroY = useTransform(mouseY, [-0.5, 0.5], [-25, 25]);

    // Layer 4 - Carousel (5-8px)
    const carouselX = useTransform(mouseX, [-0.5, 0.5], [-8, 8]);
    const carouselY = useTransform(mouseY, [-0.5, 0.5], [-8, 8]);

    // Layer 5 - Title text (3-6px)
    const titleX = useTransform(mouseX, [-0.5, 0.5], [-6, 6]);
    const titleY = useTransform(mouseY, [-0.5, 0.5], [-6, 6]);

    useEffect(() => {
      const handlePopState = () => {
        if (window.location.hash !== "#details" && detailsVisible) {
          setDetailsVisible(false);
        } else if (window.location.hash === "#details" && !detailsVisible) {
          setDetailsVisible(true);
        }
      };
      window.addEventListener("popstate", handlePopState);
      return () => window.removeEventListener("popstate", handlePopState);
    }, [detailsVisible]);

    const handleSelectCharacter = (character: Character) => {
      if (selectedCharacter.id === character.id) {
        if (!detailsVisible) {
          window.history.pushState(null, "", "#details");
          setDetailsVisible(true);
        }
      } else {
        setSelectedCharacter(character);
      }
    };

    const handleCloseDetails = () => {
      setDetailsVisible(false);
      window.history.replaceState(null, "", window.location.pathname);
    };

    return (
      <main 
        className="relative min-h-screen w-full flex flex-col overflow-hidden selection:bg-red-500/30 font-sans"
        style={{ backgroundColor: BACKGROUND_BLUE }}
        onMouseMove={handleMouseMove}
      >
        {/* Dynamic Background is removed in favor of solid color reference or subtle parallax background */}
        <motion.div className="absolute inset-0 z-0" style={{ x: bgX, y: bgY }}>
          {/* Reference does not have gradients or noise, it's a deep solid blue */}
          <div className="absolute inset-0 bg-[#1a3673]" />
        </motion.div>

        <Navbar onHomeClick={handleCloseDetails} />

        <div className="flex-grow flex flex-col relative z-20 pt-24 pb-8 h-full min-h-screen">
          <AnimatePresence mode="sync">
            {!detailsVisible && (
              <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95, transition: { duration: 0.3 } }}
                className="flex-grow flex flex-col justify-between w-full h-full"
              >
                <div className="px-8 sm:px-16 w-full max-w-[1600px] mx-auto pointer-events-none">
                  <motion.div style={{ x: titleX, y: titleY }}>
                    <motion.div
                      initial={{ opacity: 0, y: 30 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.8, delay: 0.2 }}
                      className="mt-8"
                    >
                      <h1 className="text-white font-black text-6xl sm:text-7xl md:text-8xl lg:text-[7rem] tracking-tight leading-[0.9] uppercase" style={{ WebkitTextStroke: "1px rgba(255,255,255,0.1)" }}>
                        Choose
                      </h1>
                      <h2 className="text-white font-black text-6xl sm:text-7xl md:text-8xl lg:text-[7rem] tracking-tight leading-[0.9] uppercase">
                        Character
                      </h2>
                      {/* Thin red line from reference */}
                      <div className="h-[2px] bg-red-600 w-full max-w-4xl mt-6 opacity-80" />
                    </motion.div>
                  </motion.div>
                </div>

                <div className="flex-grow flex flex-col justify-end">
                  {/* Carousel is now vertically centered relative to available space */}
                  <motion.div style={{ x: carouselX, y: carouselY }} className="w-full relative transform -translate-y-8">
                    <CharacterCarousel
                      characters={characters}
                      selectedCharacter={selectedCharacter}
                      onSelectCharacter={handleSelectCharacter}
                    />
                  </motion.div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <CharacterDetails 
          characters={characters}
          character={selectedCharacter}
          isVisible={detailsVisible}
          onClose={handleCloseDetails}
          onSelectCharacter={handleSelectCharacter}
        />
      </main>
    );
  }

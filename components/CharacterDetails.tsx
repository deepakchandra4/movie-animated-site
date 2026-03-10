"use client";

import { motion, AnimatePresence, PanInfo } from "framer-motion";
import { X } from "lucide-react";
import { Character } from "@/data/characters";

interface CharacterDetailsProps {
  characters: Character[];
  character: Character;
  isVisible: boolean;
  onClose: () => void;
  onSelectCharacter: (character: Character) => void;
}

export default function CharacterDetails({ characters, character, isVisible, onClose, onSelectCharacter }: CharacterDetailsProps) {
  const swipeConfidenceThreshold = 10000;
  const swipePower = (offset: number, velocity: number) => {
    return Math.abs(offset) * velocity;
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8 }}
          className="absolute inset-0 z-30 flex pt-32 px-8 sm:px-16 w-full max-w-[1600px] mx-auto pointer-events-none"
        >
          {/* Main Large Character Carousel on the Left Side */}
          <div className="w-1/2 h-full hidden lg:flex relative items-center justify-center pointer-events-none">
            <AnimatePresence initial={false}>
              {characters.map((char, index) => {
                const activeIndex = characters.findIndex(c => c.id === character.id);
                let diff = index - activeIndex;
                
                const halfLength = Math.floor(characters.length / 2);
                if (diff > halfLength) diff -= characters.length;
                if (diff < -halfLength) diff += characters.length;

                const isActive = diff === 0;
                const isLeft = diff === -1;
                const isRight = diff === 1;
                const isOutside = Math.abs(diff) > 1;

                const handleDragEnd = (e: MouseEvent | TouchEvent | PointerEvent, { offset, velocity }: PanInfo) => {
                  const swipe = swipePower(offset.x, velocity.x);
                  if (swipe < -swipeConfidenceThreshold) {
                    const nextIndex = activeIndex === characters.length - 1 ? 0 : activeIndex + 1;
                    onSelectCharacter(characters[nextIndex]);
                  } else if (swipe > swipeConfidenceThreshold) {
                    const prevIndex = activeIndex === 0 ? characters.length - 1 : activeIndex - 1;
                    onSelectCharacter(characters[prevIndex]);
                  }
                };

                return (
                  <motion.div 
                     key={char.id}
                     className="absolute w-full h-[90%] bottom-0 flex items-end justify-center pointer-events-auto cursor-pointer"
                     initial={false}
                     animate={{ 
                       x: isActive ? "0%" : isLeft ? "-70%" : isRight ? "70%" : diff < 0 ? "-150%" : "150%",
                       scale: isActive ? 1.05 : isLeft || isRight ? 0.85 : 0.7,
                       opacity: isActive ? 1 : isLeft || isRight ? 0.5 : 0,
                       filter: isActive ? "blur(0px) drop-shadow(0 20px 40px rgba(0,0,0,0.5))" : "blur(12px) drop-shadow(0 0px 0px rgba(0,0,0,0))",
                       zIndex: isActive ? 30 : 20
                     }}
                     transition={{ duration: 0.6, ease: [0.25, 0.1, 0.25, 1] }}
                     style={{ 
                       pointerEvents: isOutside ? "none" : "auto",
                       willChange: "transform, opacity, filter"
                     }}
                     drag="x"
                     dragConstraints={{ left: 0, right: 0 }}
                     dragElastic={0.2}
                     onDragEnd={handleDragEnd}
                     onClick={() => !isActive && onSelectCharacter(char)}
                  >
                     <div 
                       className="w-full h-full bg-center" 
                       style={{ 
                         backgroundImage: `url('${char.image}')`,
                         backgroundSize: 'contain',
                         backgroundRepeat: 'no-repeat',
                         backgroundPosition: 'bottom center'
                       }} 
                     />
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </div>

          {/* Details Section on the Right Side */}
          <div className="w-full lg:w-1/2 h-full flex flex-col justify-center pb-24 lg:pl-16 pointer-events-auto relative z-40 bg-gradient-to-r from-transparent via-[#1a3673]/50 to-transparent lg:bg-none">
            {/* Close button  */}
            <button 
              onClick={onClose}
              className="absolute top-12 sm:top-16 right-8 lg:right-16 p-3 sm:p-4 rounded-full border-2 border-white/20 text-white/70 hover:text-white hover:bg-white/10 hover:border-white/40 hover:scale-110 active:scale-95 transition-all z-50 backdrop-blur-sm"
              aria-label="Close details"
            >
              <X size={28} strokeWidth={2.5} />
            </button>
            {/* Header section */}
            <motion.div 
               initial={{ opacity: 0, y: 20 }}
               animate={{ opacity: 1, y: 0 }}
               transition={{ delay: 0.2 }}
               className="mb-8 relative"
            >
              <h4 className="text-white/80 font-bold tracking-widest uppercase text-sm mb-4">
                Avengers
              </h4>
              <div className="absolute top-8 left-0 w-full h-[1px] bg-white/10"></div>
              <div className="absolute top-8 left-0 w-32 h-[2px] bg-red-600"></div>
              
              <h2 className="text-white font-black text-6xl sm:text-7xl uppercase tracking-tight leading-[0.9] mt-10">
                {character.hero}
              </h2>
            </motion.div>

            {/* Background Info */}
            <motion.div 
               initial={{ opacity: 0, y: 20 }}
               animate={{ opacity: 1, y: 0 }}
               transition={{ delay: 0.3 }}
               className="mb-12"
            >
              <h5 className="text-white/80 tracking-[0.2em] text-xs font-bold mb-4 uppercase">Background</h5>
              <div className="w-full h-[1px] bg-white/10 mb-6"></div>
              
              <div className="space-y-3">
                <div className="grid grid-cols-3 gap-4">
                  <span className="text-white/40 uppercase tracking-wider text-xs font-semibold">Real Name</span>
                  <span className="col-span-2 text-white/90 text-sm">{character.fullName}</span>
                </div>
                <div className="grid grid-cols-3 gap-4">
                  <span className="text-white/40 uppercase tracking-wider text-xs font-semibold">Affiliation</span>
                  <span className="col-span-2 text-white/90 text-sm">{character.affiliation}</span>
                </div>
                <div className="grid grid-cols-3 gap-4">
                  <span className="text-white/40 uppercase tracking-wider text-xs font-semibold">Base of Ops</span>
                  <span className="col-span-2 text-white/90 text-sm">{character.baseOfOperations}</span>
                </div>
                <div className="grid grid-cols-3 gap-4 mt-6">
                  <span className="text-white/40 uppercase tracking-wider text-xs font-semibold">Bio</span>
                  <span className="col-span-2 text-white/80 text-sm leading-relaxed">{character.description}</span>
                </div>
              </div>
            </motion.div>

            {/* Movies Section */}
            <motion.div 
               initial={{ opacity: 0, y: 20 }}
               animate={{ opacity: 1, y: 0 }}
               transition={{ delay: 0.5 }}
            >
              <h5 className="text-white/80 tracking-[0.2em] text-xs font-bold mb-4 uppercase">Appearances</h5>
              <div className="w-full h-[1px] bg-white/10 mb-6"></div>
              
              <div className="flex space-x-4 overflow-x-auto pb-4 scrollbar-hide">
                {character.movies.map((movie, index) => (
                  <motion.div 
                    key={movie.id}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.6 + (index * 0.1) }}
                    className="flex-shrink-0 w-24 h-36 rounded-md bg-white/10 border border-white/5 overflow-hidden flex flex-col justify-end p-2 relative"
                  >
                     <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent z-10" />
                     <span className="text-white text-xs font-bold z-20 text-center uppercase leading-tight line-clamp-3">{movie.title}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

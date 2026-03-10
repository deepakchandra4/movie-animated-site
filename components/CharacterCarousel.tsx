"use client";
import { useRef } from "react";

import { ChevronLeft, ChevronRight } from "lucide-react";
import { Character } from "@/data/characters";
import CharacterCard from "./CharacterCard";
import { motion, AnimatePresence } from "framer-motion";

interface CharacterCarouselProps {
  characters: Character[];
  selectedCharacter: Character;
  onSelectCharacter: (character: Character) => void;
}

export default function CharacterCarousel({
  characters,
  selectedCharacter,
  onSelectCharacter,
}: CharacterCarouselProps) {
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  const scrollLeft = () => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollBy({ left: -300, behavior: "smooth" });
    }
  };

  const scrollRight = () => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollBy({ left: 300, behavior: "smooth" });
    }
  };

  return (
    <div className="relative w-full max-w-[1600px] mx-auto px-8 sm:px-16 py-8 mt-auto z-20">

      <div
        ref={scrollContainerRef}
        className="flex space-x-12 sm:space-x-16 overflow-x-auto pb-12 pt-4 px-2 snap-x snap-mandatory scrollbar-hide items-end"
        style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
      >
        {characters.map((char) => (
          <div key={char.id} className="snap-center">
             <CharacterCard
              character={char}
              isSelected={selectedCharacter.id === char.id}
              onClick={onSelectCharacter}
            />
          </div>
        ))}
      </div>

      <div className="flex items-center mt-12 px-2">
        <div className="flex space-x-4 mr-8">
          <button
            onClick={scrollLeft}
            className="p-3 sm:p-4 rounded-full border-2 border-white/40 text-white hover:bg-white/10 transition-colors"
            aria-label="Scroll left"
          >
            <ChevronLeft size={24} />
          </button>
          <button
            onClick={scrollRight}
            className="p-3 sm:p-4 rounded-full border-2 border-white/40 text-white hover:bg-white/10 transition-colors"
            aria-label="Scroll right"
          >
            <ChevronRight size={24} />
          </button>
        </div>
        
        <div className="flex flex-col border-l border-white/20 pl-8">
          <h2 className="text-white/80 font-bold tracking-widest text-lg sm:text-xl uppercase mb-1">Avengers</h2>
          <p className="text-white/40 text-xs sm:text-sm max-w-lg hidden md:block">
            Earth's Mightiest Heroes stand as the planet's first line of defense against the most powerful threats in the universe.
          </p>
        </div>
      </div>
    </div>
  );
}

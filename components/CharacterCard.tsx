"use client";

import { motion } from "framer-motion";
import { Character } from "@/data/characters";

interface CharacterCardProps {
  character: Character;
  isSelected: boolean;
  onClick: (character: Character) => void;
}

export default function CharacterCard({ character, isSelected, onClick }: CharacterCardProps) {
  return (
    <motion.div
      layoutId={`card-container-${character.id}`}
      className={`relative flex-shrink-0 cursor-pointer flex flex-col items-center justify-end transition-all duration-300 ${
        isSelected ? "w-48 sm:w-64 opacity-100 z-10" : "w-32 sm:w-48 opacity-60 hover:opacity-100 hover:w-40 sm:hover:w-56"
      }`}
      style={{
        height: "400px", // Made taller for the character standing pose
      }}
      onClick={() => onClick(character)}
      whileHover={{ scale: isSelected ? 1 : 1.05, y: -10 }}
      whileTap={{ scale: 0.95 }}
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: isSelected ? 1 : 0.6, y: 0 }}
      transition={{ 
        type: "spring",
        stiffness: 300,
        damping: 30
      }}
    >
      {/* Character Image */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <motion.div 
          layoutId={`character-image-${character.id}`}
          className="relative w-full h-full flex items-end justify-center" // Align bottom
        >
           {/* If you add real images, you would replace this div with an <Image> component */}
           {/* Setting a simple container that uses the image as a containment. */}
           <div 
             className="w-full h-[90%] bg-center filter drop-shadow-2xl" 
             style={{ 
               backgroundImage: `url('${character.image}')`,
               backgroundSize: 'contain',
               backgroundRepeat: 'no-repeat',
               backgroundPosition: 'bottom center'
             }} 
           />
        </motion.div>
      </div>

      {/* Name Label - hidden for characters in carousel, they only show in details or group name */}
    </motion.div>
  );
}

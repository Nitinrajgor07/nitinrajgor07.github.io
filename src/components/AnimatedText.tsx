import React, { useRef } from 'react';
import { motion, useScroll, useTransform, MotionValue } from 'framer-motion';

interface AnimatedTextProps {
  text: string;
  className?: string;
  style?: React.CSSProperties;
}

export const AnimatedText: React.FC<AnimatedTextProps> = ({ text, className = '', style }) => {
  const paragraphRef = useRef<HTMLParagraphElement>(null);

  const { scrollYProgress } = useScroll({
    target: paragraphRef,
    offset: ['start 0.8', 'end 0.2'],
  });

  const words = text.split(' ');
  
  // Pre-calculate the starting character index for each word to assign global character indices
  let globalCharIndex = 0;

  return (
    <p ref={paragraphRef} className={className} style={style}>
      {words.map((word, wordIndex) => {
        const characters = word.split('');
        
        return (
          <span key={wordIndex} className="inline-block whitespace-nowrap mr-[0.25em]">
            {characters.map((char, charIndex) => {
              const currentIndex = globalCharIndex;
              globalCharIndex++;

              return (
                <Character
                  key={charIndex}
                  char={char}
                  index={currentIndex}
                  total={text.length}
                  progress={scrollYProgress}
                />
              );
            })}
          </span>
        );
      })}
    </p>
  );
};

interface CharacterProps {
  char: string;
  index: number;
  total: number;
  progress: MotionValue<number>;
}

const Character: React.FC<CharacterProps> = ({ char, index, total, progress }) => {
  // Map this character's appearance window along the scroll timeline
  const start = index / total;
  const end = Math.min(1, (index + 2) / total); // soft overlap for smooth flow

  const opacity = useTransform(progress, [start, end], [0.2, 1]);

  return (
    <span className="relative inline-block">
      {/* Invisible placeholder for correct layout flow and word sizing */}
      <span className="opacity-0">{char}</span>
      {/* Absolute positioned character animating based on scroll position */}
      <motion.span
        style={{ opacity }}
        className="absolute left-0 top-0 select-none"
      >
        {char}
      </motion.span>
    </span>
  );
};

export default AnimatedText;

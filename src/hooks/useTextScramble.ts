import { useCallback, useEffect, useState, useRef } from 'react';

const GLYPHS = '▒░████▓█░▒!@#$%^&*()_+<>?:{}|[]S#A!I$K';

export function useTextScramble(targetText: string, speed = 25) {
  const [displayText, setDisplayText] = useState('');
  const intervalRef = useRef<number | null>(null);

  const triggerScramble = useCallback(() => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
    }

    let iteration = 0;

    intervalRef.current = window.setInterval(() => {
      setDisplayText(() => {
        return targetText
          .split('')
          .map((char, index) => {
            if (char === ' ') return ' ';
            
            // If we have resolved this index, return original character
            if (index < iteration) {
              return targetText[index];
            }
            
            // Otherwise return a random glyph
            return GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
          })
          .join('');
      });

      if (iteration >= targetText.length) {
        if (intervalRef.current) {
          clearInterval(intervalRef.current);
        }
      }

      // Increment iteration, controlling how quickly characters lock into place
      iteration += 1 / 3;
    }, speed);
  }, [targetText, speed]);

  useEffect(() => {
    triggerScramble();
    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [triggerScramble]);

  return { displayText, triggerScramble };
}

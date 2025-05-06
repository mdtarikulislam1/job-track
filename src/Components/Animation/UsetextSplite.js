import { useEffect } from "react";
import { gsap } from "gsap";
import { SplitText } from "gsap/SplitText";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(SplitText, ScrollTrigger);

export default function useSplitTextAnimation() {
  useEffect(() => {

// card animate
const animatedEls = document.querySelectorAll('.rotate-in');

function checkVisibility() {
  animatedEls.forEach(animatedEl => {
    const rect = animatedEl.getBoundingClientRect();
    const isVisible = rect.top < window.innerHeight && rect.bottom > 0;

    if (isVisible) {
      animatedEl.classList.add('visible');
    } else {
      animatedEl.classList.remove('visible');
    }
  });
}

window.addEventListener('scroll', checkVisibility);
window.addEventListener('load', checkVisibility);


    //   text animate
    document.fonts.ready.then(() => {
      const elements = document.querySelectorAll(".split, .animate-me");

      elements.forEach(el => {
        let split;

        const animate = () => {
          if (split) split.revert();

          split = new SplitText(el, { type: "words", wordsClass: "word" });

          gsap.from(split.words, {
            opacity: 0,
            y: 30,
            duration: 1,
            stagger: 0.05,
            ease: "power2.out",
          });
        };

        ScrollTrigger.create({
          trigger: el,
          start: "top 80%",
          onEnter: animate,
          onEnterBack: animate,
        });
      });
    });
  }, []);
}

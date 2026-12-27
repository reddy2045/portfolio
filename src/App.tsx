import React, { useEffect } from 'react';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Skills } from './components/Skills';
import { Experience } from './components/Experience';
import { Projects } from './components/Projects';
import { Analytics } from './components/Analytics';
import { Education } from './components/Education';
import { Certifications } from './components/Certifications';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import CursorTrail from './components/ui/cursor-trail';

export default function App() {
  useEffect(() => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduceMotion) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -8% 0px' }
    );

    const prepared = new WeakSet<HTMLElement>();
    const wordized = new WeakSet<HTMLElement>();

    const wordRevealText = (element: HTMLElement) => {
      if (wordized.has(element)) return;
      wordized.add(element);

      const walker = document.createTreeWalker(
        element,
        NodeFilter.SHOW_TEXT,
        {
          acceptNode: (node) =>
            node.nodeValue?.trim() ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT,
        }
      );

      const textNodes: Text[] = [];
      let currentNode = walker.nextNode();
      while (currentNode) {
        textNodes.push(currentNode as Text);
        currentNode = walker.nextNode();
      }

      let wordIndex = 0;
      textNodes.forEach((textNode) => {
        const parent = textNode.parentElement;
        if (
          !parent ||
          parent.closest('.portfolio-word') ||
          parent.closest('script, style')
        ) {
          return;
        }

        const fragment = document.createDocumentFragment();
        const tokens = textNode.nodeValue?.match(/\S+|\s+/g) ?? [];
        tokens.forEach((token) => {
          if (/^\s+$/.test(token)) {
            fragment.appendChild(document.createTextNode(token));
            return;
          }

          const word = document.createElement('span');
          word.className = 'portfolio-word';
          word.style.setProperty('--portfolio-word-delay', `${Math.min(wordIndex * 32, 320)}ms`);
          word.textContent = token;
          fragment.appendChild(word);
          wordIndex += 1;
        });
        textNode.replaceWith(fragment);
      });

      element.dataset.portfolioWordized = 'true';
    };

    const reveal = () => {
      const textElements = Array.from(
        document.querySelectorAll<HTMLElement>(
          'main h1, main h2, main h3, main h4, main h5, main h6, main p, footer h1, footer h2, footer h3, footer h4, footer p'
        )
      );
      const cardElements = Array.from(
        document.querySelectorAll<HTMLElement>('main .portfolio-card-reveal')
      );
      const actionElements = Array.from(
        document.querySelectorAll<HTMLElement>('main button, main a')
      );

      textElements.forEach((element) => {
        element.classList.add('portfolio-text-reveal');
        wordRevealText(element);
      });
      cardElements.forEach((element, index) => {
        element.style.setProperty('--portfolio-stagger', `${(index % 5) * 55}ms`);
        element.classList.add('portfolio-card-reveal');
      });
      actionElements.forEach((element) => element.classList.add('portfolio-action-reveal'));

      [...textElements, ...cardElements, ...actionElements].forEach((element) => {
        if (!prepared.has(element)) {
          prepared.add(element);
          observer.observe(element);
        }
      });
    };

    reveal();

    const mutationObserver = new MutationObserver(() => reveal());
    mutationObserver.observe(document.getElementById('root') ?? document.body, {
      childList: true,
      subtree: true,
    });

    return () => {
      observer.disconnect();
      mutationObserver.disconnect();
    };
  }, []);

  return (
    <div className="min-h-screen bg-[#f7f7f4] text-[#1b1b1b] flex flex-col selection:bg-orange-200 selection:text-[#1b1b1b]">
      <CursorTrail distance={72} duration={900} imageSize={56} />
      {/* Main Content Sections */}
      <main className="flex-1">
        {/* 1. Hero / Home */}
        <Hero />

        {/* 2. About Me */}
        <About />

        {/* 3. Skills */}
        <Skills />

        {/* 4. Experience */}
        <Experience />

        {/* 5. Projects */}
        <Projects />

        {/* 6. Analytics & Data Tools */}
        <Analytics />

        {/* 7. Education */}
        <Education />

        {/* 8. Certifications */}
        <Certifications />

        {/* 9. Contact Section */}
        <Contact />
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}

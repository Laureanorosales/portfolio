'use client';
import { useEffect } from 'react';
import { usePathname } from 'next/navigation';

const alphabet = 'ABCDEFGHJKLMNPQRSTUVWXYZ0123456789/+-';

export default function ScrambleMotion() {
 const pathname = usePathname();
 useEffect(() => {
  const motion = window.matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)');
  const elements = Array.from(document.querySelectorAll<HTMLElement>('[data-scramble]'));
  let frame = 0;
  let current: HTMLElement | undefined;
  let startTime = 0;
  let lastUpdate = -1;
  const stop = () => { cancelAnimationFrame(frame); current?.removeAttribute('data-scrambling'); current = undefined; };
  const start = (element: HTMLElement) => {
   if (!motion.matches || current === element) return;
   stop();
   const original = element.firstElementChild?.textContent ?? '';
   const visual = element.lastElementChild;
   if (!visual || !original) return;
   current = element;
   startTime = performance.now();
   lastUpdate = -1;
   element.setAttribute('data-scrambling', '');
   const draw = (now: number) => {
    if (!current || !motion.matches) { stop(); return; }
    const progress = Math.min(1, (now - startTime) / 420);
    const tick = Math.floor((now - startTime) / 45);
    if (tick !== lastUpdate) {
     lastUpdate = tick;
     const revealed = Math.floor(progress * original.length);
     visual.textContent = Array.from(original, (char, index) => index < revealed || /\s/.test(char) ? char : alphabet[Math.floor(Math.random() * alphabet.length)]).join('');
    }
    if (progress < 1) frame = requestAnimationFrame(draw); else stop();
   };
   frame = requestAnimationFrame(draw);
  };
  const cleanups: (() => void)[] = [];
  for (const element of elements) {
   const target = element.closest('a');
   if (!target) continue;
   const onEnter = (event: PointerEvent) => { if (event.pointerType !== 'touch') start(element); };
   const onLeave = () => { if (current === element) stop(); };
   target.addEventListener('pointerenter', onEnter);
   target.addEventListener('pointerleave', onLeave);
   cleanups.push(() => { target.removeEventListener('pointerenter', onEnter); target.removeEventListener('pointerleave', onLeave); });
  }
  motion.addEventListener('change', stop);
  return () => { cleanups.forEach(cleanup => cleanup()); motion.removeEventListener('change', stop); stop(); };
 }, [pathname]);
 return null;
}

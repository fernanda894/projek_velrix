import { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { prefersReducedMotion } from '../utils/animations';

gsap.registerPlugin(ScrollTrigger);

export function useGSAPAnimations(scopeRef, animationCallback, deps = []) {
  useEffect(() => {
    if (!scopeRef?.current || prefersReducedMotion()) return undefined;

    const ctx = gsap.context(() => {
      animationCallback(gsap, ScrollTrigger);
    }, scopeRef);

    return () => ctx.revert();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
}

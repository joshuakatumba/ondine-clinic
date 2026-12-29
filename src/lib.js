import { useEffect, useRef, useState } from 'react';

export const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
if (!calm) document.documentElement.classList.add('moves');

/** True once the element has come into view, and its picture (if it has one) has loaded. */
export function useInView() {
  const ref = useRef(null);
  const [seen, setSeen] = useState(calm);
  useEffect(() => {
    if (calm) return;
    const el = ref.current, img = el.matches('img') ? el : el.querySelector('img');
    const show = () => setSeen(true);
    const watch = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      watch.disconnect();
      if (!img || img.complete) { show(); return; }
      img.loading = 'eager';
      img.addEventListener('load', show, { once: true });
      img.addEventListener('error', show, { once: true });
    }, { rootMargin: '0px 200px -8% 200px' });
    watch.observe(el);
    return () => watch.disconnect();
  }, []);
  return [ref, seen ? 'is-in' : ''];
}

// Photos in public/img are served from this site. The rest come from the clinic's WordPress media library.
// To move one here, put name.webp in public/img and add its name to HERE.
const HERE = ['anaesthetist', 'consultation', 'coordinator', 'nurse', 'recovery', 'surgeon', 'tummy-after', 'tummy-before', 'upper-eyelid-after', 'upper-eyelid-before', 'lower-eyelid-after', 'lower-eyelid-before'];
const IN_THEME = ['armchair', 'together'];
const WORDPRESS = 'https://i0.wp.com/beautiful-werewolf-banana.wpcomstaging.com/wp-content';

export function photo(name, sizes = '100vw') {
  if (HERE.includes(name)) return { src: `/img/${name}.webp` };
  const url = `${WORDPRESS}/${IN_THEME.includes(name) ? 'themes/ondine/assets/images' : 'uploads/2026/12'}/${name}.webp?ssl=1`;
  return { src: `${url}&w=1024`, srcSet: [480, 768, 1024, 1500].map((w) => `${url}&w=${w} ${w}w`).join(', '), sizes };
}

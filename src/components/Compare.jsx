import { useState } from 'react';
import { useInView } from '../lib';

/** A before and after drawing with a line to drag. */
export function Compare({ item }) {
  const [at, setAt] = useState(50);
  const [ref, seen] = useInView();
  const img = (side) => <img src={`/img/${item.id}-${side}.webp`} width="1024" height="768" loading="lazy" alt={`${side === 'after' ? 'After' : 'Before'}. Drawing: ${item[side]}`} />;
  return (
    <figure className="ck-case">
      <div ref={ref} className={`ck-compare ${seen}`} style={{ '--ratio': '4/3', '--at': `${at}%` }}>
        <div className="ck-after">{img('after')}<span>After</span></div>
        <div className="ck-before">{img('before')}<span>Before</span></div>
        <input type="range" min="0" max="100" value={at} onChange={(e) => setAt(e.target.value)} aria-label={`Compare before and after: ${item.name}`} />
      </div>
      <figcaption><strong>{item.name}</strong><br />{item.note}</figcaption>
    </figure>
  );
}

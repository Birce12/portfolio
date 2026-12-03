import { useEffect, useState } from 'react';

/** Id of the section currently under the header. Side-by-side sections tie: the URL hash wins. */
export function useActiveSection(ids: readonly string[], pathname: string, hash: string) {
  const [active, setActive] = useState('');

  useEffect(() => {
    const update = () => {
      const passed = ids.flatMap((id) => {
        const top = document.getElementById(id)?.getBoundingClientRect().top;
        return top !== undefined && top <= 160 ? [{ id, top: Math.round(top) }] : [];
      });
      const atEnd = window.innerHeight + window.scrollY >= document.body.scrollHeight - 4;
      if (atEnd && passed.length) return setActive(ids[ids.length - 1]);
      const nearest = Math.max(...passed.map((s) => s.top));
      const tied = passed.filter((s) => s.top === nearest).map((s) => s.id);
      setActive(tied.find((id) => `#${id}` === hash) ?? tied[0] ?? '');
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    return () => window.removeEventListener('scroll', update);
  }, [ids, pathname, hash]);

  return active;
}

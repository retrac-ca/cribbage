export function BrandEmblem() {
  return <svg className="brand-emblem" viewBox="0 0 40 40" aria-hidden="true" focusable="false">
    <circle className="emblem-ring" cx="20" cy="20" r="17.1" />
    <rect className="emblem-board" x="6.6" y="16.4" width="26.8" height="15.6" rx="4" />
    {[10.5, 15.25, 20, 24.75, 29.5].map(x => <circle className="emblem-hole" cx={x} cy="21.9" r="1.1" key={`upper-${x}`} />)}
    {[10.5, 15.25, 20, 24.75, 29.5].map(x => <circle className="emblem-hole" cx={x} cy="27.7" r="1.1" key={`lower-${x}`} />)}
    <path className="emblem-peg emblem-peg-gold" d="M20 25.2v-3.3m-1.8 0a1.8 1.8 0 1 1 3.6 0 1.8 1.8 0 0 1-3.6 0Z" />
    <path className="emblem-peg emblem-peg-light" d="M24.75 31v-3.3m-1.8 0a1.8 1.8 0 1 1 3.6 0 1.8 1.8 0 0 1-3.6 0Z" />
    <path className="emblem-card" d="M15.3 4.5h9.4a2 2 0 0 1 2 2v13H13.3v-13a2 2 0 0 1 2-2Z" />
    <path className="emblem-suit" d="m20 8.1 2.4 2.8-2.4 2.8-2.4-2.8L20 8.1Z" />
  </svg>;
}

export type ArtType = 'drill' | 'saw' | 'hammer' | 'spanner';

const art = {
  drill: (
    <>
      <rect x="30" y="38" width="100" height="44" rx="14" fill="#ff7a1a" />
      <rect x="128" y="47" width="24" height="26" rx="4" fill="#cbd5e1" />
      <rect x="152" y="56" width="34" height="8" rx="3" fill="#94a3b8" />
      <path d="M58 80h36l-8 52H50z" fill="#334155" />
      <rect x="40" y="128" width="58" height="22" rx="6" fill="#ff7a1a" />
    </>
  ),
  saw: (
    <>
      <circle cx="100" cy="100" r="55" fill="#cbd5e1" stroke="#94a3b8" strokeWidth="9" strokeDasharray="9 7" />
      <circle cx="100" cy="100" r="12" fill="#334155" />
      <path d="M35 100a65 65 0 0 1 130 0z" fill="#ff7a1a" />
      <path d="M70 50q30-40 70-5" fill="none" stroke="#334155" strokeWidth="15" strokeLinecap="round" />
    </>
  ),
  hammer: (
    <g transform="rotate(35 100 90)">
      <rect x="92" y="40" width="17" height="125" rx="8" fill="#d6a56b" />
      <rect x="92" y="118" width="17" height="48" rx="8" fill="#334155" />
      <path d="M55 30h80q18 4 22 24l-24-10H55z" fill="#94a3b8" />
    </g>
  ),
  spanner: (
    <g transform="rotate(45 100 90)" fill="none" stroke="#94a3b8" strokeWidth="18">
      <path d="M100 55v75" />
      <path d="M88 18a20 20 0 1 0 24 0" />
      <circle cx="100" cy="145" r="15" />
    </g>
  ),
};

export default function ProductArt({ type }: { type: ArtType }) {
  return (
    <svg viewBox="0 0 200 180" aria-hidden="true">
      {art[type]}
    </svg>
  );
}
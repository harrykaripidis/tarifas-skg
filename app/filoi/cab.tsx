// The back seat of a taxi with room for three. Whoever does not count yet is in the shade.
import type { Friend } from '@/lib/friends';

const X = [72, 180, 288];
const HAIR = [
  <path key="curls" d="M-19 -4c-6-3-6-12 0-14 0-9 9-13 14-9 5-5 15-3 16 4 8 0 11 9 6 14 3 6-1 11-5 11H-15c-4 0-6-3-4-6Z" />,
  <path key="cap" d="M-16 -7c0-13 7-19 16-19s16 6 16 19l9 2c1 3-1 4-3 4H-16Z" />,
  <g key="bun"><circle cy="-31" r="8" /><path d="M-17 -2c-1-15 5-24 17-24s18 9 17 24l-4-8c-8 1-18 0-24-4Z" /></g>,
];

export function Cab({ friends }: { friends: Friend[] }) {
  return (
    <svg viewBox="0 0 360 172" aria-hidden="true">
      <g className="roof"><path d="M-14 186V82C-8 24 24-14 76-14h208c52 0 84 38 90 96v104Z" fill="#f2b008" /><path d="M138-14l5-28h74l5 28Z" fill="#fffdf4" /><text x="180" y="-20" fontSize="17" letterSpacing="1" fill="#1b1a17">ΤΑΞΙ</text></g>
      <path d="M0 172V84C6 34 34 0 78 0h204c44 0 72 34 78 84v88Z" fill="#1b1a17" />
      <path d="M52 62c5-28 18-46 40-46h176c22 0 35 18 40 46Z" fill="#f2b008" opacity=".28" />
      {X.map((x, i) => {
        const f = friends[i], shade = f && !f.counts, skin = shade ? '#b9a670' : '#fffdf4';
        return (
          <g key={x} transform={`translate(${x} 0)`}>
            <rect x="-17" y="66" width="34" height="24" rx="8" fill="#6b1d12" />
            <path d="M-46 168v-52c0-14 8-22 20-22h52c12 0 20 8 20 22v52Z" fill="#8d2415" />
            <path d="M-30 112v50M0 110v52M30 112v50" stroke="#6b1d12" strokeWidth="2.5" />
            {f ? (
              <g transform="translate(0 92)" fill={skin}>
                <path d="M-34 74c0-28 10-41 34-41s34 13 34 41Z" />
                <rect x="-7" y="18" width="14" height="20" rx="5" fill={shade ? '#9c8b59' : '#e3d3a4'} />
                <ellipse rx="16" ry="20" cy="2" />
                <g fill={shade ? '#8d2415' : '#d8301a'}>{HAIR[i]}</g>
              </g>
            ) : <text y="146" fontSize="30" fill="#f2b008">{i + 1}</text>}
          </g>
        );
      })}
    </svg>
  );
}

/** Decorative landscape, not a satellite image or an environmental measurement. */
export function ForestLandscape() {
  return <svg className="forest-landscape" viewBox="0 0 520 300" fill="none" aria-hidden="true">
    <circle cx="355" cy="125" r="101" className="landscape-sky"/>
    <circle cx="399" cy="66" r="24" className="landscape-sun"/>
    <path d="M45 228 182 69l99 141 65-99 130 134Z" className="landscape-mountain"/>
    <path d="m151 105 31-36 29 42-27-12-15 18Z" className="landscape-snow"/>
    <path d="M0 234c81-77 150-43 239-17 98 29 183-65 281-6v89H0Z" className="landscape-hill-back"/>
    <path d="M0 260c128-68 205-13 285-35 100-28 181 4 235 47v28H0Z" className="landscape-hill-front"/>
    <path d="M300 226c-13 15 55 23 23 36-19 8-58 13-70 38h83c9-29 51-34 28-47-16-9-60-15-48-27Z" className="landscape-river"/>
    {[{x:65,y:165,s:1.1},{x:121,y:155,s:0.8},{x:192,y:179,s:0.7},{x:414,y:151,s:1.15},{x:466,y:180,s:0.75},{x:30,y:201,s:0.8},{x:376,y:202,s:0.65}].map(({x,y,s})=><g key={x} transform={`translate(${x} ${y}) scale(${s})`}><path d="M0 23v58" className="landscape-trunk" strokeWidth="7" strokeLinecap="round"/><path d="M0-40 28 2H16l22 32H22l22 28H-44l22-28h-16l22-32h-12Z" className="landscape-tree"/><path d="M0-40v102H-44l22-28h-16l22-32h-12Z" className="landscape-tree-shade"/></g>)}
    <path d="m258 86 9-5 9 5m-32 17 7-4 7 4" className="landscape-birds" strokeWidth="3" strokeLinecap="round"/>
    <circle cx="112" cy="252" r="5" className="landscape-sun"/><circle cx="131" cy="259" r="3" className="landscape-sun"/>
  </svg>;
}
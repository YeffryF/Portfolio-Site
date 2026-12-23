import { useId } from "react";

export default function Avatar() {
  const id = useId();
  return (
    <svg className="avatar" viewBox="0 0 400 420" aria-hidden="true">
      <defs>
        <linearGradient id={id + "-halo"} x2=".8" y2="1">
          <stop stopColor="#c2d6ff" />
          <stop offset="1" stopColor="#506aca" />
        </linearGradient>
        <linearGradient id={id + "-hood"} x2=".5" y2="1">
          <stop stopColor="#506493" />
          <stop offset="1" stopColor="#141c35" />
        </linearGradient>
        <linearGradient id={id + "-face"} x2=".9" y2=".45">
          <stop stopColor="#b16b51" />
          <stop offset=".62" stopColor="#eaa378" />
          <stop offset="1" stopColor="#ffca9c" />
        </linearGradient>
        <clipPath id={id + "-bust"}>
          <path d="M16 0H384V215a184 184 0 0 1-368 0Z" />
        </clipPath>
      </defs>
      <circle cx="200" cy="215" r="184" fill={`url(#${id}-halo)`} />
      <circle
        cx="200"
        cy="215"
        r="194"
        fill="none"
        stroke="#93b4ff"
        strokeOpacity=".35"
        strokeDasharray="3 8"
      />
      <g clipPath={`url(#${id}-bust)`}>
        <path
          fill={`url(#${id}-hood)`}
          d="M30 415Q31 329 98 312C67 257 125 241 187 244S320 238 299 308Q363 330 374 417Z"
        />
        <path fill="#10172d" d="M108 290Q156 236 286 279L211 354Z" />
        <path
          fill="#bc7256"
          d="M154 222L150 284Q176 322 211 329Q244 316 253 281L246 224Z"
        />
        <path fill="#864634" d="M154 229Q176 299 251 293L246 227Z" />
        <path
          fill="#17182b"
          d="M111 189Q74 136 102 79Q132 24 222 40Q322 43 300 178L270 212H129Z"
        />
        <ellipse cx="119" cy="187" rx="25" ry="33" fill="#cf8563" />
        <ellipse cx="290" cy="185" rx="20" ry="30" fill="#f6b687" />
        <path
          fill={`url(#${id}-face)`}
          d="M123 131Q132 76 219 78Q299 78 290 159L284 216Q275 270 220 277Q167 278 133 223Z"
        />
        <path
          fill="#1c1c31"
          d="M115 166C73 138 70 84 99 61Q102 74 116 73Q108 36 171 22Q151 39 160 42C218 -6 298 40 311 70L295 68Q332 113 289 167L278 132Q279 109 261 93Q224 128 180 118L199 101Q164 119 148 114L137 176H126Z"
        />
        <path
          fill="#343653"
          d="M122 88Q159 30 228 48Q181 51 166 75L183 70Q159 95 122 88M203 83Q240 46 279 72Q244 67 203 83"
        />
        <g stroke="#362438" strokeWidth="8" strokeLinecap="round" fill="none">
          <path d="M163 151Q177 142 199 150M243 149Q259 142 271 149" />
        </g>
        {[185, 256].map((x) => (
          <g key={x}>
            <ellipse cx={x} cy="179" rx="7" ry="11" fill="#271e2a" />
            <circle cx={x + 2} cy="175" r="2.5" fill="white" />
          </g>
        ))}
        <path
          d="M224 179L231 201L220 204"
          stroke="#b66a51"
          strokeWidth="4"
          fill="none"
          strokeLinecap="round"
        />
        <path d="M199 224Q222 232 245 220Q224 257 199 224" fill="#753e41" />
        <path d="M203 225Q222 231 242 222Q226 238 203 225" fill="#fff6e5" />
        <path fill="#3b4b76" d="M107 276L211 338L308 275L297 312L209 360Z" />
        <path
          stroke="#94acdf"
          strokeWidth="4"
          strokeLinecap="round"
          d="M164 332L159 394M250 332L257 392"
        />
        <path
          fill="none"
          stroke="#aec6ff"
          strokeWidth="4"
          strokeLinejoin="round"
          d="M296 346l-10 8 10 8m15-16 10 8-10 8m-4-20-7 23"
        />
      </g>
    </svg>
  );
}

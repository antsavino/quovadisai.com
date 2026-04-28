'use client';

export default function Logo({ size = 48 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 240 240" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M120 28 C170 28, 208 66, 208 116 C208 152 188 182 158 196 L172 216 C148 228 128 228 108 222"
        stroke="#0B1C2C" strokeWidth="18" strokeLinecap="round" fill="none" />
      <path d="M108 222 C70 210 34 168 34 116 C34 66 72 28 120 28"
        stroke="#0B1C2C" strokeWidth="18" strokeLinecap="round" fill="none" />
      <path d="M158 196 Q178 206 192 218"
        stroke="#0B1C2C" strokeWidth="14" strokeLinecap="round" fill="none" />
      <path d="M60 208 Q90 198 120 206 Q150 214 180 204"
        stroke="#D4AF37" strokeWidth="5" strokeLinecap="round" fill="none" />
      <path d="M75 220 Q105 210 135 218 Q158 224 175 216"
        stroke="#D4AF37" strokeWidth="3.5" strokeLinecap="round" fill="none" opacity="0.6" />
      <circle cx="118" cy="114" r="44" stroke="#0B1C2C" strokeWidth="1" opacity="0.3" fill="none" />
      <path d="M118 78 L124 108 L118 103 L112 108 Z" fill="#D4AF37" />
      <path d="M118 150 L124 120 L118 125 L112 120 Z" fill="#0B1C2C" opacity="0.4" />
      <path d="M154 114 L124 108 L129 114 L124 120 Z" fill="#0B1C2C" opacity="0.4" />
      <path d="M82 114 L112 108 L107 114 L112 120 Z" fill="#0B1C2C" opacity="0.4" />
      <circle cx="118" cy="114" r="4" fill="#D4AF37" />
    </svg>
  );
}

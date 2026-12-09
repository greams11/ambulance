// Ilustrasi vektor ringan (tanpa gambar), dengan lampu sirene berdenyut.
export default function AmbulanceArt() {
  return (
    <svg viewBox="0 0 520 300" className="w-full drop-shadow-2xl" role="img" aria-label="Ilustrasi mobil ambulans">
      <ellipse cx="260" cy="262" rx="230" ry="12" fill="#000" opacity=".25" />
      <rect x="40" y="90" width="300" height="130" rx="18" fill="#fff" />
      <path d="M340 110h70q20 0 32 16l24 34q6 8 6 18v42H340z" fill="#f3f7f7" />
      <path d="M356 126h48q10 0 17 9l16 22h-81z" fill="#bfe8e1" />
      <rect x="62" y="110" width="62" height="40" rx="8" fill="#bfe8e1" />
      <rect x="40" y="170" width="432" height="12" fill="#11786c" />
      <rect x="178" y="100" width="24" height="56" rx="5" fill="#d95353" />
      <rect x="162" y="116" width="56" height="24" rx="5" fill="#d95353" />
      <rect x="168" y="76" width="64" height="14" rx="7" fill="#d95353" />
      <g className="origin-center [transform-box:fill-box]">
        <circle cx="200" cy="80" r="22" fill="#d95353" className="motion-safe:animate-cincin [transform-box:fill-box] origin-center" />
      </g>
      <circle cx="468" cy="190" r="6" fill="#ffd966" />
      <rect x="466" y="212" width="12" height="8" rx="3" fill="#113b46" />
      <g>
        <circle cx="120" cy="222" r="32" fill="#113b46" /><circle cx="120" cy="222" r="14" fill="#cfd8dc" />
        <circle cx="400" cy="222" r="32" fill="#113b46" /><circle cx="400" cy="222" r="14" fill="#cfd8dc" />
      </g>
    </svg>
  );
}

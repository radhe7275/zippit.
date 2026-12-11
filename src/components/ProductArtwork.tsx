import type { ArtworkKey } from '../data/catalog';

interface ProductArtworkProps {
  artwork: ArtworkKey;
  className?: string;
}

export function ProductArtwork({ artwork, className = 'w-full h-full' }: ProductArtworkProps) {
  return (
    <svg
      viewBox="0 0 120 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Subtle studio floor shadow */}
      <ellipse cx="60" cy="104" rx="34" ry="6" fill="#0F172A" fillOpacity="0.08" />
      {renderArtworkShape(artwork)}
    </svg>
  );
}

function renderArtworkShape(artwork: ArtworkKey) {
  switch (artwork) {
    case 'milk-toned':
      return (
        <g>
          <path d="M37 32L49 18H71L83 32V98C83 100.2 81.2 102 79 102H41C38.8 102 37 100.2 37 98V32Z" fill="#FFFFFF" stroke="#D1D9E6" strokeWidth="2" />
          <path d="M37 32H83L71 18H49L37 32Z" fill="#EBF4FF" stroke="#D1D9E6" strokeWidth="1.5" />
          <rect x="37" y="45" width="46" height="28" fill="#1D7AFC" />
          <rect x="43" y="51" width="34" height="5" rx="2.5" fill="#FFFFFF" />
          <rect x="48" y="60" width="24" height="4" rx="2" fill="#BFDBFE" />
          <circle cx="60" cy="86" r="7" fill="#DBEAFE" />
          <path d="M60 80C60 80 64.5 85 64.5 87.8C64.5 90.2 62.5 92 60 92C57.5 92 55.5 90.2 55.5 87.8C55.5 85 60 80 60 80Z" fill="#1D7AFC" />
          <rect x="52" y="14" width="16" height="5" rx="2" fill="#1D7AFC" />
        </g>
      );

    case 'milk-full':
      return (
        <g>
          <path d="M37 32L49 18H71L83 32V98C83 100.2 81.2 102 79 102H41C38.8 102 37 100.2 37 98V32Z" fill="#FFFDF7" stroke="#E6D8B8" strokeWidth="2" />
          <path d="M37 32H83L71 18H49L37 32Z" fill="#FEF3C7" stroke="#E6D8B8" strokeWidth="1.5" />
          <rect x="37" y="45" width="46" height="28" fill="#D97706" />
          <rect x="43" y="51" width="34" height="5" rx="2.5" fill="#FFFFFF" />
          <rect x="48" y="60" width="24" height="4" rx="2" fill="#FDE68A" />
          <circle cx="60" cy="86" r="7" fill="#FEF3C7" />
          <path d="M60 80C60 80 64.5 85 64.5 87.8C64.5 90.2 62.5 92 60 92C57.5 92 55.5 90.2 55.5 87.8C55.5 85 60 80 60 80Z" fill="#D97706" />
          <rect x="52" y="14" width="16" height="5" rx="2" fill="#D97706" />
        </g>
      );

    case 'bread-brown':
    case 'bread-sourdough': {
      const isSour = artwork === 'bread-sourdough';
      return (
        <g>
          <rect x="24" y="46" width="72" height="54" rx="14" fill={isSour ? '#A1622B' : '#9A5B25'} />
          <path d="M24 54C24 34 40 24 60 24C80 24 96 34 96 54V62H24V54Z" fill={isSour ? '#B97336' : '#B46C2E'} />
          <rect x="31" y="50" width="58" height="44" rx="10" fill={isSour ? '#F5E4C8' : '#EED4AF'} />
          <path d="M31 56C31 41 44 33 60 33C76 33 89 41 89 56V62H31V56Z" fill={isSour ? '#F8EBDA' : '#F3DFC1'} />
          <circle cx="46" cy="56" r="2" fill="#B47B44" fillOpacity="0.45" />
          <circle cx="66" cy="48" r="2.2" fill="#B47B44" fillOpacity="0.45" />
          <circle cx="56" cy="70" r="1.8" fill="#B47B44" fillOpacity="0.45" />
          <circle cx="72" cy="74" r="2" fill="#B47B44" fillOpacity="0.45" />
          <rect x="36" y="76" width="48" height="12" rx="4" fill={isSour ? '#0D8A4E' : '#C25A1E'} />
          <rect x="46" y="80" width="28" height="4" rx="2" fill="#FFFFFF" />
        </g>
      );
    }

    case 'eggs-farm':
      return (
        <g>
          <rect x="20" y="58" width="80" height="40" rx="8" fill="#D7C3A5" stroke="#BEA684" strokeWidth="2" />
          <ellipse cx="40" cy="52" rx="12" ry="16" fill="#D98A4E" />
          <ellipse cx="37" cy="46" rx="3" ry="5" fill="#F2B888" fillOpacity="0.7" />
          <ellipse cx="60" cy="50" rx="12" ry="16" fill="#CE7A3C" />
          <ellipse cx="57" cy="44" rx="3" ry="5" fill="#F2B888" fillOpacity="0.7" />
          <ellipse cx="80" cy="52" rx="12" ry="16" fill="#DF965B" />
          <ellipse cx="77" cy="46" rx="3" ry="5" fill="#F5C9A0" fillOpacity="0.7" />
          <path d="M20 62H100V90C100 94.4 96.4 98 92 98H28C23.6 98 20 94.4 20 90V62Z" fill="#E3D2B7" stroke="#BEA684" strokeWidth="1.5" />
          <rect x="40" y="73" width="40" height="14" rx="4" fill="#0D8A4E" />
          <rect x="48" y="78" width="24" height="4" rx="2" fill="#FFFFFF" />
        </g>
      );

    case 'paneer-fresh':
      return (
        <g>
          <rect x="24" y="34" width="72" height="62" rx="10" fill="#FFFFFF" stroke="#D4E2DC" strokeWidth="2" />
          <rect x="30" y="40" width="60" height="50" rx="7" fill="#F8FAFC" />
          <rect x="38" y="46" width="20" height="17" rx="3" fill="#FFFDF5" stroke="#E2E8F0" strokeWidth="1.5" />
          <rect x="62" y="46" width="20" height="17" rx="3" fill="#FFFDF5" stroke="#E2E8F0" strokeWidth="1.5" />
          <rect x="38" y="67" width="20" height="17" rx="3" fill="#FFFDF5" stroke="#E2E8F0" strokeWidth="1.5" />
          <rect x="62" y="67" width="20" height="17" rx="3" fill="#FFFDF5" stroke="#E2E8F0" strokeWidth="1.5" />
          <rect x="24" y="28" width="72" height="16" rx="6" fill="#0D8A4E" />
          <rect x="40" y="34" width="40" height="4" rx="2" fill="#FFFFFF" />
        </g>
      );

    case 'curd-tub':
      return (
        <g>
          <path d="M30 42H90L84 96C83.6 99.4 80.7 102 77.3 102H42.7C39.3 102 36.4 99.4 36 96L30 42Z" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="2" />
          <rect x="25" y="32" width="70" height="12" rx="6" fill="#1D7AFC" />
          <path d="M32 58H88L86 78H34L32 58Z" fill="#EBF4FF" />
          <circle cx="60" cy="68" r="8" fill="#1D7AFC" />
          <circle cx="60" cy="68" r="3.5" fill="#FFFFFF" />
        </g>
      );

    case 'butter-salted':
      return (
        <g>
          <rect x="20" y="42" width="80" height="48" rx="8" fill="#FDE047" stroke="#EAB308" strokeWidth="2" />
          <rect x="20" y="54" width="80" height="22" fill="#FEF08A" />
          <rect x="34" y="58" width="52" height="14" rx="4" fill="#DC2626" />
          <rect x="44" y="63" width="32" height="4" rx="2" fill="#FFFFFF" />
          <path d="M74 34L94 42H74V34Z" fill="#FACC15" />
        </g>
      );

    case 'tomato-vine':
      return (
        <g>
          <circle cx="48" cy="70" r="24" fill="#E53935" />
          <ellipse cx="40" cy="60" rx="6" ry="9" transform="rotate(-25 40 60)" fill="#FF8A80" fillOpacity="0.6" />
          <circle cx="76" cy="74" r="21" fill="#D32F2F" />
          <ellipse cx="69" cy="65" rx="5" ry="7" transform="rotate(-25 69 65)" fill="#FF8A80" fillOpacity="0.55" />
          <path d="M48 46L42 36M48 46L54 37M48 46L38 44M48 46L58 44" stroke="#1B7A3E" strokeWidth="3.5" strokeLinecap="round" />
          <path d="M76 53L72 45M76 53L82 46" stroke="#1B7A3E" strokeWidth="3" strokeLinecap="round" />
          <path d="M48 38C56 26 70 28 76 46" stroke="#1B7A3E" strokeWidth="3" strokeLinecap="round" />
        </g>
      );

    case 'avocado-hass':
      return (
        <g>
          <path d="M60 22C75 22 86 44 88 64C90 84 77 100 60 100C43 100 30 84 32 64C34 44 45 22 60 22Z" fill="#234E2E" />
          <path d="M60 28C72 28 80 46 82 64C83.5 80 73 93 60 93C47 93 36.5 80 38 64C40 46 48 28 60 28Z" fill="#CBE47B" />
          <path d="M60 34C69 34 75 49 76.5 64C77.5 76 70 87 60 87C50 87 42.5 76 43.5 64C45 49 51 34 60 34Z" fill="#E6F2A2" />
          <ellipse cx="60" cy="69" rx="12" ry="14" fill="#7C4A21" />
          <ellipse cx="56" cy="64" rx="3.5" ry="5" fill="#A66B3A" fillOpacity="0.7" />
        </g>
      );

    case 'mango-alphonso':
      return (
        <g>
          <path d="M66 28C84 32 94 52 88 74C83 92 66 101 50 97C36 93 30 77 35 60C40 41 51 25 66 28Z" fill="#F59E0B" />
          <path d="M66 28C82 32 90 48 87 66C78 72 62 72 52 60C44 49 50 26 66 28Z" fill="#F97316" fillOpacity="0.65" />
          <ellipse cx="55" cy="54" rx="7" ry="12" transform="rotate(20 55 54)" fill="#FEF08A" fillOpacity="0.55" />
          <path d="M67 28C70 20 79 18 84 22C79 28 73 30 67 28Z" fill="#15803D" />
          <path d="M65 29L69 18" stroke="#713F12" strokeWidth="3" strokeLinecap="round" />
        </g>
      );

    case 'spinach-baby':
    case 'coriander-fresh': {
      const isCoriander = artwork === 'coriander-fresh';
      return (
        <g>
          <path d="M60 98V42" stroke="#15803D" strokeWidth="4" strokeLinecap="round" />
          <ellipse cx="44" cy="58" rx="18" ry="26" transform="rotate(-24 44 58)" fill={isCoriander ? '#22C55E' : '#16A34A'} />
          <ellipse cx="76" cy="58" rx="18" ry="26" transform="rotate(24 76 58)" fill={isCoriander ? '#16A34A' : '#15803D'} />
          <ellipse cx="60" cy="48" rx="16" ry="25" fill={isCoriander ? '#4ADE80' : '#22C55E'} />
          <path d="M60 32V74M44 46L56 64M76 46L64 64" stroke="#DCFCE7" strokeWidth="2" strokeLinecap="round" strokeOpacity="0.7" />
          <rect x="49" y="84" width="22" height="7" rx="3.5" fill="#FF6B2C" />
        </g>
      );
    }

    case 'onion-red':
      return (
        <g>
          <path d="M60 28C63 38 86 48 86 72C86 89 74 100 60 100C46 100 34 89 34 72C34 48 57 38 60 28Z" fill="#9D174D" />
          <path d="M60 32C62 42 74 52 74 72C74 87 68 97 60 99" stroke="#F472B6" strokeWidth="2.5" strokeOpacity="0.45" />
          <path d="M60 32C58 42 46 52 46 72C46 87 52 97 60 99" stroke="#F472B6" strokeWidth="2.5" strokeOpacity="0.45" />
          <path d="M60 28L56 18M60 28L60 16M60 28L64 19" stroke="#BE185D" strokeWidth="2.5" strokeLinecap="round" />
        </g>
      );

    case 'potato-gold':
      return (
        <g>
          <ellipse cx="48" cy="70" rx="22" ry="17" transform="rotate(-12 48 70)" fill="#D4A36A" />
          <ellipse cx="74" cy="76" rx="20" ry="15" transform="rotate(14 74 76)" fill="#C69257" />
          <ellipse cx="62" cy="54" rx="18" ry="13" transform="rotate(-5 62 54)" fill="#DFB37B" />
          <circle cx="44" cy="68" r="1.8" fill="#8C5E2D" fillOpacity="0.5" />
          <circle cx="72" cy="74" r="1.8" fill="#8C5E2D" fillOpacity="0.5" />
          <circle cx="64" cy="53" r="1.5" fill="#8C5E2D" fillOpacity="0.5" />
        </g>
      );

    case 'banana-robusta':
      return (
        <g>
          <path d="M30 78C46 94 78 90 90 54C92 48 90 34 86 28C82 48 64 74 30 78Z" fill="#FACC15" stroke="#CA8A04" strokeWidth="1.5" />
          <path d="M24 68C42 84 72 78 84 44C86 38 84 26 80 22C76 40 58 64 24 68Z" fill="#FDE047" stroke="#CA8A04" strokeWidth="1.5" />
          <rect x="78" y="18" width="9" height="10" rx="3" fill="#713F12" />
        </g>
      );

    case 'chips-kettle':
    case 'nachos-cheese': {
      const isNachos = artwork === 'nachos-cheese';
      return (
        <g>
          <path d="M30 24H90L86 100H34L30 24Z" fill={isNachos ? '#EA580C' : '#0D8A4E'} />
          <rect x="28" y="20" width="64" height="9" rx="3" fill={isNachos ? '#C2410C' : '#086337'} />
          <rect x="32" y="94" width="56" height="8" rx="2" fill={isNachos ? '#C2410C' : '#086337'} />
          <circle cx="60" cy="60" r="19" fill="#FEF08A" />
          {isNachos ? (
            <path d="M60 46L73 70H47L60 46Z" fill="#F59E0B" stroke="#B45309" strokeWidth="1.5" />
          ) : (
            <ellipse cx="60" cy="60" rx="13" ry="9" transform="rotate(-15 60 60)" fill="#F59E0B" stroke="#B45309" strokeWidth="1.5" />
          )}
          <rect x="42" y="34" width="36" height="5" rx="2.5" fill="#FFFFFF" />
        </g>
      );
    }

    case 'makhana-roasted':
    case 'almonds-california': {
      const isAlmonds = artwork === 'almonds-california';
      return (
        <g>
          <rect x="32" y="34" width="56" height="66" rx="12" fill={isAlmonds ? '#FEF3C7' : '#FFF1F2'} stroke={isAlmonds ? '#D97706' : '#E11D48'} strokeWidth="2" />
          <rect x="36" y="22" width="48" height="12" rx="4" fill={isAlmonds ? '#92400E' : '#BE123C'} />
          <rect x="32" y="54" width="56" height="28" fill={isAlmonds ? '#D97706' : '#E11D48'} />
          <circle cx="48" cy="68" r="6" fill="#FFFFFF" fillOpacity="0.9" />
          <circle cx="60" cy="68" r="6" fill="#FFFFFF" fillOpacity="0.9" />
          <circle cx="72" cy="68" r="6" fill="#FFFFFF" fillOpacity="0.9" />
        </g>
      );
    }

    case 'cola-sparkling':
      return (
        <g>
          <rect x="38" y="24" width="44" height="76" rx="10" fill="#DC2626" />
          <rect x="41" y="20" width="38" height="7" rx="3" fill="#CBD5E1" />
          <path d="M38 56C48 48 72 64 82 56V70C72 78 48 62 38 70V56Z" fill="#FFFFFF" />
          <circle cx="52" cy="39" r="3" fill="#FCA5A5" />
          <circle cx="66" cy="43" r="2" fill="#FCA5A5" />
          <circle cx="70" cy="34" r="2.5" fill="#FCA5A5" />
        </g>
      );

    case 'orange-juice':
    case 'cold-brew':
    case 'coconut-water': {
      const fill = artwork === 'orange-juice' ? '#F97316' : artwork === 'cold-brew' ? '#5C3A21' : '#10B981';
      const cap = artwork === 'orange-juice' ? '#EA580C' : artwork === 'cold-brew' ? '#291A0E' : '#047857';
      return (
        <g>
          <path d="M48 26H72L78 44V94C78 98.4 74.4 102 70 102H50C45.6 102 42 98.4 42 94V44L48 26Z" fill={fill} />
          <rect x="47" y="18" width="26" height="9" rx="3" fill={cap} />
          <rect x="42" y="54" width="36" height="26" fill="#FFFFFF" fillOpacity="0.94" />
          <circle cx="60" cy="67" r="7" fill={fill} />
          <rect x="48" y="34" width="4" height="14" rx="2" fill="#FFFFFF" fillOpacity="0.4" />
        </g>
      );
    }

    case 'oats-rolled':
    case 'chakki-atta':
    case 'basmati-rice': {
      const bagColor = artwork === 'oats-rolled' ? '#2563EB' : artwork === 'chakki-atta' ? '#D97706' : '#0D8A4E';
      return (
        <g>
          <path d="M30 28C30 24.7 32.7 22 36 22H84C87.3 22 90 24.7 90 28L94 94C94 98.4 90.4 102 86 102H34C29.6 102 26 98.4 26 94L30 28Z" fill={bagColor} />
          <rect x="36" y="42" width="48" height="36" rx="8" fill="#FFFFFF" />
          <circle cx="60" cy="60" r="11" fill="#FEF3C7" />
          <path d="M54 64C58 55 62 55 66 64" stroke={bagColor} strokeWidth="3" strokeLinecap="round" />
          <rect x="42" y="29" width="36" height="5" rx="2.5" fill="#FFFFFF" fillOpacity="0.85" />
        </g>
      );
    }

    case 'noodles-masala':
      return (
        <g>
          <rect x="22" y="32" width="76" height="64" rx="8" fill="#FACC15" stroke="#CA8A04" strokeWidth="2" />
          <rect x="28" y="40" width="64" height="20" rx="5" fill="#DC2626" />
          <rect x="38" y="48" width="44" height="5" rx="2.5" fill="#FFFFFF" />
          <path d="M36 74C42 66 48 82 54 74C60 66 66 82 72 74C78 66 82 78 86 74" stroke="#B45309" strokeWidth="3.5" strokeLinecap="round" />
        </g>
      );

    case 'dark-chocolate':
      return (
        <g>
          <rect x="34" y="20" width="52" height="80" rx="6" fill="#3B1F16" />
          <rect x="40" y="26" width="17" height="14" rx="2" fill="#542C1F" />
          <rect x="63" y="26" width="17" height="14" rx="2" fill="#542C1F" />
          <rect x="40" y="44" width="17" height="14" rx="2" fill="#542C1F" />
          <rect x="63" y="44" width="17" height="14" rx="2" fill="#542C1F" />
          <rect x="32" y="54" width="56" height="46" rx="4" fill="#FF6B2C" />
          <rect x="42" y="68" width="36" height="6" rx="3" fill="#FFFFFF" />
          <rect x="48" y="79" width="24" height="4" rx="2" fill="#FED7AA" />
        </g>
      );

    case 'icecream-vanilla':
      return (
        <g>
          <path d="M30 46H90L84 96C83.5 99.4 80.7 102 77.3 102H42.7C39.3 102 36.5 99.4 36 96L30 46Z" fill="#FEF9C3" stroke="#EAB308" strokeWidth="2" />
          <rect x="26" y="36" width="68" height="12" rx="6" fill="#7C2D12" />
          <circle cx="60" cy="72" r="13" fill="#FFFFFF" />
          <circle cx="57" cy="70" r="1.5" fill="#78350F" />
          <circle cx="64" cy="74" r="1.5" fill="#78350F" />
        </g>
      );

    case 'cookies-choco':
      return (
        <g>
          <circle cx="54" cy="68" r="24" fill="#D99B52" stroke="#B47632" strokeWidth="2" />
          <circle cx="72" cy="52" r="20" fill="#E3AB66" stroke="#B47632" strokeWidth="2" />
          <circle cx="46" cy="64" r="3.5" fill="#451A03" />
          <circle cx="58" cy="76" r="3.5" fill="#451A03" />
          <circle cx="68" cy="48" r="3" fill="#451A03" />
          <circle cx="78" cy="56" r="3" fill="#451A03" />
          <circle cx="63" cy="58" r="2.5" fill="#451A03" />
        </g>
      );

    case 'filter-coffee':
    case 'green-tea': {
      const isTea = artwork === 'green-tea';
      return (
        <g>
          <rect x="30" y="28" width="60" height="72" rx="10" fill={isTea ? '#15803D' : '#451A03'} />
          <rect x="38" y="42" width="44" height="38" rx="6" fill="#FEFCE8" />
          <circle cx="60" cy="61" r="11" fill={isTea ? '#22C55E' : '#92400E'} />
          <path d="M55 61C58 56 62 56 65 61C62 66 58 66 55 61Z" fill="#FFFFFF" />
          <rect x="42" y="20" width="36" height="9" rx="3" fill={isTea ? '#0D5E2B' : '#290F02'} />
        </g>
      );
    }

    case 'mustard-oil':
    case 'dishwash-gel':
    case 'tomato-ketchup': {
      const body = artwork === 'mustard-oil' ? '#EAB308' : artwork === 'dishwash-gel' ? '#22C55E' : '#DC2626';
      const cap = artwork === 'mustard-oil' ? '#A16207' : artwork === 'dishwash-gel' ? '#15803D' : '#991B1B';
      return (
        <g>
          <path d="M47 26H73L80 46V94C80 98.4 76.4 102 72 102H48C43.6 102 40 98.4 40 94V46L47 26Z" fill={body} />
          <rect x="48" y="16" width="24" height="11" rx="3" fill={cap} />
          <rect x="44" y="54" width="32" height="28" rx="5" fill="#FFFFFF" />
          <rect x="50" y="64" width="20" height="4" rx="2" fill={body} />
          <rect x="53" y="72" width="14" height="3" rx="1.5" fill="#94A3B8" />
        </g>
      );
    }

    case 'peanut-butter':
    case 'herbal-balm': {
      const isBalm = artwork === 'herbal-balm';
      return (
        <g>
          <rect x="32" y="34" width="56" height="66" rx="12" fill={isBalm ? '#0D9488' : '#B45309'} />
          <rect x="35" y="20" width="50" height="14" rx="5" fill={isBalm ? '#115E59' : '#78350F'} />
          <rect x="32" y="50" width="56" height="32" fill="#FFFBEB" />
          <circle cx="60" cy="66" r="9" fill={isBalm ? '#14B8A6' : '#D97706'} />
          <rect x="57" y="61" width="6" height="10" rx="2" fill="#FFFFFF" />
          {isBalm && <rect x="55" y="63" width="10" height="6" rx="2" fill="#FFFFFF" />}
        </g>
      );
    }

    case 'baby-diapers':
      return (
        <g>
          <rect x="24" y="30" width="72" height="68" rx="12" fill="#E0F2FE" stroke="#7DD3FC" strokeWidth="2" />
          <rect x="24" y="30" width="72" height="20" rx="8" fill="#0284C7" />
          <rect x="42" y="38" width="36" height="4" rx="2" fill="#FFFFFF" />
          <path d="M40 64H80V74C80 82 71 88 60 88C49 88 40 82 40 74V64Z" fill="#FFFFFF" stroke="#38BDF8" strokeWidth="2" />
          <rect x="44" y="68" width="32" height="5" rx="2.5" fill="#BAE6FD" />
        </g>
      );

    case 'vitamin-c':
      return (
        <g>
          <rect x="36" y="34" width="48" height="66" rx="10" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="2" />
          <rect x="40" y="20" width="40" height="14" rx="4" fill="#0D9488" />
          <rect x="36" y="50" width="48" height="30" fill="#F0FDFA" />
          <circle cx="60" cy="65" r="10" fill="#FF6B2C" />
          <rect x="58" y="60" width="4" height="10" rx="1.5" fill="#FFFFFF" />
          <rect x="55" y="63" width="10" height="4" rx="1.5" fill="#FFFFFF" />
        </g>
      );

    case 'dog-kibble':
      return (
        <g>
          <path d="M30 24H90L94 94C94 98.4 90.4 102 86 102H34C29.6 102 26 98.4 26 94L30 24Z" fill="#FF6B2C" />
          <rect x="36" y="42" width="48" height="40" rx="8" fill="#FFF7ED" />
          <circle cx="60" cy="66" r="8" fill="#9A3412" />
          <circle cx="51" cy="56" r="4" fill="#9A3412" />
          <circle cx="60" cy="53" r="4" fill="#9A3412" />
          <circle cx="69" cy="56" r="4" fill="#9A3412" />
          <rect x="44" y="29" width="32" height="5" rx="2.5" fill="#FFFFFF" />
        </g>
      );
  }
}

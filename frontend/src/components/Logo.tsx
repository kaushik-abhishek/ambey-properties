import { Link } from 'react-router-dom';

export default function Logo({ className = "" }: { className?: string }) {
  return (
    <Link to="/" className={`flex flex-col items-center justify-center ${className} hover:opacity-90 transition-opacity`}>
      {/* Buildings SVG */}
      <svg width="60" height="36" viewBox="0 0 60 36" fill="none" xmlns="http://www.w3.org/2000/svg" className="mb-0.5">
        {/* Buildings */}
        <rect x="10" y="16" width="7" height="16" fill="#0F172A" />
        <rect x="18" y="8" width="8" height="24" fill="#C59D5F" />
        
        {/* Center tall building */}
        <rect x="27" y="0" width="10" height="32" fill="#0F172A" />
        {/* Center building window slits */}
        <rect x="30" y="4" width="1.5" height="28" fill="#E8D5B5" />
        <rect x="33" y="4" width="1.5" height="28" fill="#E8D5B5" />
        
        {/* Right buildings */}
        <rect x="38" y="11" width="7" height="21" fill="#C59D5F" />
        <rect x="46" y="18" width="6" height="14" fill="#0F172A" />
        
        {/* Triangle Roof / Swoosh elements */}
        <path d="M 0 36 Q 30 15 60 36" stroke="#C59D5F" strokeWidth="2.5" fill="none" strokeLinecap="round" />
        <path d="M 15 36 L 30 24 L 45 36" stroke="#0F172A" strokeWidth="2" fill="none" strokeLinejoin="round" />
        
        {/* Small center square window */}
        <rect x="28" y="30" width="2" height="2" fill="#C59D5F" />
        <rect x="31" y="30" width="2" height="2" fill="#C59D5F" />
        <rect x="28" y="33" width="2" height="2" fill="#C59D5F" />
        <rect x="31" y="33" width="2" height="2" fill="#C59D5F" />
      </svg>
      
      {/* AMBEY Text */}
      <div className="text-2xl sm:text-[28px] font-bold font-serif tracking-widest text-[#0F172A] leading-none mt-1.5">
        AMBEY
      </div>
      
      {/* PROPERTIES Text */}
      <div className="flex items-center gap-2 mt-1.5 w-full justify-center px-1">
        <div className="h-px w-full bg-[#C59D5F] opacity-80"></div>
        <div className="text-[9px] sm:text-[10px] tracking-[0.25em] font-sans text-[#C59D5F] leading-none uppercase whitespace-nowrap font-bold">
          Properties
        </div>
        <div className="h-px w-full bg-[#C59D5F] opacity-80"></div>
      </div>
    </Link>
  );
}

import React, { useState, useEffect, useRef } from 'react';
import { Camera, Upload, Check, RefreshCw, Sparkles, User } from 'lucide-react';

interface ProfilePhotoProps {
  size?: 'sm' | 'md' | 'lg' | 'xl' | 'full';
  className?: string;
  allowUpload?: boolean;
  showBadge?: boolean;
  badgeText?: string;
  rounded?: 'full' | '2xl' | 'xl' | 'lg';
}

export const DEFAULT_PORTRAIT_SVG = `data:image/svg+xml;utf8,${encodeURIComponent(`
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 480" width="100%" height="100%">
  <defs>
    <linearGradient id="bgGrad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#0f111a"/>
      <stop offset="50%" stop-color="#141724"/>
      <stop offset="100%" stop-color="#0a0b10"/>
    </linearGradient>
    <linearGradient id="skinGrad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#f0c29f"/>
      <stop offset="50%" stop-color="#e2aa82"/>
      <stop offset="100%" stop-color="#c98a60"/>
    </linearGradient>
    <linearGradient id="suitGrad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#1e2029"/>
      <stop offset="50%" stop-color="#11131a"/>
      <stop offset="100%" stop-color="#07080c"/>
    </linearGradient>
    <linearGradient id="hairGrad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#2a2226"/>
      <stop offset="40%" stop-color="#151318"/>
      <stop offset="100%" stop-color="#09080c"/>
    </linearGradient>
    <linearGradient id="glowGrad" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#ec4899" stop-opacity="0.3"/>
      <stop offset="50%" stop-color="#38bdf8" stop-opacity="0.2"/>
      <stop offset="100%" stop-color="#eab308" stop-opacity="0.3"/>
    </linearGradient>
    <filter id="softGlow" x="-20%" y="-20%" width="140%" height="140%">
      <feGaussianBlur stdDeviation="12" result="blur" />
      <feComposite in="SourceGraphic" in2="blur" operator="over" />
    </filter>
  </defs>

  <!-- Background Canvas -->
  <rect width="400" height="480" fill="url(#bgGrad)"/>
  
  <!-- Subtle Ambient Glow -->
  <circle cx="200" cy="180" r="140" fill="url(#glowGrad)" filter="url(#softGlow)" />

  <!-- Back Hair (Shoulder-length wavy hair flow) -->
  <path d="M110,130 C90,180 70,260 100,320 C115,340 140,340 145,300 C150,260 140,200 140,160 Z" fill="url(#hairGrad)" />
  <path d="M290,130 C310,180 330,260 300,320 C285,340 260,340 255,300 C250,260 260,200 260,160 Z" fill="url(#hairGrad)" />
  <path d="M120,200 C80,240 85,310 115,335 C130,345 150,320 145,280 Z" fill="#0d0c11"/>
  <path d="M280,200 C320,240 315,310 285,335 C270,345 250,320 255,280 Z" fill="#0d0c11"/>

  <!-- Neck -->
  <path d="M175,250 L175,320 C175,330 225,330 225,320 L225,250 Z" fill="url(#skinGrad)" />
  <!-- Neck shadow -->
  <path d="M175,250 C185,280 215,280 225,250 L225,268 C215,285 185,285 175,268 Z" fill="#b5764d" opacity="0.6"/>

  <!-- Crisp White Collared Dress Shirt -->
  <polygon points="160,320 200,390 240,320 225,315 200,340 175,315" fill="#f8fafc" />
  <polygon points="175,315 200,340 185,360 165,330" fill="#ffffff" stroke="#e2e8f0" stroke-width="1"/>
  <polygon points="225,315 200,340 215,360 235,330" fill="#f1f5f9" stroke="#cbd5e1" stroke-width="1"/>

  <!-- Black Necktie -->
  <polygon points="193,338 207,338 212,356 200,362 188,356" fill="#090a0f" />
  <polygon points="190,360 210,360 218,480 182,480" fill="#0f1118" stroke="#1f2430" stroke-width="1"/>

  <!-- Formal Tailored Suit Jacket / Blazer -->
  <!-- Left Shoulder & Lapel -->
  <path d="M50,480 C50,390 110,330 160,320 L195,430 L130,480 Z" fill="url(#suitGrad)" />
  <path d="M160,320 L196,425 L175,430 L130,345 Z" fill="#252936" stroke="#333a4d" stroke-width="0.5"/>
  <!-- Right Shoulder & Lapel -->
  <path d="M350,480 C350,390 290,330 240,320 L205,430 L270,480 Z" fill="url(#suitGrad)" />
  <path d="M240,320 L204,425 L225,430 L270,345 Z" fill="#1c1e28" stroke="#2c3242" stroke-width="0.5"/>

  <!-- Face Oval -->
  <path d="M135,160 C135,100 265,100 265,160 C265,225 240,265 200,268 C160,265 135,225 135,160 Z" fill="url(#skinGrad)" />

  <!-- Jawline contour -->
  <path d="M142,175 C145,230 165,262 200,267 C235,262 255,230 258,175" fill="none" stroke="#b5764d" stroke-width="1" opacity="0.4"/>

  <!-- Ears -->
  <path d="M132,170 C125,170 125,200 135,205 Z" fill="#dca078" />
  <path d="M268,170 C275,170 275,200 265,205 Z" fill="#dca078" />

  <!-- Eyes & Eyebrows -->
  <!-- Left Eyebrow -->
  <path d="M152,158 C162,152 178,154 185,158" fill="none" stroke="#161318" stroke-width="4" stroke-linecap="round"/>
  <!-- Right Eyebrow -->
  <path d="M215,158 C222,154 238,152 248,158" fill="none" stroke="#161318" stroke-width="4" stroke-linecap="round"/>
  
  <!-- Left Eye -->
  <ellipse cx="168" cy="172" rx="12" ry="7" fill="#ffffff" />
  <ellipse cx="169" cy="172" rx="6.5" ry="6.5" fill="#321e14" />
  <circle cx="170" cy="171" r="2.5" fill="#000000" />
  <circle cx="172" cy="169" r="1.5" fill="#ffffff" />
  <path d="M156,170 C162,165 174,165 180,170" fill="none" stroke="#1a1418" stroke-width="2" stroke-linecap="round"/>

  <!-- Right Eye -->
  <ellipse cx="232" cy="172" rx="12" ry="7" fill="#ffffff" />
  <ellipse cx="231" cy="172" rx="6.5" ry="6.5" fill="#321e14" />
  <circle cx="230" cy="171" r="2.5" fill="#000000" />
  <circle cx="232" cy="169" r="1.5" fill="#ffffff" />
  <path d="M220,170 C226,165 238,165 244,170" fill="none" stroke="#1a1418" stroke-width="2" stroke-linecap="round"/>

  <!-- Nose -->
  <path d="M200,165 L196,204 C192,207 197,212 200,212 C203,212 208,207 204,204 Z" fill="#cc8e66" opacity="0.8"/>
  <ellipse cx="193" cy="207" rx="3" ry="1.5" fill="#9e623d" opacity="0.6"/>
  <ellipse cx="207" cy="207" rx="3" ry="1.5" fill="#9e623d" opacity="0.6"/>

  <!-- Lips & Subtle Confident Smile -->
  <path d="M182,230 C190,233 210,233 218,230" fill="none" stroke="#a45844" stroke-width="3" stroke-linecap="round"/>
  <path d="M185,231 C193,237 207,237 215,231" fill="#b8634f" opacity="0.7"/>

  <!-- Subtle Chin Stubble / Definition -->
  <path d="M190,256 C195,258 205,258 210,256" fill="none" stroke="#5a3d2e" stroke-width="1.5" stroke-linecap="round" opacity="0.4"/>
  <circle cx="195" cy="254" r="0.8" fill="#33241b" opacity="0.5"/>
  <circle cx="200" cy="255" r="0.8" fill="#33241b" opacity="0.5"/>
  <circle cx="205" cy="254" r="0.8" fill="#33241b" opacity="0.5"/>

  <!-- Thick Front & Side Wavy Hair (Signature Hairstyle) -->
  <path d="M130,140 C110,100 160,55 200,55 C240,55 290,100 270,140 C265,115 250,90 200,88 C150,90 135,115 130,140 Z" fill="url(#hairGrad)" />
  
  <!-- Left Hair Volume & Waves -->
  <path d="M130,120 C105,130 95,170 105,220 C115,260 135,270 140,240 C145,210 130,180 135,150 Z" fill="url(#hairGrad)" />
  <path d="M135,100 C150,110 160,135 155,155 C150,130 140,115 135,100 Z" fill="#1f1a24" />
  
  <!-- Center Forehead Wavy Strands / Bangs -->
  <path d="M180,85 C170,110 155,135 150,145 C155,130 175,105 180,85 Z" fill="#18141d" />
  <path d="M200,85 C205,110 195,138 185,148 C195,130 205,105 200,85 Z" fill="#0f0d14" />
  <path d="M210,85 C225,110 240,135 245,145 C238,130 220,105 210,85 Z" fill="#18141d" />

  <!-- Right Hair Volume & Waves -->
  <path d="M270,120 C295,130 305,170 295,220 C285,260 265,270 260,240 C255,210 270,180 265,150 Z" fill="url(#hairGrad)" />
  <path d="M265,100 C250,110 240,135 245,155 C250,130 260,115 265,100 Z" fill="#1f1a24" />

  <!-- High-end Studio Lighting Overlays -->
  <ellipse cx="200" cy="120" rx="40" ry="15" fill="#ffffff" opacity="0.08" />
  <path d="M120,240 C110,260 120,280 130,290" fill="none" stroke="#ffffff" stroke-width="1" opacity="0.15"/>
  <path d="M280,240 C290,260 280,280 270,290" fill="none" stroke="#ffffff" stroke-width="1" opacity="0.15"/>
</svg>
`)}`;

export default function ProfilePhoto({
  size = 'md',
  className = '',
  allowUpload = true,
  showBadge = true,
  badgeText = 'BCA 2nd Year',
  rounded = '2xl',
}: ProfilePhotoProps) {
  const [photoUrl, setPhotoUrl] = useState<string>('');
  const [isHovered, setIsHovered] = useState(false);
  const [uploadSuccess, setUploadSuccess] = useState(false);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  // Load from localStorage on mount or listen to custom sync events
  useEffect(() => {
    const saved = localStorage.getItem('sayan_debnath_photo');
    if (saved) {
      setPhotoUrl(saved);
    } else {
      setPhotoUrl(DEFAULT_PORTRAIT_SVG);
    }

    const handleStorageChange = (e: StorageEvent) => {
      if (e.key === 'sayan_debnath_photo' && e.newValue) {
        setPhotoUrl(e.newValue);
      }
    };

    const handleCustomSync = (e: CustomEvent<string>) => {
      if (e.detail) {
        setPhotoUrl(e.detail);
      }
    };

    window.addEventListener('storage', handleStorageChange);
    window.addEventListener('sayan_photo_updated' as any, handleCustomSync);

    return () => {
      window.removeEventListener('storage', handleStorageChange);
      window.removeEventListener('sayan_photo_updated' as any, handleCustomSync);
    };
  }, []);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        const base64Data = event.target?.result as string;
        if (base64Data) {
          setPhotoUrl(base64Data);
          localStorage.setItem('sayan_debnath_photo', base64Data);
          window.dispatchEvent(new CustomEvent('sayan_photo_updated', { detail: base64Data }));
          setUploadSuccess(true);
          setTimeout(() => setUploadSuccess(false), 3000);
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const handleResetToDefault = (e: React.MouseEvent) => {
    e.stopPropagation();
    setPhotoUrl(DEFAULT_PORTRAIT_SVG);
    localStorage.removeItem('sayan_debnath_photo');
    window.dispatchEvent(new CustomEvent('sayan_photo_updated', { detail: DEFAULT_PORTRAIT_SVG }));
  };

  const sizeClasses = {
    sm: 'w-10 h-10',
    md: 'w-16 h-16',
    lg: 'w-32 h-32',
    xl: 'w-48 h-48 sm:w-56 sm:h-56',
    full: 'w-full aspect-[4/5] max-h-[420px]',
  };

  const roundedClasses = {
    full: 'rounded-full',
    '2xl': 'rounded-2xl',
    xl: 'rounded-xl',
    lg: 'rounded-lg',
  };

  return (
    <div 
      className={`relative group shrink-0 ${className}`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Hidden File Input for Custom Photo Upload */}
      <input
        type="file"
        ref={fileInputRef}
        onChange={handleFileChange}
        accept="image/*"
        className="hidden"
        id="sayan-photo-upload-input"
      />

      {/* Frame Container */}
      <div 
        className={`relative ${sizeClasses[size]} ${roundedClasses[rounded]} overflow-hidden p-[1.5px] bg-gradient-to-tr from-pink-500/40 via-sky-400/30 to-amber-300/30 shadow-2xl border border-white/10`}
      >
        <div className={`w-full h-full ${roundedClasses[rounded]} overflow-hidden bg-[#0A0B0E] relative flex items-center justify-center`}>
          <img
            src={photoUrl || DEFAULT_PORTRAIT_SVG}
            alt="Sayan Debnath - BCA 2nd Year • SVU Barrackpore"
            className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
            referrerPolicy="no-referrer"
            onError={() => {
              setPhotoUrl(DEFAULT_PORTRAIT_SVG);
            }}
          />

          {/* Atmospheric dark gradient overlay at bottom */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent pointer-events-none" />

          {/* Upload overlay when allowed and hovered */}
          {allowUpload && (
            <div 
              onClick={() => fileInputRef.current?.click()}
              className={`absolute inset-0 bg-black/70 backdrop-blur-sm flex flex-col items-center justify-center p-3 text-center cursor-pointer transition-opacity duration-200 ${
                isHovered ? 'opacity-100' : 'opacity-0 pointer-events-none'
              }`}
            >
              <div className="p-2.5 rounded-full bg-white/10 text-white border border-white/20 mb-1.5 shadow-lg group-hover:scale-110 transition-transform">
                <Camera className="w-4 h-4 text-pink-300" />
              </div>
              <p className="text-[11px] font-bold text-white uppercase tracking-wider">
                Upload My Photo
              </p>
              <p className="text-[9px] text-white/60 font-light mt-0.5">
                Click to choose image file
              </p>
            </div>
          )}

          {/* Reset button if custom photo was uploaded */}
          {photoUrl && photoUrl !== DEFAULT_PORTRAIT_SVG && isHovered && (
            <button
              onClick={handleResetToDefault}
              title="Reset to default portrait"
              className="absolute top-2 right-2 p-1.5 rounded-lg bg-black/60 hover:bg-black/90 text-white/80 hover:text-white border border-white/20 z-10 transition-colors"
            >
              <RefreshCw className="w-3 h-3" />
            </button>
          )}

          {/* Success Toast */}
          {uploadSuccess && (
            <div className="absolute top-2 left-2 right-2 p-1.5 rounded-lg bg-emerald-500/90 text-white text-[10px] font-bold flex items-center justify-center gap-1 shadow-lg animate-in fade-in">
              <Check className="w-3 h-3" />
              <span>Photo updated everywhere!</span>
            </div>
          )}
        </div>
      </div>

      {/* Floating Status Badge */}
      {showBadge && size !== 'sm' && (
        <div className="absolute -bottom-2.5 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full bg-[#0A0B0E]/90 border border-white/20 backdrop-blur-md shadow-xl flex items-center gap-1.5 whitespace-nowrap z-10">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
          <span className="text-[10px] font-bold text-white uppercase tracking-wider font-mono">
            {badgeText}
          </span>
        </div>
      )}
    </div>
  );
}

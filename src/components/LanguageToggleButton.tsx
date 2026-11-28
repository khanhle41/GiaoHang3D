import React from 'react';
import { pokoAudio } from '../game/audio';
import { useI18n } from '../game/i18n';

interface LanguageToggleButtonProps {
  variant?: 'terracotta' | 'pill' | 'dock';
  className?: string;
}

export const LanguageToggleButton: React.FC<LanguageToggleButtonProps> = ({
  variant = 'pill',
  className = '',
}) => {
  const { lang, t, toggleLang } = useI18n();

  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.currentTarget.blur();
    pokoAudio.playUiClick();
    toggleLang();
  };

  if (variant === 'terracotta') {
    return (
      <button
        type="button"
        data-testid="lang-toggle-btn"
        onClick={handleClick}
        aria-label={t.langToggleAria}
        title={t.langToggleAria}
        className={`pointer-events-auto relative h-12 px-3.5 rounded-[18px] bg-gradient-to-b from-[#F5803D] via-[#E45A25] to-[#CA4216] border-[3px] border-[#8B2A0E] shadow-[inset_0_2px_0_rgba(255,198,150,0.6),inset_0_-4px_0_#A33210,0_4px_0_rgba(62,21,6,0.45)] flex items-center gap-1.5 cursor-pointer transition-transform duration-150 ease-out hover:-translate-y-0.5 active:translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFF3B0] ${className}`}
      >
        <span
          className={`px-1.5 py-0.5 rounded-lg text-xs font-extrabold tracking-wide transition-colors ${
            lang === 'vi'
              ? 'bg-[#FFF8E3] text-[#8B290D] shadow-sm'
              : 'text-[#FFF8E3]/85'
          }`}
        >
          VI
        </span>
        <span className="text-[#FFD2A6] text-xs font-bold" aria-hidden="true">
          /
        </span>
        <span
          className={`px-1.5 py-0.5 rounded-lg text-xs font-extrabold tracking-wide transition-colors ${
            lang === 'en'
              ? 'bg-[#FFF8E3] text-[#8B290D] shadow-sm'
              : 'text-[#FFF8E3]/85'
          }`}
        >
          EN
        </span>
      </button>
    );
  }

  if (variant === 'dock') {
    return (
      <button
        type="button"
        tabIndex={-1}
        data-testid="lang-toggle-btn"
        onClick={handleClick}
        aria-label={t.langToggleAria}
        title={t.langToggleAria}
        className={`arcade-dock-tab rounded-r-[26px] md:rounded-r-[34px] pl-2.5 md:pl-3 pr-3 md:pr-4 pt-1.5 md:pt-2 pb-1 md:pb-1.5 flex flex-col items-center relative cursor-pointer ${className}`}
      >
        <svg
          viewBox="0 0 40 40"
          className="w-8 h-8 md:w-11 md:h-11 drop-shadow-sm"
          fill="none"
          aria-hidden="true"
        >
          <circle
            cx="20"
            cy="20"
            r="15.5"
            fill="#29b6f6"
            stroke="#140c04"
            strokeWidth="3.2"
          />
          <ellipse
            cx="20"
            cy="20"
            rx="7"
            ry="15.5"
            stroke="#140c04"
            strokeWidth="2.4"
            fill="#7be0ff"
            fillOpacity="0.45"
          />
          <path
            d="M5.5 16h29M5.5 24h29"
            stroke="#140c04"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
        </svg>
        <span className="-mt-1 md:-mt-1.5 arcade-stroke-sm text-[#ffee1f] text-[11px] md:text-sm uppercase leading-none">
          {lang === 'vi' ? 'VI / EN' : 'EN / VI'}
        </span>
      </button>
    );
  }

  return (
    <button
      type="button"
      data-testid="lang-toggle-btn"
      onClick={handleClick}
      aria-label={t.langToggleAria}
      title={t.langToggleAria}
      className={`pointer-events-auto arcade-pill-brown rounded-full px-2 py-1 flex items-center gap-1 cursor-pointer transition-transform hover:-translate-y-0.5 active:translate-y-0.5 ${className}`}
    >
      <span
        className={`px-2 py-0.5 rounded-full text-[11px] font-extrabold leading-none transition-colors ${
          lang === 'vi'
            ? 'bg-[#ffe524] text-[#140c04]'
            : 'text-[#fff6de]/80'
        }`}
      >
        VI
      </span>
      <span
        className={`px-2 py-0.5 rounded-full text-[11px] font-extrabold leading-none transition-colors ${
          lang === 'en'
            ? 'bg-[#ffe524] text-[#140c04]'
            : 'text-[#fff6de]/80'
        }`}
      >
        EN
      </span>
    </button>
  );
};

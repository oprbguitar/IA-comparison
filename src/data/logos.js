/**
 * Logotipos vectoriales estilizados para cada laboratorio y ecosistema de IA.
 * Diseñados para nitidez total en pantallas móviles/Retina y compatibilidad con temas claro/oscuro.
 */

export const BRAND_LOGOS = {
  openai: {
    name: 'OpenAI',
    color: '#10a37f',
    svg: `<svg viewBox="0 0 32 32" fill="none" aria-hidden="true">
      <rect width="32" height="32" rx="8" fill="#10a37f" fill-opacity="0.14"/>
      <g stroke="#10a37f" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <path d="M16 7.5a4.5 4.5 0 0 1 4.1 2.6l2.5 1.4a4.5 4.5 0 0 1 1.6 6.1l-1.4 2.5a4.5 4.5 0 0 1-5.8 1.9l-2.5 1.4a4.5 4.5 0 0 1-6.1-1.6l-1.4-2.5a4.5 4.5 0 0 1 1.6-6.1l1.4-2.5A4.5 4.5 0 0 1 16 7.5Z"/>
        <circle cx="16" cy="16" r="3.4"/>
      </g>
    </svg>`
  },
  anthropic: {
    name: 'Anthropic / Claude',
    color: '#d97757',
    svg: `<svg viewBox="0 0 32 32" fill="none" aria-hidden="true">
      <rect width="32" height="32" rx="8" fill="#d97757" fill-opacity="0.15"/>
      <path d="M16 6.5v19M6.5 16h19M9.3 9.3l13.4 13.4M22.7 9.3L9.3 22.7" stroke="#d97757" stroke-width="2.2" stroke-linecap="round"/>
      <circle cx="16" cy="16" r="2.6" fill="#d97757"/>
    </svg>`
  },
  google: {
    name: 'Google DeepMind / Gemini',
    color: '#2563eb',
    svg: `<svg viewBox="0 0 32 32" fill="none" aria-hidden="true">
      <rect width="32" height="32" rx="8" fill="#2563eb" fill-opacity="0.14"/>
      <path d="M16 5.5C16.8 11.4 20.6 15.2 26.5 16C20.6 16.8 16.8 20.6 16 26.5C15.2 20.6 11.4 16.8 5.5 16C11.4 15.2 15.2 11.4 16 5.5Z" fill="#2563eb"/>
    </svg>`
  },
  meta: {
    name: 'Meta / Llama',
    color: '#0284c7',
    svg: `<svg viewBox="0 0 32 32" fill="none" aria-hidden="true">
      <rect width="32" height="32" rx="8" fill="#0284c7" fill-opacity="0.14"/>
      <path d="M6.5 19.5c0-4.2 2.7-8.5 5.4-8.5 2.1 0 3.4 2.1 4.1 3.7.7-1.6 2-3.7 4.1-3.7 2.7 0 5.4 4.3 5.4 8.5 0 2.1-1.3 3.5-3.1 3.5-1.9 0-3.3-1.4-5.2-4.6l-1.2-2-1.2 2c-1.9 3.2-3.3 4.6-5.2 4.6-1.8 0-3.1-1.4-3.1-3.5Z" stroke="#0284c7" stroke-width="2.3" stroke-linejoin="round"/>
    </svg>`
  },
  xai: {
    name: 'xAI / Grok',
    color: '#334155',
    svg: `<svg viewBox="0 0 32 32" fill="none" aria-hidden="true">
      <rect width="32" height="32" rx="8" fill="#64748b" fill-opacity="0.16"/>
      <path d="M8.5 23.5L22 8.5M10 9.5l5.5 6.8M17.5 18.2l5 5.3" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/>
      <circle cx="22.5" cy="9.5" r="2" fill="#f97316"/>
    </svg>`
  },
  deepseek: {
    name: 'DeepSeek',
    color: '#1d4ed8',
    svg: `<svg viewBox="0 0 32 32" fill="none" aria-hidden="true">
      <rect width="32" height="32" rx="8" fill="#1d4ed8" fill-opacity="0.14"/>
      <path d="M7 18.5c1.5-5.5 6.2-9 11.4-8.5 3.6.3 6.2 2.7 6.6 5.8-2.3-.8-4.5-.5-6.2.8 1.5 1.1 2.2 2.7 1.8 4.4-2.8 1.4-6.7 1.6-10.2.3-1.4-.5-2.6-1.4-3.4-2.8Z" fill="#1d4ed8"/>
      <circle cx="18.2" cy="13.8" r="1.3" fill="#ffffff"/>
    </svg>`
  },
  qwen: {
    name: 'Alibaba Qwen',
    color: '#0f766e',
    svg: `<svg viewBox="0 0 32 32" fill="none" aria-hidden="true">
      <rect width="32" height="32" rx="8" fill="#0f766e" fill-opacity="0.14"/>
      <polygon points="16,6 24.5,11 24.5,21 16,26 7.5,21 7.5,11" stroke="#0f766e" stroke-width="2.2" fill="none"/>
      <circle cx="16" cy="16" r="3.6" fill="#0f766e"/>
      <path d="M18.6 18.6l3.4 3.4" stroke="#0f766e" stroke-width="2.3" stroke-linecap="round"/>
    </svg>`
  },
  mistral: {
    name: 'Mistral AI (Europa)',
    color: '#ea580c',
    svg: `<svg viewBox="0 0 32 32" fill="none" aria-hidden="true">
      <rect width="32" height="32" rx="8" fill="#ea580c" fill-opacity="0.14"/>
      <rect x="7" y="8" width="4" height="4" fill="#facc15"/>
      <rect x="21" y="8" width="4" height="4" fill="#facc15"/>
      <rect x="7" y="12" width="8" height="4" fill="#fb923c"/>
      <rect x="17" y="12" width="8" height="4" fill="#fb923c"/>
      <rect x="7" y="16" width="18" height="4" fill="#ea580c"/>
      <rect x="7" y="20" width="4" height="4" fill="#c2410c"/>
      <rect x="14" y="20" width="4" height="4" fill="#c2410c"/>
      <rect x="21" y="20" width="4" height="4" fill="#c2410c"/>
    </svg>`
  },
  zhipu: {
    name: 'Zhipu AI / GLM',
    color: '#0369a1',
    svg: `<svg viewBox="0 0 32 32" fill="none" aria-hidden="true">
      <rect width="32" height="32" rx="8" fill="#0369a1" fill-opacity="0.14"/>
      <path d="M9 10h14L9 22h14" stroke="#0369a1" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
      <circle cx="9" cy="10" r="2" fill="#0369a1"/>
      <circle cx="23" cy="22" r="2" fill="#0369a1"/>
    </svg>`
  },
  kimi: {
    name: 'Moonshot AI / Kimi',
    color: '#0ea5e9',
    svg: `<svg viewBox="0 0 32 32" fill="none" aria-hidden="true">
      <rect width="32" height="32" rx="8" fill="#0ea5e9" fill-opacity="0.14"/>
      <path d="M21.8 19.6A7.5 7.5 0 0 1 12.4 10.2a7.5 7.5 0 1 0 9.4 9.4Z" fill="#0ea5e9"/>
      <circle cx="21.5" cy="10.5" r="2" fill="#f59e0b"/>
    </svg>`
  },
  huggingface: {
    name: 'Hugging Face / Open Source',
    color: '#d97706',
    svg: `<svg viewBox="0 0 32 32" fill="none" aria-hidden="true">
      <rect width="32" height="32" rx="8" fill="#f59e0b" fill-opacity="0.16"/>
      <circle cx="16" cy="16" r="8.5" fill="#fbbf24" stroke="#b45309" stroke-width="1.6"/>
      <circle cx="13" cy="14" r="1.2" fill="#451a03"/>
      <circle cx="19" cy="14" r="1.2" fill="#451a03"/>
      <path d="M12.5 18.2c1 1.6 6 1.6 7 0" stroke="#451a03" stroke-width="1.6" stroke-linecap="round"/>
    </svg>`
  }
};

export function renderLogo(logoKey, size = 36) {
  const brand = BRAND_LOGOS[logoKey] || BRAND_LOGOS.huggingface;
  return `<span class="brand-logo" style="width:${size}px;height:${size}px" title="${brand.name}">${brand.svg}</span>`;
}

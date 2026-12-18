const HKO_RHR_URL =
  "https://data.weather.gov.hk/weatherAPI/opendata/weather.php?dataType=rhrread&lang=tc";
const HKO_WARN_URL =
  "https://data.weather.gov.hk/weatherAPI/opendata/weather.php?dataType=warnsum&lang=tc";

const TUEN_MUN_STATIONS = ["屯門", "元朗公園", "流浮山", "香港天文台"];
const RAIN_ICON_CODES = new Set([53, 54, 62, 63, 64, 65]);

const WEATHER_CAPTIONS = {
  50: "陽光充沛",
  51: "間有陽光",
  52: "短暫陽光",
  53: "間有陽光幾陣驟雨",
  54: "短暫陽光有驟雨",
  60: "多雲",
  61: "密雲",
  62: "微雨",
  63: "有雨",
  64: "大雨",
  65: "雷暴",
  70: "天色良好",
  71: "天色良好",
  72: "天色良好",
  73: "天色良好",
  74: "天色良好",
  75: "天色良好",
  76: "大致多雲",
  77: "天色大致良好",
  80: "大風",
  81: "乾燥",
  82: "潮濕",
  83: "霧",
  84: "薄霧",
  85: "煙霞",
  90: "炎熱",
  91: "溫暖",
  92: "清涼",
  93: "寒冷",
};

const WEATHER_SVGS = {
  sun: `<svg viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="10" cy="10" r="4.2" fill="#d9941e"/>
    <path d="M10 2.2v2.1M10 15.7v2.1M2.2 10h2.1M15.7 10h2.1M4.5 4.5l1.5 1.5M14 14l1.5 1.5M15.5 4.5L14 6M6 14l-1.5 1.5" stroke="#d9941e" stroke-width="1.6" stroke-linecap="round"/>
  </svg>`,
  sunCloud: `<svg viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="7.2" cy="7.2" r="3.1" fill="#d9941e"/>
    <path d="M7.2 1.8v1.4M2 7.2h1.4M3.5 3.5l1 1M10.9 3.5l-1 1" stroke="#d9941e" stroke-width="1.4" stroke-linecap="round"/>
    <path d="M7.2 15.8h7.1a3.2 3.2 0 0 0 .3-6.4 4.3 4.3 0 0 0-8.2 1.1A2.7 2.7 0 0 0 7.2 15.8Z" fill="currentColor" fill-opacity="0.72"/>
  </svg>`,
  sunRain: `<svg viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="6.8" cy="6.2" r="2.7" fill="#d9941e"/>
    <path d="M6.8 13.4h7.3a2.9 2.9 0 0 0 .2-5.8 4 4 0 0 0-7.6 1A2.5 2.5 0 0 0 6.8 13.4Z" fill="currentColor" fill-opacity="0.72"/>
    <path d="M7.5 15.2l-1 2.4M11 15.2l-1 2.4M14.5 15.2l-1 2.4" stroke="#2c7da0" stroke-width="1.5" stroke-linecap="round"/>
  </svg>`,
  cloud: `<svg viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M6.2 15.2h8a3.4 3.4 0 0 0 .3-6.8 4.7 4.7 0 0 0-9 1.2 2.9 2.9 0 0 0 .7 5.6Z" fill="currentColor" fill-opacity="0.72"/>
  </svg>`,
  rain: `<svg viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M6 12.8h8.1a3.1 3.1 0 0 0 .3-6.2 4.4 4.4 0 0 0-8.4 1.1A2.7 2.7 0 0 0 6 12.8Z" fill="currentColor" fill-opacity="0.75"/>
    <path d="M7 14.8l-1.1 2.8M10.5 14.8l-1.1 2.8M14 14.8l-1.1 2.8" stroke="#2c7da0" stroke-width="1.6" stroke-linecap="round"/>
  </svg>`,
  heavyRain: `<svg viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M5.8 12.2h8.3a3.1 3.1 0 0 0 .3-6.2 4.4 4.4 0 0 0-8.4 1.1 2.7 2.7 0 0 0-.2 5.1Z" fill="currentColor" fill-opacity="0.85"/>
    <path d="M6.2 14.2l-1.3 3.4M9.4 14.2l-1.3 3.4M12.6 14.2l-1.3 3.4M15.6 14.2l-1.3 3.4" stroke="#1f6f96" stroke-width="1.6" stroke-linecap="round"/>
  </svg>`,
  storm: `<svg viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M5.8 12.2h8.3a3.1 3.1 0 0 0 .3-6.2 4.4 4.4 0 0 0-8.4 1.1 2.7 2.7 0 0 0-.2 5.1Z" fill="currentColor" fill-opacity="0.82"/>
    <path d="M10.8 12.6l-2.1 3h2l-1.1 2.8 3.4-3.7h-2l.8-2.1Z" fill="#d9941e"/>
  </svg>`,
  moon: `<svg viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M14.8 12.9A5.8 5.8 0 0 1 8.1 4.2a6 6 0 1 0 6.7 8.7Z" fill="#c79b3b"/>
  </svg>`,
  moonCloud: `<svg viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M11.6 8.5A4.2 4.2 0 0 1 6.8 2.5a4.4 4.4 0 1 0 4.8 6Z" fill="#c79b3b"/>
    <path d="M6.8 15.8h7.3a3.1 3.1 0 0 0 .3-6.2 4.2 4.2 0 0 0-8 1.1 2.6 2.6 0 0 0 .4 5.1Z" fill="currentColor" fill-opacity="0.72"/>
  </svg>`,
  wind: `<svg viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M2.5 7.5h10.2a2 2 0 1 0-1.9-2.6M2.5 11h12.6a2.1 2.1 0 1 1-2 2.7M2.5 14.4h7.4" stroke="currentColor" stroke-opacity="0.8" stroke-width="1.6" stroke-linecap="round"/>
  </svg>`,
  fog: `<svg viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M3 6.5h14M4.5 10h12.5M2.5 13.5h13" stroke="currentColor" stroke-opacity="0.7" stroke-width="1.7" stroke-linecap="round"/>
  </svg>`,
  humid: `<svg viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M10 2.8C10 2.8 5 8.6 5 12.2a5 5 0 0 0 10 0C15 8.6 10 2.8 10 2.8Z" fill="#2c7da0"/>
  </svg>`,
  hot: `<svg viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="10" cy="10" r="4.5" fill="#d9481e"/>
    <path d="M10 2v2.2M10 15.8V18M2 10h2.2M15.8 10H18M4.3 4.3l1.6 1.6M14.1 14.1l1.6 1.6M15.7 4.3l-1.6 1.6M5.9 14.1l-1.6 1.6" stroke="#d9481e" stroke-width="1.6" stroke-linecap="round"/>
  </svg>`,
  cold: `<svg viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M10 2.5v15M3.5 6.2l13 7.6M16.5 6.2l-13 7.6" stroke="#2874b8" stroke-width="1.7" stroke-linecap="round"/>
  </svg>`,
};

// All 21 official HKO weather warning symbols (+ WTCPRE8 & fallback)
const WARNING_META = {
  TC1: {
    order: 1,
    label: "一號戒備信號",
    svg: `<svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
      <rect x="0.8" y="0.8" width="22.4" height="22.4" rx="4" fill="#ffffff" stroke="#222222" stroke-width="1.6"/>
      <path d="M5.5 8.2L7.6 6.8V17.2M5.4 17.2H9.6" stroke="#111111" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
      <path d="M12.2 7.2H20.2M16.2 7.2V17.2" stroke="#111111" stroke-width="2.4" stroke-linecap="round"/>
    </svg>`,
  },
  TC3: {
    order: 2,
    label: "三號強風信號",
    svg: `<svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
      <rect x="0.8" y="0.8" width="22.4" height="22.4" rx="4" fill="#ffffff" stroke="#222222" stroke-width="1.6"/>
      <path d="M4.5 7.6C5 6.8 6 6.5 7.1 6.5C8.6 6.5 9.6 7.4 9.6 8.8C9.6 10 8.7 10.9 7.2 11.2C8.9 11.5 9.9 12.5 9.9 14.1C9.9 15.8 8.6 17 6.9 17C5.6 17 4.6 16.5 4.1 15.6" stroke="#111111" stroke-width="2" stroke-linecap="round" fill="none"/>
      <path d="M16.2 6.8V16.8M12.2 16.8H20.2" stroke="#111111" stroke-width="2.4" stroke-linecap="round"/>
    </svg>`,
  },
  TC8NE: {
    order: 3,
    label: "八號東北烈風或暴風信號",
    svg: `<svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
      <rect x="0.9" y="0.9" width="22.2" height="22.2" rx="4" fill="#fff7f5" stroke="#c62828" stroke-width="1.8"/>
      <circle cx="7.1" cy="9.1" r="2.3" stroke="#111111" stroke-width="1.9" fill="none"/>
      <circle cx="7.1" cy="14.3" r="2.7" stroke="#111111" stroke-width="1.9" fill="none"/>
      <polygon points="16.4,5.2 12.6,11.2 20.2,11.2" fill="#111111"/>
      <polygon points="16.4,12.2 12.6,18.2 20.2,18.2" fill="#111111"/>
    </svg>`,
  },
  TC8NW: {
    order: 3,
    label: "八號西北烈風或暴風信號",
    svg: `<svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
      <rect x="0.9" y="0.9" width="22.2" height="22.2" rx="4" fill="#fff7f5" stroke="#c62828" stroke-width="1.8"/>
      <circle cx="7.1" cy="9.1" r="2.3" stroke="#111111" stroke-width="1.9" fill="none"/>
      <circle cx="7.1" cy="14.3" r="2.7" stroke="#111111" stroke-width="1.9" fill="none"/>
      <polygon points="16.4,7.2 12.2,16.5 20.6,16.5" fill="#111111"/>
    </svg>`,
  },
  TC8SE: {
    order: 3,
    label: "八號東南烈風或暴風信號",
    svg: `<svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
      <rect x="0.9" y="0.9" width="22.2" height="22.2" rx="4" fill="#fff7f5" stroke="#c62828" stroke-width="1.8"/>
      <circle cx="7.1" cy="9.1" r="2.3" stroke="#111111" stroke-width="1.9" fill="none"/>
      <circle cx="7.1" cy="14.3" r="2.7" stroke="#111111" stroke-width="1.9" fill="none"/>
      <polygon points="12.6,5.8 20.2,5.8 16.4,11.8" fill="#111111"/>
      <polygon points="12.6,12.8 20.2,12.8 16.4,18.8" fill="#111111"/>
    </svg>`,
  },
  TC8SW: {
    order: 3,
    label: "八號西南烈風或暴風信號",
    svg: `<svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
      <rect x="0.9" y="0.9" width="22.2" height="22.2" rx="4" fill="#fff7f5" stroke="#c62828" stroke-width="1.8"/>
      <circle cx="7.1" cy="9.1" r="2.3" stroke="#111111" stroke-width="1.9" fill="none"/>
      <circle cx="7.1" cy="14.3" r="2.7" stroke="#111111" stroke-width="1.9" fill="none"/>
      <polygon points="12.2,7.5 20.6,7.5 16.4,16.8" fill="#111111"/>
    </svg>`,
  },
  TC9: {
    order: 4,
    label: "九號烈風或暴風風力增強信號",
    svg: `<svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
      <rect x="0.9" y="0.9" width="22.2" height="22.2" rx="4" fill="#fff0ed" stroke="#b71c1c" stroke-width="2"/>
      <circle cx="7.1" cy="9.6" r="2.6" stroke="#111111" stroke-width="1.9" fill="none"/>
      <path d="M9.7 9.6V14.2C9.7 16.1 8.4 17.2 6.7 17.2C5.7 17.2 4.9 16.8 4.5 16.1" stroke="#111111" stroke-width="1.9" stroke-linecap="round" fill="none"/>
      <polygon points="12.5,5.6 20.3,5.6 16.4,12" fill="#111111"/>
      <polygon points="16.4,12 12.5,18.4 20.3,18.4" fill="#111111"/>
    </svg>`,
  },
  TC10: {
    order: 5,
    label: "十號颶風信號",
    svg: `<svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
      <rect x="0.9" y="0.9" width="22.2" height="22.2" rx="4" fill="#b71c1c" stroke="#7f0000" stroke-width="1.6"/>
      <path d="M4.3 7.5V16.5M8.8 7.5C7.3 7.5 6.5 9.1 6.5 12C6.5 14.9 7.3 16.5 8.8 16.5C10.3 16.5 11.1 14.9 11.1 12C11.1 9.1 10.3 7.5 8.8 7.5Z" stroke="#ffffff" stroke-width="1.9" stroke-linecap="round" fill="none"/>
      <path d="M16.9 7.2V16.8M13.1 12H20.7" stroke="#ffffff" stroke-width="2.6" stroke-linecap="round"/>
    </svg>`,
  },
  WTCPRE8: {
    order: 6,
    label: "預警八號熱帶氣旋警告信號之特別報告",
    svg: `<svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
      <rect x="0.9" y="0.9" width="22.2" height="22.2" rx="4" fill="#fff4e5" stroke="#c62828" stroke-width="1.8" stroke-dasharray="3 1.8"/>
      <circle cx="12" cy="9.2" r="2.4" stroke="#b71c1c" stroke-width="2" fill="none"/>
      <circle cx="12" cy="14.6" r="2.9" stroke="#b71c1c" stroke-width="2" fill="none"/>
    </svg>`,
  },
  WRAINA: {
    order: 10,
    label: "黃色暴雨警告信號",
    svg: `<svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
      <rect x="0.8" y="0.8" width="22.4" height="22.4" rx="4" fill="#f6be18" stroke="#8c6500" stroke-width="1.5"/>
      <path d="M7.1 13.3H17a3.2 3.2 0 0 0 .3-6.4 4.6 4.6 0 0 0-8.8 1.2 2.8 2.8 0 0 0-1.4 5.2Z" fill="#1b1916"/>
      <path d="M8.2 15.5l-1.3 3.4M12.2 15.5l-1.3 3.4M16.2 15.5l-1.3 3.4" stroke="#1b1916" stroke-width="1.9" stroke-linecap="round"/>
    </svg>`,
  },
  WRAINR: {
    order: 11,
    label: "紅色暴雨警告信號",
    svg: `<svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
      <rect x="0.8" y="0.8" width="22.4" height="22.4" rx="4" fill="#d92626" stroke="#8e1414" stroke-width="1.5"/>
      <path d="M7.1 13.3H17a3.2 3.2 0 0 0 .3-6.4 4.6 4.6 0 0 0-8.8 1.2 2.8 2.8 0 0 0-1.4 5.2Z" fill="#ffffff"/>
      <path d="M8.2 15.5l-1.3 3.4M12.2 15.5l-1.3 3.4M16.2 15.5l-1.3 3.4" stroke="#ffffff" stroke-width="1.9" stroke-linecap="round"/>
    </svg>`,
  },
  WRAINB: {
    order: 12,
    label: "黑色暴雨警告信號",
    svg: `<svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
      <rect x="0.8" y="0.8" width="22.4" height="22.4" rx="4" fill="#141414" stroke="#a8a298" stroke-width="1.5"/>
      <path d="M7.1 13.3H17a3.2 3.2 0 0 0 .3-6.4 4.6 4.6 0 0 0-8.8 1.2 2.8 2.8 0 0 0-1.4 5.2Z" fill="#ffffff"/>
      <path d="M7.6 15.4l-1.4 3.6M11 15.4l-1.4 3.6M14.4 15.4l-1.4 3.6M17.6 15.4l-1.4 3.6" stroke="#ffffff" stroke-width="1.8" stroke-linecap="round"/>
    </svg>`,
  },
  WTS: {
    order: 13,
    label: "雷暴警告",
    svg: `<svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
      <rect x="0.8" y="0.8" width="22.4" height="22.4" rx="4" fill="#f8cc28" stroke="#856200" stroke-width="1.5"/>
      <path d="M13.6 3.8L6.8 12.8H12L10.2 20.2L17.6 10.6H12.4L13.6 3.8Z" fill="#171512"/>
    </svg>`,
  },
  WFNTSA: {
    order: 14,
    label: "新界北部水浸特別報告",
    svg: `<svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
      <rect x="0.8" y="0.8" width="22.4" height="22.4" rx="4" fill="#edf7fc" stroke="#1c6ca8" stroke-width="1.6"/>
      <path d="M5.5 11.2L12 5.6l6.5 5.6M7.6 9.8v5.4h8.8V9.8" stroke="#1c3b57" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
      <path d="M3.5 16.4c1.8 1.3 3.6 1.3 5.4 0 1.8-1.3 3.6-1.3 5.4 0 1.8 1.3 3.6 1.3 6.2 0M3.5 19.3c1.8 1.2 3.6 1.2 5.4 0 1.8-1.2 3.6-1.2 5.4 0 1.8 1.2 3.6 1.2 6.2 0" stroke="#1877b8" stroke-width="1.8" stroke-linecap="round" fill="none"/>
    </svg>`,
  },
  WL: {
    order: 15,
    label: "山泥傾瀉警告",
    svg: `<svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
      <rect x="0.8" y="0.8" width="22.4" height="22.4" rx="4" fill="#fdf3dc" stroke="#8a4f19" stroke-width="1.6"/>
      <polygon points="3,5 3,20 15.5,20" fill="#8a4f19"/>
      <circle cx="12.2" cy="8.2" r="1.5" fill="#5c3310"/>
      <circle cx="15.8" cy="11.8" r="1.8" fill="#5c3310"/>
      <circle cx="18.5" cy="16.2" r="1.6" fill="#5c3310"/>
    </svg>`,
  },
  WMSGNL: {
    order: 16,
    label: "強烈季候風信號",
    svg: `<svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
      <rect x="0.8" y="0.8" width="22.4" height="22.4" rx="4" fill="#ffffff" stroke="#262626" stroke-width="1.6"/>
      <circle cx="9.2" cy="12" r="5" fill="#141414"/>
      <path d="M15.2 8.8h4.6M15.8 12h4.6M15.2 15.2h3.8" stroke="#141414" stroke-width="1.9" stroke-linecap="round"/>
    </svg>`,
  },
  WCOLD: {
    order: 17,
    label: "寒冷天氣警告",
    svg: `<svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
      <rect x="0.8" y="0.8" width="22.4" height="22.4" rx="4" fill="#1b5fb8" stroke="#124385" stroke-width="1.5"/>
      <path d="M12 4.4v15.2M5.4 8.2l13.2 7.6M18.6 8.2L5.4 15.8M9.8 6.1L12 8l2.2-1.9M9.8 17.9L12 16l2.2 1.9" stroke="#ffffff" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
    </svg>`,
  },
  WHOT: {
    order: 18,
    label: "酷熱天氣警告",
    svg: `<svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
      <rect x="0.8" y="0.8" width="22.4" height="22.4" rx="4" fill="#e04819" stroke="#9c2c0b" stroke-width="1.5"/>
      <circle cx="12" cy="12" r="4.3" fill="#ffe066"/>
      <path d="M12 3.8v2.3M12 17.9v2.3M3.8 12h2.3M17.9 12h2.3M6.2 6.2l1.6 1.6M16.2 16.2l1.6 1.6M17.8 6.2l-1.6 1.6M7.8 16.2l-1.6 1.6" stroke="#ffe066" stroke-width="1.8" stroke-linecap="round"/>
    </svg>`,
  },
  WFROST: {
    order: 19,
    label: "霜凍警告",
    svg: `<svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
      <rect x="0.8" y="0.8" width="22.4" height="22.4" rx="4" fill="#e6f6ff" stroke="#1877b8" stroke-width="1.6"/>
      <path d="M12 4.8v10.8M7.3 7.5l9.4 5.4M16.7 7.5l-9.4 5.4M4.5 18.4h15" stroke="#1565a3" stroke-width="1.8" stroke-linecap="round"/>
    </svg>`,
  },
  WFIREY: {
    order: 20,
    label: "黃色火災危險警告",
    svg: `<svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
      <rect x="0.8" y="0.8" width="22.4" height="22.4" rx="4" fill="#f8cc28" stroke="#8f6600" stroke-width="1.5"/>
      <path d="M12.4 4.2c.6 3.2-2.6 4.7-2.2 7.5.2 1.4 1.3 2.3 2.5 2.1-.3-1.4.7-2.6 1.8-3.2 1.8 1.9 2.7 4 2.1 6.3-.6 2.1-2.5 3.3-4.7 3.3-3 0-5.2-2.2-5.1-5.2.1-3.3 2.8-5.3 3.7-7.7.4-1 .5-2.1 1.9-3.1Z" fill="#c92a1d"/>
    </svg>`,
  },
  WFIRER: {
    order: 21,
    label: "紅色火災危險警告",
    svg: `<svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
      <rect x="0.8" y="0.8" width="22.4" height="22.4" rx="4" fill="#d92626" stroke="#8e1414" stroke-width="1.5"/>
      <path d="M12.4 4.2c.6 3.2-2.6 4.7-2.2 7.5.2 1.4 1.3 2.3 2.5 2.1-.3-1.4.7-2.6 1.8-3.2 1.8 1.9 2.7 4 2.1 6.3-.6 2.1-2.5 3.3-4.7 3.3-3 0-5.2-2.2-5.1-5.2.1-3.3 2.8-5.3 3.7-7.7.4-1 .5-2.1 1.9-3.1Z" fill="#ffe066"/>
    </svg>`,
  },
  WTMW: {
    order: 22,
    label: "海嘯警告",
    svg: `<svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
      <rect x="0.8" y="0.8" width="22.4" height="22.4" rx="4" fill="#0d4a80" stroke="#082f54" stroke-width="1.5"/>
      <path d="M3.5 16.8c2.6-4.8 6.1-9.6 11.4-9.6 2.6 0 4.3 1.4 4.3 3.2 0 1.9-1.8 2.8-3.3 2-1-.6-1.4-1.8-.4-2.5-2.6.2-4.8 2.8-5.7 6.9H20.5v2.4H3.5v-2.4Z" fill="#ffffff"/>
    </svg>`,
  },
};

const FALLBACK_WARN_SVG = `<svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
  <rect x="0.8" y="0.8" width="22.4" height="22.4" rx="4" fill="#f6be18" stroke="#856200" stroke-width="1.5"/>
  <path d="M12 6.2v7.2" stroke="#171512" stroke-width="2.4" stroke-linecap="round"/>
  <circle cx="12" cy="17.2" r="1.4" fill="#171512"/>
</svg>`;

let wxCurrent = null;
let wxWarnings = [];
let wxTipTimer = null;
let wxLastLoaded = 0;

function svgNode(markup) {
  const doc = new DOMParser().parseFromString(markup, "image/svg+xml");
  return document.importNode(doc.documentElement, true);
}

function weatherSvgFor(iconCode, rainMm) {
  if (iconCode === 65) return WEATHER_SVGS.storm;
  if (iconCode === 64 || rainMm >= 15) return WEATHER_SVGS.heavyRain;
  if (iconCode === 53 || iconCode === 54) return WEATHER_SVGS.sunRain;
  if (RAIN_ICON_CODES.has(iconCode) || rainMm > 0) return WEATHER_SVGS.rain;
  if (iconCode === 50 || iconCode === 91) return WEATHER_SVGS.sun;
  if (iconCode === 51 || iconCode === 52) return WEATHER_SVGS.sunCloud;
  if (iconCode === 60 || iconCode === 61) return WEATHER_SVGS.cloud;
  if (iconCode === 76) return WEATHER_SVGS.moonCloud;
  if (iconCode >= 70 && iconCode <= 77) return WEATHER_SVGS.moon;
  if (iconCode === 80 || iconCode === 92) return WEATHER_SVGS.wind;
  if (iconCode === 81) return WEATHER_SVGS.sun;
  if (iconCode === 82) return WEATHER_SVGS.humid;
  if (iconCode >= 83 && iconCode <= 85) return WEATHER_SVGS.fog;
  if (iconCode === 90) return WEATHER_SVGS.hot;
  if (iconCode === 93) return WEATHER_SVGS.cold;
  return WEATHER_SVGS.sunCloud;
}

function parseRhrread(payload) {
  const temps = payload?.temperature?.data || [];
  let tempEntry = null;
  for (const station of TUEN_MUN_STATIONS) {
    const found = temps.find(
      (row) => row.place === station && Number.isFinite(Number(row.value))
    );
    if (found) {
      tempEntry = found;
      break;
    }
  }

  const rainRows = payload?.rainfall?.data || [];
  const tuenMunRain = rainRows.find(
    (row) => row.place === "屯門" && String(row.main).toUpperCase() !== "TRUE"
  );
  const rainMm = tuenMunRain
    ? Math.max(Number(tuenMunRain.max) || 0, Number(tuenMunRain.min) || 0)
    : 0;

  const iconList = Array.isArray(payload?.icon) ? payload.icon : [];
  const iconCode = Number(iconList[0]) || 0;
  const humidity = Number(payload?.humidity?.data?.[0]?.value) || null;

  if (!tempEntry && !iconCode) return null;

  return {
    place: tempEntry?.place || "屯門",
    temp: tempEntry ? Math.round(Number(tempEntry.value)) : null,
    iconCode,
    caption: WEATHER_CAPTIONS[iconCode] || (rainMm > 0 ? "有雨" : ""),
    rainMm,
    humidity,
  };
}

function parseWarnsum(payload) {
  if (!payload || typeof payload !== "object") return [];
  const list = [];
  Object.entries(payload).forEach(([key, entry]) => {
    if (!entry || typeof entry !== "object") return;
    const action = String(entry.actionCode || "").toUpperCase();
    const rawCode = String(entry.code || key).toUpperCase();
    if (action === "CANCEL" || rawCode === "CANCEL") return;

    const meta = WARNING_META[rawCode] || WARNING_META[key];
    let label = meta?.label || "";
    if (!label) {
      const type = String(entry.type || "").trim();
      const name = String(entry.name || rawCode).trim();
      label = type && !name.includes(type) ? `${type}${name}` : name;
    }

    list.push({
      code: rawCode,
      order: meta?.order ?? 99,
      label,
      svg: meta?.svg || FALLBACK_WARN_SVG,
    });
  });

  list.sort((a, b) => a.order - b.order || a.code.localeCompare(b.code));
  return list;
}

function buildSummaryParts() {
  const parts = [];
  if (wxCurrent) {
    const placeLabel = wxCurrent.place === "屯門" ? "屯門" : `屯門(${wxCurrent.place}站)`;
    const tempText = wxCurrent.temp != null ? `${placeLabel} ${wxCurrent.temp}°C` : placeLabel;
    parts.push(tempText);
    if (wxCurrent.caption) parts.push(wxCurrent.caption);
    if (wxCurrent.rainMm > 0) parts.push(`雨量 ${wxCurrent.rainMm}mm`);
    if (wxCurrent.humidity != null) parts.push(`濕度 ${wxCurrent.humidity}%`);
  }
  const warnText = wxWarnings.length
    ? `生效警告：${wxWarnings.map((item) => item.label).join("、")}`
    : "";
  return {
    headline: parts.join(" · "),
    warnText,
  };
}

function renderWeather() {
  const bar = document.getElementById("wx-bar");
  const condEl = document.getElementById("wx-cond");
  const tempEl = document.getElementById("wx-temp");
  const rainEl = document.getElementById("wx-rain");
  const warnsEl = document.getElementById("wx-warns");
  const tipEl = document.getElementById("wx-tip");
  if (!bar || !condEl || !tempEl || !rainEl || !warnsEl || !tipEl) return;

  if (!wxCurrent && wxWarnings.length === 0) {
    bar.hidden = true;
    tipEl.hidden = true;
    return;
  }

  bar.hidden = false;

  if (wxCurrent) {
    condEl.hidden = false;
    condEl.replaceChildren(svgNode(weatherSvgFor(wxCurrent.iconCode, wxCurrent.rainMm)));
    tempEl.textContent = wxCurrent.temp != null ? `${wxCurrent.temp}°C` : "屯門";
    if (wxCurrent.rainMm > 0) {
      rainEl.hidden = false;
      rainEl.textContent = `${wxCurrent.rainMm}mm`;
    } else {
      rainEl.hidden = true;
      rainEl.textContent = "";
    }
  } else {
    condEl.hidden = true;
    condEl.replaceChildren();
    tempEl.textContent = "";
    rainEl.hidden = true;
    rainEl.textContent = "";
  }

  if (wxWarnings.length > 0) {
    warnsEl.hidden = false;
    warnsEl.replaceChildren(
      ...wxWarnings.map((warn) => {
        const badge = document.createElement("span");
        badge.className = "wx-warn";
        badge.title = warn.label;
        badge.setAttribute("role", "img");
        badge.setAttribute("aria-label", warn.label);
        badge.append(svgNode(warn.svg));
        return badge;
      })
    );
  } else {
    warnsEl.hidden = true;
    warnsEl.replaceChildren();
  }

  const { headline, warnText } = buildSummaryParts();
  const fullLabel = [headline, warnText].filter(Boolean).join(" ｜ ");
  bar.title = fullLabel;
  bar.setAttribute("aria-label", fullLabel);

  tipEl.replaceChildren();
  if (headline) {
    const line1 = document.createElement("span");
    line1.textContent = headline;
    tipEl.append(line1);
  }
  if (warnText) {
    if (headline) tipEl.append(document.createElement("br"));
    const line2 = document.createElement("strong");
    line2.textContent = warnText;
    tipEl.append(line2);
  }
}

function hideWxTip() {
  const bar = document.getElementById("wx-bar");
  const tip = document.getElementById("wx-tip");
  if (!tip || tip.hidden) return;
  tip.hidden = true;
  if (bar) bar.setAttribute("aria-expanded", "false");
  if (wxTipTimer) {
    clearTimeout(wxTipTimer);
    wxTipTimer = null;
  }
}

function toggleWxTip(event) {
  event.stopPropagation();
  const bar = document.getElementById("wx-bar");
  const tip = document.getElementById("wx-tip");
  if (!bar || !tip) return;
  if (!tip.hidden) {
    hideWxTip();
    return;
  }
  tip.hidden = false;
  bar.setAttribute("aria-expanded", "true");
  if (wxTipTimer) clearTimeout(wxTipTimer);
  wxTipTimer = setTimeout(hideWxTip, 4500);
}

async function loadRhrread() {
  const response = await fetch(HKO_RHR_URL);
  if (!response.ok) throw new Error(String(response.status));
  const payload = await response.json();
  const parsed = parseRhrread(payload);
  if (parsed) wxCurrent = parsed;
}

async function loadWarnsum() {
  const response = await fetch(HKO_WARN_URL);
  if (!response.ok) throw new Error(String(response.status));
  const payload = await response.json();
  wxWarnings = parseWarnsum(payload);
}

async function loadWeather() {
  wxLastLoaded = Date.now();
  await Promise.allSettled([loadRhrread(), loadWarnsum()]);
  renderWeather();
}

function applyPreviewParam() {
  const raw = new URLSearchParams(location.search).get("wx");
  if (!raw) return false;
  const spec = raw === "demo" ? "15,52,0,WCOLD,WFIREY" : raw;
  const [temp, icon, rain, ...codes] = spec.split(",");
  wxCurrent = parseRhrread({
    icon: [Number(icon) || 52],
    temperature: { data: [{ place: "屯門", value: Number(temp) || 15, unit: "C" }] },
    rainfall: { data: [{ place: "屯門", max: Number(rain) || 0, main: "FALSE" }] },
    humidity: { data: [{ value: 62 }] },
  });
  const warnPayload = {};
  codes.filter(Boolean).forEach((code) => {
    warnPayload[code] = { code, name: code, actionCode: "ISSUE" };
  });
  wxWarnings = parseWarnsum(warnPayload);
  renderWeather();
  return true;
}

function initWeather() {
  const bar = document.getElementById("wx-bar");
  if (bar) {
    bar.addEventListener("click", toggleWxTip);
  }
  document.addEventListener("click", (event) => {
    const tip = document.getElementById("wx-tip");
    if (tip && !tip.hidden && !tip.contains(event.target)) {
      hideWxTip();
    }
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") hideWxTip();
  });

  if (applyPreviewParam()) return;

  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "visible" && Date.now() - wxLastLoaded > 60 * 1000) {
      loadWeather();
    }
  });

  loadWeather();
  setInterval(loadWarnsumAndRender, 2 * 60 * 1000);
  setInterval(loadWeather, 5 * 60 * 1000);
}

async function loadWarnsumAndRender() {
  try {
    await loadWarnsum();
    renderWeather();
  } catch {
    /* keep previous warning state */
  }
}

initWeather();

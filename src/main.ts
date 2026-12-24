import DOMPurify from "dompurify";
import { marked } from "marked";
import { initInteractions } from "./interactions";
import { languages, localeCopy, localizedContent, type Language } from "./locales";
import { initRobotCompanion, renderRobotCompanion } from "./robot";
document.documentElement.classList.remove("no-js");
type Theme = "dark" | "light";
function readLanguage(): Language {
  const saved = window.localStorage.getItem("abyss-language");
  return languages.find(language => language === saved) ?? "az";
}
function readTheme(): Theme {
  return window.localStorage.getItem("abyss-theme") === "light" ? "light" : "dark";
}
function readNewYearTheme(): boolean {
  const saved = window.localStorage.getItem("abyss-new-year-theme");
  return saved === null || saved === "on";
}
type NavigationItem = {
  href: string;
  label: string;
};
type LinkedCard = {
  name: string;
  href: string;
  external?: boolean;
  featured?: boolean;
  description?: Record<Language, string>;
};
type BotDetailPoint = {
  title: string;
  text: string;
};
type BotProject = {
  id: string;
  name: string;
  href?: string;
  description: Record<Language, string>;
  details?: Record<Language, BotDetailPoint[]>;
};
let language = readLanguage();
let theme = readTheme();
const navigation = localeCopy[language].nav;
const botNavigation = localeCopy[language].botNav;
const botProjects: BotProject[] = [
  {
    id: "abyssbot",
    name: "abyssBOT",
    href: "/bots/abyssbot/",
    description: {
      az: "Təxminən 400 əmri olan güclü public Discord botu; serverlər üçün geniş alətlər təqdim edir.",
      tr: "Yaklaşık 400 komuta sahip güçlü bir herkese açık Discord botu; sunucular için geniş araçlar sunar.",
      en: "A powerful public Discord bot with around 400 commands and a wide range of server tools."
    }
  },
  {
    id: "abyss-was-here",
    name: "abyss was here",
    description: {
      az: "Xarici Discord tətbiqidir; DM-lərdə və başqa serverlərdə də işləyir. Alət botu kimi 500-dən çox alt-komandası var.",
      tr: "Harici bir Discord uygulamasıdır; DM'lerde ve diğer sunucularda da çalışır. Bir araç botu olarak 500'den fazla alt komutu vardır.",
      en: "An external Discord app that works in DMs and other servers, with over 500 tool subcommands."
    },
    details: {
      az: [
        { title: "Xarici tətbiq", text: "Botu serverə əlavə etmədən şəxsi mesajlarda və başqa serverlərdə də işlədə bilərsən." },
        { title: "Alət botu", text: "Discord daxilində müxtəlif alətlərə bir yerdən çıxış verir." },
        { title: "500+ alt-komanda", text: "Geniş alt-komanda toplusu ilə çoxsaylı alətləri əhatə edir." }
      ],
      tr: [
        { title: "Harici uygulama", text: "Botu sunucuya eklemeden DM'lerde ve diğer sunucularda da kullanabilirsin." },
        { title: "Araç botu", text: "Discord içindeki çeşitli araçlara tek bir yerden erişim sağlar." },
        { title: "500+ alt komut", text: "Geniş alt komut koleksiyonuyla çok sayıda aracı kapsar." }
      ],
      en: [
        { title: "External app", text: "Use it in DMs and other servers without adding it to your own server." },
        { title: "Tool bot", text: "Brings a range of tools together inside Discord." },
        { title: "500+ subcommands", text: "A broad collection of subcommands covers its many tools." }
      ]
    }
  },
  {
    id: "abyss-ai",
    name: "abyssAI",
    description: {
      az: "Söhbət botudur; musiqi sistemi və başqa funksiyaları var.",
      tr: "Sohbet botudur; müzik sistemi ve başka özellikleri vardır.",
      en: "A chat bot with a music system and other features."
    },
    details: {
      az: [
        { title: "Söhbət", text: "Discord daxilində söhbət üçün hazırlanmış bot funksiyası." },
        { title: "Musiqi sistemi", text: "Söhbət imkanlarına əlavə olaraq musiqi sistemi də təqdim edir." },
        { title: "Digər funksiyalar", text: "Musiqidən başqa əlavə imkanları da var." }
      ],
      tr: [
        { title: "Sohbet", text: "Discord içinde sohbet etmek için tasarlanmış bot özelliği." },
        { title: "Müzik sistemi", text: "Sohbet özelliklerine ek olarak müzik sistemi de sunar." },
        { title: "Diğer özellikler", text: "Müzik dışında başka yetenekleri de bulunur." }
      ],
      en: [
        { title: "Chat", text: "A bot built for conversations inside Discord." },
        { title: "Music system", text: "Adds a music system alongside its chat features." },
        { title: "More features", text: "Includes additional functionality beyond chat and music." }
      ]
    }
  },
  {
    id: "abyss-me",
    name: "abyssME",
    description: {
      az: "Səsvermə botudur — səs ver və serverini tanıt.",
      tr: "Oy verme botudur — oy ver ve sunucunu tanıt.",
      en: "A voting bot to vote and promote your server."
    },
    details: {
      az: [
        { title: "Səsvermə", text: "Səsvermə sistemi vasitəsilə serverlərə səs vermək üçündür." },
        { title: "Serverini tanıt", text: "Serverini başqalarına tanıtmaq və görünürlüğünü artırmaq üçün istifadə et." },
        { title: "İcma kəşfi", text: "Səsvermə və tanıtımı bir server icması ətrafında birləşdirir." }
      ],
      tr: [
        { title: "Oy verme", text: "Oy sistemi üzerinden sunuculara oy vermek için kullanılır." },
        { title: "Sunucunu tanıt", text: "Sunucunu başkalarına tanıtmak ve görünürlüğünü artırmak için kullan." },
        { title: "Topluluk keşfi", text: "Oy verme ve tanıtımı bir sunucu topluluğu etrafında birleştirir." }
      ],
      en: [
        { title: "Voting", text: "Made for voting for servers through a voting system." },
        { title: "Promote your server", text: "Help people discover your server and raise its visibility." },
        { title: "Community discovery", text: "Brings voting and server promotion together." }
      ]
    }
  },
  {
    id: "abyss-guard",
    name: "abyssGUARD",
    description: {
      az: "Serverlər üçün inkişaf etmiş qoruma (guard) botu.",
      tr: "Sunucular için gelişmiş koruma (guard) botu.",
      en: "An advanced guard bot for protecting servers."
    },
    details: {
      az: [
        { title: "Server qoruması", text: "Serverin təhlükəsizliyinə kömək etmək üçün nəzərdə tutulub." },
        { title: "Guard sistemi", text: "Mühafizə yönümlü funksiyaları bir botda cəmləyir." },
        { title: "İdarəetməyə dəstək", text: "Serveri qorumağa yönəlmiş alətlər təqdim edir." }
      ],
      tr: [
        { title: "Sunucu koruması", text: "Sunucu güvenliğine yardımcı olmak için tasarlanmıştır." },
        { title: "Guard sistemi", text: "Koruma odaklı özellikleri tek bir botta toplar." },
        { title: "Yönetime destek", text: "Sunucuyu korumaya yönelik araçlar sunar." }
      ],
      en: [
        { title: "Server protection", text: "Designed to help protect a Discord server." },
        { title: "Guard system", text: "Brings protection-focused features into one bot." },
        { title: "Administration support", text: "Offers tools focused on keeping a server protected." }
      ]
    }
  },
  {
    id: "abyss-systems",
    name: "ABYSS SYSTEMS",
    description: {
      az: "Sistem botudur; self sistemləri və başqa sistem funksiyaları var.",
      tr: "Sistem botudur; self sistemleri ve başka sistem özellikleri vardır.",
      en: "A systems bot with self systems and other system features."
    },
    details: {
      az: [
        { title: "Sistem botu", text: "Müxtəlif sistem funksiyalarını bir məkanda birləşdirir." },
        { title: "Self sistemləri", text: "Self sistemləri layihənin əsas imkanları arasındadır." },
        { title: "Əlavə sistemlər", text: "Əsas sistem imkanlarından əlavə başqa sistem funksiyaları da var." }
      ],
      tr: [
        { title: "Sistem botu", text: "Çeşitli sistem özelliklerini tek bir yerde bir araya getirir." },
        { title: "Self sistemleri", text: "Self sistemleri projenin temel özellikleri arasındadır." },
        { title: "Ek sistemler", text: "Temel sistem özelliklerine ek olarak başka sistem işlevleri de vardır." }
      ],
      en: [
        { title: "Systems bot", text: "Brings several system features together in one place." },
        { title: "Self systems", text: "Self systems are among the project's core offerings." },
        { title: "More systems", text: "Includes additional system functionality as well." }
      ]
    }
  },
  {
    id: "winera",
    name: "Winera",
    description: {
      az: "Oyun botudur, içində müxtəlif oyunlar var.",
      tr: "Oyun botudur; içinde çeşitli oyunlar bulunur.",
      en: "A game bot with a variety of games."
    },
    details: {
      az: [
        { title: "Oyun botu", text: "Discord icmalarında oyun oynamaq üçün hazırlanıb." },
        { title: "Müxtəlif oyunlar", text: "İçində müxtəlif oyun seçimləri var." },
        { title: "Əyləncə", text: "Serverdəki üzvlər üçün oyun və əyləncə imkanları yaradır." }
      ],
      tr: [
        { title: "Oyun botu", text: "Discord topluluklarında oyun oynamak için tasarlanmıştır." },
        { title: "Çeşitli oyunlar", text: "İçinde farklı oyun seçenekleri bulunur." },
        { title: "Eğlence", text: "Sunucu üyeleri için oyun ve eğlence olanağı sağlar." }
      ],
      en: [
        { title: "Game bot", text: "Built for playing games in Discord communities." },
        { title: "A range of games", text: "Includes several different game options." },
        { title: "Entertainment", text: "Brings game and entertainment options to server members." }
      ]
    }
  }
];
const serverProjects: LinkedCard[] = [
  {
    name: "Abyss Development",
    href: "https://discord.gg/developing",
    external: true,
    description: {
      az: "abyssBOT-un rəsmi dəstək serveridir. Birlikdə vaxt keçirə, söhbət edə və developer-lərin köməyi ilə yeni tətbiq hazırlaya bilərsən.",
      tr: "abyssBOT'un resmi destek sunucusudur. Birlikte vakit geçirebilir, sohbet edebilir veya geliştiricilerin yardımıyla yeni bir uygulama geliştirebilirsin.",
      en: "The official support server for abyssBOT. Spend time together, chat, or build a new app with help from the developers."
    }
  },
  {
    name: "Plython Support",
    href: "https://discord.gg/plython",
    external: true,
    description: {
      az: "Plython botlarının rəsmi dəstək serveridir. Suallar, texniki problemlər və kömək üçün dəstək komandası ilə əlaqə saxla, təkliflərini də paylaş.",
      tr: "Plython botlarının resmi destek sunucusudur. Soruların, teknik sorunların veya yardıma ihtiyacın varsa destek ekibine ulaşabilir, önerilerini paylaşabilirsin.",
      en: "The official support server for Plython bots. Ask questions, get help with technical issues, request assistance, or share suggestions with the support team."
    }
  }
];
const teamMembers: LinkedCard[] = [
  { name: "abyss700", href: "/about/", featured: true },
  { name: "Plythonic", href: "/team/plythonic/" }
];
function normalizePath(path: string): string {
  const cleanPath = path.replace(/index\.html$/i, "");
  if (cleanPath === "" || cleanPath === "/") return "/";
  return cleanPath.endsWith("/") ? cleanPath : `${cleanPath}/`;
}
function initLanding(): void {
  const flower = document.getElementById("flowerWrap");
  const title = document.getElementById("abyssWrap");
  const scene = document.getElementById("scene");
  const enterButton = document.getElementById("enterButton");
  window.addEventListener("pageshow", event => {
    if (event.persisted) window.location.reload();
  });
  if (flower && title) {
    window.setTimeout(() => title.classList.add("show"), 3350);
  }
  if (scene && enterButton instanceof HTMLAnchorElement) {
    const landingLink = enterButton;
    landingLink.addEventListener("click", event => {
      if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      if (scene.classList.contains("leaving")) return;
      scene.classList.add("leaving");
      const duration = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : 180;
      window.setTimeout(() => window.location.assign(landingLink.href), duration);
    });
  }
  window.addEventListener("keydown", event => {
    if (event.key !== "Enter" || event.repeat) return;
    event.preventDefault();
    enterButton?.click();
  });
}
function initHomeLanding(): void {
  const scene = document.querySelector<HTMLElement>(".home-scene");
  const description = document.getElementById("homeDescription");
  const enterLink = document.querySelector<HTMLAnchorElement>("#homeEnter");
  const enterLabel = document.getElementById("homeEnterLabel");
  const scrollHint = document.getElementById("homeScrollHint");
  if (!scene || !description || !enterLink || !enterLabel || !scrollHint) {
    throw new Error("The Abyss home screen could not be initialized.");
  }
  const copy = localeCopy[language];
  document.documentElement.lang = language;
  description.textContent = copy.homeLandingText;
  enterLabel.textContent = copy.homeLandingEnter;
  scrollHint.textContent = copy.homeLandingScroll;
  let opening = false;
  let touchStartY: number | null = null;
  const openMain = () => {
    if (opening) return;
    opening = true;
    scene.classList.add("is-opening");
    const duration = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : 1050;
    window.setTimeout(() => window.location.assign("/main/"), duration);
  };
  enterLink.addEventListener("click", event => {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    openMain();
  });
  window.addEventListener("wheel", event => {
    if (event.deltaY > 8) openMain();
  }, { passive: true });
  scene.addEventListener("touchstart", event => {
    touchStartY = event.touches[0]?.clientY ?? null;
  }, { passive: true });
  scene.addEventListener("touchend", event => {
    const endY = event.changedTouches[0]?.clientY;
    if (touchStartY !== null && endY !== undefined && touchStartY - endY > 30) openMain();
    touchStartY = null;
  }, { passive: true });
  window.addEventListener("keydown", event => {
    if (event.key !== "ArrowDown" && event.key !== "PageDown" && event.key !== "Enter" && event.key !== " ") return;
    event.preventDefault();
    openMain();
  });
}
function effectsMarkup(): string {
  return `<div class="click-flash" id="clickFlash"></div><div class="heart-particles" id="heartParticles" aria-hidden="true"></div>`;
}
function activeClass(path: string, href: string): string {
  return path === href || (href === "/bots/" && path.startsWith("/bots/")) || (href === "/team/" && path.startsWith("/team/")) ? " active" : "";
}
function renderNavigation(path: string, items: NavigationItem[], label: string, className: string): string {
  return `<nav class="${className}" aria-label="${label}">${items.map(item => `<a class="${className === "site-nav" ? "nav-link" : "side-link"}${activeClass(path, item.href)}" href="${item.href}"${activeClass(path, item.href) ? ' aria-current="page"' : ""}>${item.label}</a>`).join("")}</nav>`;
}
function botProjectHref(bot: BotProject): string {
  return bot.href ?? `/bots/${encodeURIComponent(bot.id)}/`;
}
function renderBotNavigation(path: string): string {
  const copy = localeCopy[language];
  if (path.startsWith("/bots/abyssbot/")) {
    return `<section class="side-section"><p class="side-label">${copy.sidebarBot}</p>${renderNavigation(path, botNavigation, copy.botNavLabel, "side-nav")}</section>`;
  }
  const projectLinks = botProjects.map(bot => ({ href: botProjectHref(bot), label: bot.name }));
  return `<section class="side-section"><p class="side-label">${copy.botProjectsLabel}</p>${renderNavigation(path, projectLinks, copy.botProjectsLabel, "side-nav")}</section>`;
}
function renderMainCards(): string {
  const copy = localeCopy[language];
  const icons: Record<string, string> = {
    "/about/": `<circle cx="12" cy="8" r="3.5"/><path d="M5.5 20v-1.5a6.5 6.5 0 0 1 13 0V20z"/>`,
    "/bots/": `<rect x="5" y="7" width="14" height="12" rx="4"/><path d="M12 4v3M9 12h.01M15 12h.01M9 16h6M3 11v4m18-4v4"/>`,
    "/team/": `<circle cx="9" cy="8" r="3"/><circle cx="17" cy="9" r="2.5"/><path d="M3.5 20v-1a5.5 5.5 0 0 1 11 0v1zm12 0v-1a4.5 4.5 0 0 1 5-4.5"/>`,
    "/servers/": `<rect x="4" y="4" width="16" height="6" rx="1.5"/><rect x="4" y="14" width="16" height="6" rx="1.5"/><path d="M8 7h.01M8 17h.01M12 7h5M12 17h5"/>`
  };
  return `<section class="project-grid" aria-label="${copy.homeCardsLabel}">${copy.homeCards.map(card => `<a class="project-card" href="${card.href}"><span class="card-icon" aria-hidden="true"><svg viewBox="0 0 24 24">${icons[card.href] ?? ""}</svg></span><span class="card-label">${card.label}</span><h2>${card.title}<span>↗</span></h2><p>${card.text}</p></a>`).join("")}</section>`;
}
function renderBotProjects(): string {
  const copy = localeCopy[language];
  return `<section class="project-grid bot-project-grid" aria-label="${copy.pages["/bots/"].title}">${botProjects.map((bot, index) => {
    const href = botProjectHref(bot);
    const content = `<span class="card-index">${String(index + 1).padStart(2, "0")}</span><span class="card-label">${copy.botCardLabel}</span><h2>${bot.name}<span>↗</span></h2><p>${bot.description[language]}</p>`;
    return `<a class="project-card" href="${href}">${content}</a>`;
  }).join("")}</section>`;
}
function renderBotPicker(): string {
  const copy = localeCopy[language];
  return `<section class="bot-picker" aria-labelledby="botPickerTitle">
    <div class="bot-picker-copy">
      <p class="side-label">${copy.botPickerLabel}</p>
      <h2 id="botPickerTitle">${copy.botPickerTitle}</h2>
      <p>${copy.botPickerText}</p>
    </div>
    <button class="bot-picker-button" id="botPickerButton" type="button">${copy.botPickerButton}<span aria-hidden="true">↗</span></button>
    <a class="bot-picker-result" id="botPickerResult" aria-live="polite">
      <span class="bot-picker-result-label">${copy.botPickerResult}</span>
      <strong id="botPickerName"></strong>
      <span id="botPickerDescription"></span>
      <span class="bot-picker-arrow" aria-hidden="true">↗</span>
    </a>
  </section>`;
}
function renderBotDetails(bot: BotProject): string {
  const copy = localeCopy[language];
  const details = bot.details?.[language] ?? [];
  return `<section class="bot-details" aria-label="${copy.botDetailsLabel}">
    <p class="side-label">${copy.botDetailsLabel}</p>
    <div class="bot-detail-grid">${details.map((item, index) => `<article class="bot-detail-card"><span class="bot-detail-index">${String(index + 1).padStart(2, "0")}</span><h2>${item.title}</h2><p>${item.text}</p></article>`).join("")}</div>
    <a class="action-link" href="/bots/">${copy.botBackLink}<span>↗</span></a>
  </section>`;
}
function renderProfileLinks(): string {
  const copy = localeCopy[language];
  return `<section class="profile-links" aria-label="${copy.profileLinksLabel}">
    <p class="side-label">${copy.profileLinksLabel}</p>
    <div class="profile-link-list">
      <a href="https://github.com/abyss700" target="_blank" rel="noopener noreferrer">GitHub <span>↗</span></a>
      <a href="https://discord.com/users/1437064118724071425" target="_blank" rel="noopener noreferrer">Discord <span>↗</span></a>
    </div>
  </section>`;
}
function renderLinkedCards(cards: LinkedCard[], path: string): string {
  const copy = localeCopy[language];
  const category = path === "/team/" ? "Bot / Web Developer" : copy.pages[path].eyebrow.split(" / ")[0];
  let number = 0;
  const gridClass = path === "/team/" ? "project-grid bot-project-grid team-project-grid" : "project-grid bot-project-grid";
  return `<section class="${gridClass}" aria-label="${copy.pages[path].title}">${cards.map(card => {
    const externalAttributes = card.external ? ' target="_blank" rel="noopener noreferrer"' : "";
    const index = card.featured
      ? `<span class="card-index card-crown" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="m3.5 7 4.2 4.1L12 4l4.3 7.1L20.5 7l-1.4 11H4.9L3.5 7Z"/><path d="M5 21h14"/></svg></span>`
      : `<span class="card-index">${String(++number).padStart(2, "0")}</span>`;
    const description = card.description ? `<p>${card.description[language]}</p>` : "";
    return `<a class="project-card" href="${card.href}"${externalAttributes}>${index}<span class="card-label">${category}</span><h2>${card.name}<span>↗</span></h2>${description}</a>`;
  }).join("")}</section>`;
}
function renderFooter(): string {
  const copy = localeCopy[language];
  const platformLinks = copy.nav.slice(2).map(item => `<a href="${item.href}">${item.label}</a>`).join("");
  const supportLinks = serverProjects.map(item => `<a href="${item.href}" target="_blank" rel="noopener noreferrer">${item.name}</a>`).join("");
  return `<footer class="site-footer">
    <div class="footer-main">
      <div class="footer-intro">
        <a class="footer-brand" href="/home/"><img src="/abyss-avatar.png?v=2" alt="" aria-hidden="true"><span>ABYSS</span></a>
        <p>${copy.footerBlurb}</p>
      </div>
      <div class="footer-column"><h2>${copy.footerPlatform}</h2>${platformLinks}</div>
      <div class="footer-column"><h2>${copy.footerSupport}</h2>${supportLinks}</div>
      <div class="footer-column"><h2>${copy.footerContact}</h2><a href="https://discord.com/users/1437064118724071425" target="_blank" rel="noopener noreferrer">${copy.discordAction}</a></div>
    </div>
    <div class="footer-bottom"><span>${copy.footer}</span></div>
  </footer>`;
}
function renderLanguageControls(): string {
  const copy = localeCopy[language];
  const buttons = languages.map(option => `<button class="language-button${option === language ? " active" : ""}" type="button" data-language="${option}" aria-pressed="${option === language}">${option.toUpperCase()}</button>`).join("");
  const themeLabel = theme === "dark" ? copy.lightMode : copy.darkMode;
  return `<div class="header-controls"><div class="language-switch" role="group" aria-label="${copy.languageLabel}">${buttons}</div><button class="theme-toggle" id="themeToggle" type="button" aria-label="${themeLabel}" aria-pressed="${theme === "light"}"><span class="theme-icon" aria-hidden="true">${renderThemeIcon(theme)}</span><span class="theme-text">${themeLabel}</span></button></div>`;
}
function renderThemeIcon(currentTheme: Theme): string {
  return currentTheme === "dark"
    ? `<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="3.5"/><path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42"/></svg>`
    : `<svg class="moon-icon" viewBox="0 0 24 24"><path d="M20.2 14.6A8.5 8.5 0 0 1 9.4 3.8 8.5 8.5 0 1 0 20.2 14.6Z"/></svg>`;
}
async function renderPage(path: string): Promise<void> {
  const app = document.querySelector<HTMLDivElement>("#app");
  if (!app) throw new Error("The page root element #app was not found.");
  const copy = localeCopy[language];
  let newYearThemeEnabled = readNewYearTheme();
  const projectId = path === "/bots/" ? new URLSearchParams(window.location.search).get("project") : null;
  const selectedBot = botProjects.find(bot =>
    bot.details !== undefined && (path === `/bots/${bot.id}/` || bot.id === projectId)
  );
  const page = selectedBot
    ? { title: selectedBot.name, eyebrow: copy.botDetailEyebrow, description: selectedBot.description[language] }
    : copy.pages[path] ?? copy.notFound;
  const content = selectedBot ? "" : localizedContent[language][path] ?? copy.notFoundContent;
  const html = content ? DOMPurify.sanitize(await marked.parse(content)) : "";
  const notFound = !selectedBot && !copy.pages[path];
  const isBotPage = path.startsWith("/bots/abyssbot/") || Boolean(selectedBot);
  const hasProfilePanels = path === "/team/plythonic/" || path === "/about/";
  const cards = path === "/main/" ? renderMainCards() : "";
  const botLinks = path === "/bots/" && !selectedBot ? renderBotProjects() : "";
  const botPicker = path === "/bots/" && !selectedBot ? renderBotPicker() : "";
  const botDetails = selectedBot ? renderBotDetails(selectedBot) : "";
  const pageCards = path === "/team/"
    ? renderLinkedCards(teamMembers, path)
    : path === "/servers/"
      ? renderLinkedCards(serverProjects, path)
      : "";
  const action = path === "/bots/abyssbot/invite/" || path === "/bots/abyssbot/support/" ? `<a class="action-link" href="https://discord.gg/abyssbot" target="_blank" rel="noopener noreferrer">${copy.discordAction} <span>↗</span></a>` : "";
  const notFoundActions = notFound
    ? `<div class="not-found-actions"><a class="action-link" href="/main/">${copy.returnHome} <span>↗</span></a><a class="action-link" href="/bots/">${copy.botBackLink} <span>↗</span></a></div>`
    : "";
  const sidebar = isBotPage
    ? renderBotNavigation(path)
    : `<section class="side-section"><p class="side-label">${copy.sidebarSite}</p>${renderNavigation(path, navigation, copy.sidebarSections, "side-nav")}</section>`;
  const asideContent = hasProfilePanels
    ? `<div class="aside-card other-accounts-card"><p class="side-label">${copy.otherAccounts}</p><div class="other-accounts-space"></div></div><div class="aside-card systems-card"><p class="side-label">${copy.systemsLabel}</p>${path === "/team/plythonic/" ? "<ul class=\"system-list\"><li>Plython</li><li>Plython Pro</li></ul>" : '<div class="other-accounts-space"></div>'}</div>`
    : selectedBot
      ? `<div class="aside-card"><p class="side-label">${copy.botCardLabel}</p><h2>${selectedBot.name}</h2><p>${selectedBot.description[language]}</p><a href="/bots/">${copy.botBackLink} <span>↗</span></a></div>`
      : `<div class="aside-card"><p class="side-label">${copy.aboutLabel}</p><h2>abyss700</h2><p>${copy.aboutRole}</p><a href="/about/">${copy.profileLink} <span>↗</span></a></div><div class="aside-card"><p class="side-label">${copy.projectLabel}</p><h2>abyssBOT</h2><p>${copy.projectText}</p><a href="/bots/abyssbot/">${copy.moreLink} <span>↗</span></a></div>`;
  app.innerHTML = `<div class="site-page" id="scene" data-theme="${theme}">
    <header class="site-header">
      <a class="brand" href="/home/" aria-label="${copy.siteName}"><img class="brand-mark" src="/abyss-avatar.png?v=2" alt="" aria-hidden="true"><span class="brand-name">ABYSS</span></a>
      <div class="menu-panel" id="primaryMenuPanel">
        ${renderNavigation(path, navigation, copy.navLabel, "site-nav")}
        <div class="menu-setting-row">
          <span>${copy.companionLabel}</span>
          <button class="companion-switch" id="companionToggle" type="button" role="switch" aria-label="${copy.companionLabel}" aria-checked="false" aria-controls="robotCompanion">
            <span class="companion-switch-track" aria-hidden="true"><span></span></span>
            <span class="companion-switch-status" id="companionToggleStatus">${copy.companionOff}</span>
          </button>
        </div>
        <div class="menu-setting-row">
          <span>${copy.ambientMusicLabel}</span>
          <button class="companion-switch" id="ambientMusicToggle" type="button" role="switch" aria-label="${copy.ambientMusicLabel}" aria-checked="true">
            <span class="companion-switch-track" aria-hidden="true"><span></span></span>
            <span class="companion-switch-status" id="ambientMusicToggleStatus">${copy.ambientMusicOn}</span>
          </button>
        </div>
        <p class="menu-setting-hint" id="ambientMusicHint">${copy.ambientMusicGesture}</p>
        <div class="menu-setting-row menu-setting-row--new-year">
          <span>${copy.newYearThemeLabel}</span>
          <button class="companion-switch" id="newYearThemeToggle" type="button" role="switch" aria-label="${copy.newYearThemeLabel}" aria-checked="${newYearThemeEnabled}" aria-controls="newYearDecorations">
            <span class="companion-switch-track" aria-hidden="true"><span></span></span>
            <span class="companion-switch-status" id="newYearThemeToggleStatus">${newYearThemeEnabled ? copy.newYearThemeOn : copy.newYearThemeOff}</span>
          </button>
        </div>
        <a class="menu-extra" href="https://discord.com/users/1437064118724071425" target="_blank" rel="noopener noreferrer">${copy.discordAction}<span>↗</span></a>
      </div>
      ${renderLanguageControls()}
      <button class="menu-toggle" id="menuToggle" type="button" aria-label="${copy.menuLabel}" aria-expanded="false" aria-controls="primaryMenuPanel"><span></span><span></span><span></span></button>
    </header>
    <div class="site-grid${hasProfilePanels ? " has-profile-panels" : ""}">
      <aside class="site-sidebar">${sidebar}<div class="sidebar-note"><span class="status-dot"></span><span>${copy.sidebarNote}</span></div></aside>
      <main class="page-main">
        <div class="page-heading"><p class="page-eyebrow">${page.eyebrow}</p><h1>${page.title}</h1><p class="page-description">${page.description}</p></div>
        ${cards}${botLinks}${botPicker}${botDetails}${pageCards}
        ${selectedBot ? "" : `<article class="markdown-body">${html}</article>`}
        ${path === "/about/" ? renderProfileLinks() : ""}
        ${action}${notFoundActions}
      </main>
      <aside class="site-aside">${asideContent}</aside>
    </div>
    ${renderFooter()}
  </div>
  <div class="new-year-decorations" id="newYearDecorations" aria-hidden="true"${newYearThemeEnabled ? "" : " hidden"}>
    <div class="new-year-aurora"></div>
    <div class="new-year-glow"></div>
    <div class="new-year-snow new-year-snow-back"></div>
    <div class="new-year-snow new-year-snow-front"></div>
  </div>
  ${effectsMarkup()}
  ${renderRobotCompanion(copy.robot)}
  <button class="back-to-top" id="backToTop" type="button" aria-label="${copy.backToTop}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 16V8m-3 3 3-3 3 3"/></svg></button>
  <audio id="backgroundMusic" preload="none" loop aria-hidden="true" src="/ambient-music.mp4"></audio>`;
  app.style.visibility = "visible";
  document.documentElement.lang = language;
  document.title = selectedBot ? `${selectedBot.name} - abyss700` : "abyss700 - Developer";
  const setRobotCompanionVisible = initRobotCompanion(app, copy.robot);
  const menuButton = app.querySelector<HTMLButtonElement>("#menuToggle");
  const companionToggle = app.querySelector<HTMLButtonElement>("#companionToggle");
  const companionToggleStatus = app.querySelector<HTMLElement>("#companionToggleStatus");
  const ambientMusicToggle = app.querySelector<HTMLButtonElement>("#ambientMusicToggle");
  const ambientMusicToggleStatus = app.querySelector<HTMLElement>("#ambientMusicToggleStatus");
  const ambientMusicHint = app.querySelector<HTMLElement>("#ambientMusicHint");
  const newYearThemeToggle = app.querySelector<HTMLButtonElement>("#newYearThemeToggle");
  const newYearThemeToggleStatus = app.querySelector<HTMLElement>("#newYearThemeToggleStatus");
  const newYearDecorations = app.querySelector<HTMLDivElement>("#newYearDecorations");
  const backgroundMusic = app.querySelector<HTMLAudioElement>("#backgroundMusic");
  const siteHeader = app.querySelector<HTMLElement>(".site-header");
  if (!menuButton || !companionToggle || !companionToggleStatus || !ambientMusicToggle || !ambientMusicToggleStatus || !ambientMusicHint || !newYearThemeToggle || !newYearThemeToggleStatus || !newYearDecorations || !backgroundMusic || !siteHeader) {
    throw new Error("The navigation menu, companion, music, and seasonal theme controls could not be initialized.");
  }
  const setNewYearTheme = (enabled: boolean) => {
    newYearThemeEnabled = enabled;
    newYearThemeToggle.setAttribute("aria-checked", String(enabled));
    newYearThemeToggleStatus.textContent = enabled ? copy.newYearThemeOn : copy.newYearThemeOff;
    newYearDecorations.hidden = !enabled;
    window.localStorage.setItem("abyss-new-year-theme", enabled ? "on" : "off");
  };
  let musicEnabled = true;
  backgroundMusic.volume = .8;
  const removeMusicGestureListeners = () => {
    document.removeEventListener("pointerdown", startMusicOnGesture, true);
    document.removeEventListener("keydown", startMusicOnGesture, true);
  };
  const showMusicUnavailable = (error: unknown) => {
    if (!musicEnabled) return;
    musicEnabled = false;
    ambientMusicToggle.setAttribute("aria-checked", "false");
    ambientMusicToggleStatus.textContent = copy.ambientMusicUnavailable;
    ambientMusicHint.hidden = true;
    removeMusicGestureListeners();
    console.error("Background music could not be played.", error);
  };
  const startAmbientMusic = () => {
    if (!musicEnabled || !backgroundMusic.paused) return;
    void backgroundMusic.play().then(() => {
      ambientMusicHint.hidden = true;
      removeMusicGestureListeners();
    }).catch(error => {
      if (error instanceof DOMException && error.name === "NotAllowedError") return;
      showMusicUnavailable(error);
    });
  };
  const startMusicOnGesture = (event: Event) => {
    const target = event.target instanceof Element ? event.target : null;
    if (target?.closest("#ambientMusicToggle")) return;
    startAmbientMusic();
  };
  menuButton.addEventListener("click", () => {
    const expanded = menuButton.getAttribute("aria-expanded") === "true";
    menuButton.setAttribute("aria-expanded", String(!expanded));
    siteHeader.classList.toggle("menu-open", !expanded);
  });
  document.addEventListener("pointerdown", event => {
    if (menuButton.getAttribute("aria-expanded") !== "true") return;
    if (!(event.target instanceof Element) || event.target.closest("#primaryMenuPanel, #menuToggle")) return;
    menuButton.setAttribute("aria-expanded", "false");
    siteHeader.classList.remove("menu-open");
  });
  companionToggle.addEventListener("click", () => {
    const visible = companionToggle.getAttribute("aria-checked") === "true";
    companionToggle.setAttribute("aria-checked", String(!visible));
    companionToggleStatus.textContent = visible ? copy.companionOff : copy.companionOn;
    setRobotCompanionVisible(!visible);
  });
  document.addEventListener("pointerdown", startMusicOnGesture, true);
  document.addEventListener("keydown", startMusicOnGesture, true);
  backgroundMusic.addEventListener("error", () => {
    showMusicUnavailable(backgroundMusic.error ?? new Error("The audio file could not be loaded."));
  });
  ambientMusicToggle.addEventListener("click", () => {
    if (musicEnabled) {
      musicEnabled = false;
      removeMusicGestureListeners();
      ambientMusicToggle.setAttribute("aria-checked", "false");
      ambientMusicToggleStatus.textContent = copy.ambientMusicOff;
      ambientMusicHint.hidden = true;
      backgroundMusic.pause();
      backgroundMusic.currentTime = 0;
      return;
    }
    musicEnabled = true;
    ambientMusicToggle.setAttribute("aria-checked", "true");
    ambientMusicToggleStatus.textContent = copy.ambientMusicOn;
    ambientMusicHint.hidden = false;
    startAmbientMusic();
  });
  newYearThemeToggle.addEventListener("click", () => setNewYearTheme(!newYearThemeEnabled));
  if (path === "/bots/" && !selectedBot) {
    const pickerButton = app.querySelector<HTMLButtonElement>("#botPickerButton");
    const pickerResult = app.querySelector<HTMLAnchorElement>("#botPickerResult");
    const pickerName = app.querySelector<HTMLElement>("#botPickerName");
    const pickerDescription = app.querySelector<HTMLElement>("#botPickerDescription");
    if (!pickerButton || !pickerResult || !pickerName || !pickerDescription) {
      throw new Error("The bot picker could not be initialized.");
    }
    let previousBotId = "";
    pickerButton.addEventListener("click", () => {
      const choices = botProjects.filter(bot => bot.id !== previousBotId);
      const selected = choices[Math.floor(Math.random() * choices.length)];
      if (!selected) throw new Error("No bot is available for the random picker.");
      previousBotId = selected.id;
      pickerResult.href = selected.href ?? `/bots/${encodeURIComponent(selected.id)}/`;
      pickerName.textContent = selected.name;
      pickerDescription.textContent = selected.description[language];
      pickerResult.classList.remove("visible");
      void pickerResult.offsetWidth;
      pickerResult.classList.add("visible");
    });
  }
  const backToTopButton = app.querySelector<HTMLButtonElement>("#backToTop");
  if (!backToTopButton) throw new Error("The back-to-top button could not be initialized.");
  const updateBackToTopVisibility = () => {
    backToTopButton.classList.toggle("visible", window.scrollY > 180);
  };
  window.addEventListener("scroll", updateBackToTopVisibility, { passive: true });
  updateBackToTopVisibility();
  backToTopButton.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
  app.addEventListener("click", event => {
    const clickedElement = event.target instanceof Element ? event.target : null;
    const linkElement = clickedElement?.closest("a[href]");
    const link = linkElement instanceof HTMLAnchorElement ? linkElement : null;
    if (!link || link.target && link.target !== "_self" || link.hasAttribute("download")) return;
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    const destination = new URL(link.href, window.location.href);
    if (destination.origin !== window.location.origin || destination.href === window.location.href) return;
    event.preventDefault();
    const site = app.querySelector<HTMLElement>(".site-page");
    if (!site || site.classList.contains("leaving")) return;
    site.classList.add("leaving");
    const duration = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : 180;
    window.setTimeout(() => window.location.assign(destination.href), duration);
  });
  for (const option of languages) {
    app.querySelector<HTMLButtonElement>(`[data-language="${option}"]`)?.addEventListener("click", () => {
      window.localStorage.setItem("abyss-language", option);
      window.location.reload();
    });
  }
  const themeButton = app.querySelector<HTMLButtonElement>("#themeToggle");
  const themeText = themeButton?.querySelector<HTMLSpanElement>(".theme-text");
  const themeIcon = themeButton?.querySelector<HTMLSpanElement>(".theme-icon");
  if (!themeButton || !themeText || !themeIcon) throw new Error("Theme controls could not be initialized.");
  themeButton.addEventListener("click", () => {
    theme = theme === "dark" ? "light" : "dark";
    const site = app.querySelector<HTMLElement>(".site-page");
    if (!site) throw new Error("The site theme root element was not found.");
    site.dataset.theme = theme;
    const nextLabel = theme === "dark" ? copy.lightMode : copy.darkMode;
    themeButton.setAttribute("aria-label", nextLabel);
    themeButton.setAttribute("aria-pressed", String(theme === "light"));
    themeText.textContent = nextLabel;
    themeIcon.innerHTML = renderThemeIcon(theme);
    window.localStorage.setItem("abyss-theme", theme);
  });
}
const path = normalizePath(window.location.pathname);
if (path === "/") {
  initLanding();
  initInteractions();
} else if (path === "/home/") {
  initHomeLanding();
  initInteractions({ hearts: false });
} else {
  document.querySelector(".scene")?.remove();
  await renderPage(path);
  initInteractions({ hearts: false });
}

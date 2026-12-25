import aboutAz from "../content/about.md?raw";
import abyssBotAz from "../content/abyssbot.md?raw";
import botsAz from "../content/bots.md?raw";
import commandsAz from "../content/commands.md?raw";
import inviteAz from "../content/invite.md?raw";
import mainAz from "../content/main.md?raw";
import plythonicAz from "../content/plythonic.md?raw";
import serversAz from "../content/servers.md?raw";
import supportAz from "../content/support.md?raw";
import teamAz from "../content/team.md?raw";
import aboutTr from "../content/tr/about.md?raw";
import abyssBotTr from "../content/tr/abyssbot.md?raw";
import botsTr from "../content/tr/bots.md?raw";
import commandsTr from "../content/tr/commands.md?raw";
import inviteTr from "../content/tr/invite.md?raw";
import mainTr from "../content/tr/main.md?raw";
import plythonicTr from "../content/tr/plythonic.md?raw";
import serversTr from "../content/tr/servers.md?raw";
import supportTr from "../content/tr/support.md?raw";
import teamTr from "../content/tr/team.md?raw";
import aboutEn from "../content/en/about.md?raw";
import abyssBotEn from "../content/en/abyssbot.md?raw";
import botsEn from "../content/en/bots.md?raw";
import commandsEn from "../content/en/commands.md?raw";
import inviteEn from "../content/en/invite.md?raw";
import mainEn from "../content/en/main.md?raw";
import plythonicEn from "../content/en/plythonic.md?raw";
import serversEn from "../content/en/servers.md?raw";
import supportEn from "../content/en/support.md?raw";
import teamEn from "../content/en/team.md?raw";
import type { RobotCompanionCopy } from "./robot";
export const languages = ["az", "tr", "en"] as const;
export type Language = typeof languages[number];
export type PageInfo = {
  title: string;
  eyebrow: string;
  description: string;
};
export type HomeCard = {
  href: string;
  id: string;
  label: string;
  title: string;
  text: string;
};
export type LocaleCopy = {
  siteName: string;
  navLabel: string;
  nav: Array<{ href: string; label: string }>;
  botNavLabel: string;
  botNav: Array<{ href: string; label: string }>;
  botProjectsLabel: string;
  sidebarSite: string;
  sidebarBot: string;
  sidebarNote: string;
  sidebarSections: string;
  homeLandingText: string;
  homeProcessTitle: string;
  homeProcessDescription: string;
  homeProcessSteps: Array<{ title: string; mobileTitle: string; description: string }>;
  homeCardsLabel: string;
  homeCards: HomeCard[];
  botCardLabel: string;
  robot: RobotCompanionCopy;
  botPickerLabel: string;
  botPickerTitle: string;
  botPickerText: string;
  botPickerButton: string;
  botPickerResult: string;
  botDetailEyebrow: string;
  botDetailsLabel: string;
  botBackLink: string;
  aboutLabel: string;
  aboutRole: string;
  profileLink: string;
  profileLinksLabel: string;
  projectLabel: string;
  projectText: string;
  moreLink: string;
  discordAction: string;
  returnHome: string;
  languageLabel: string;
  menuLabel: string;
  companionLabel: string;
  companionOn: string;
  companionOff: string;
  ambientMusicLabel: string;
  ambientMusicOn: string;
  ambientMusicOff: string;
  ambientMusicUnavailable: string;
  ambientMusicGesture: string;
  otherAccounts: string;
  systemsLabel: string;
  footerBlurb: string;
  footerPlatform: string;
  footerSupport: string;
  footerContact: string;
  backToTop: string;
  lightMode: string;
  darkMode: string;
  footer: string;
  pages: Record<string, PageInfo>;
  notFound: PageInfo;
  notFoundContent: string;
};
const routes = {
  main: "/main/",
  about: "/about/",
  bots: "/bots/",
  team: "/team/",
  plythonic: "/team/plythonic/",
  servers: "/servers/",
  abyssbot: "/bots/abyssbot/",
  commands: "/bots/abyssbot/commands/",
  invite: "/bots/abyssbot/invite/",
  support: "/bots/abyssbot/support/"
};
export const localeCopy: Record<Language, LocaleCopy> = {
  az: {
    siteName: "abyss700",
    navLabel: "Əsas naviqasiya",
    nav: [
      { href: routes.main, label: "Əsas" },
      { href: routes.about, label: "Haqqımda" },
      { href: routes.bots, label: "Botlar" },
      { href: routes.team, label: "Komanda" },
      { href: routes.servers, label: "Serverlər" }
    ],
    botNavLabel: "abyssBOT bölmələri",
    botNav: [
      { href: routes.abyssbot, label: "Ümumi baxış" },
      { href: routes.commands, label: "Əmrlər" },
      { href: routes.invite, label: "Dəvət" },
      { href: routes.support, label: "Dəstək" }
    ],
    botProjectsLabel: "BOT LAYİHƏLƏRİ",
    sidebarSite: "SAYT",
    sidebarBot: "abyssBOT",
    sidebarNote: "Şəxsi layihələr",
    sidebarSections: "Səhifə bölmələri",
    homeLandingText: "Discord botları və rəqəmsal layihələr üçün qaranlığın içində yeni bir məkan.",
    homeProcessTitle: "Bir layihə necə yaradılır?",
    homeProcessDescription: "İstədiyin layihəni düşün, kodu yazıb sına, xətaları düzəlt və nəticəni paylaş.",
    homeProcessSteps: [
      { title: "İdeya düşün", mobileTitle: "İdeya", description: "Nə yaratmaq istədiyini müəyyən et." },
      { title: "Kodu yaz", mobileTitle: "Kod", description: "İdeyanı kodla və ilk versiyanı hazırla." },
      { title: "Test et və xətaları düzəlt", mobileTitle: "Test və düzəlt", description: "Yoxla, xətaları tap və həll et." },
      { title: "Paylaş", mobileTitle: "Paylaş", description: "Hazır layihəni paylaş, başqaları da istifadə etsin." }
    ],
    homeCardsLabel: "Sayt bölmələri",
    homeCards: [
      { href: routes.about, id: "01", label: "PROFİL", title: "Haqqımda", text: "Mənim haqqımda və inkişaf etdirdiyim işlər." },
      { href: routes.bots, id: "02", label: "LAYİHƏLƏR", title: "Botlar", text: "Bot layihələri, əmrlər və istifadə qaydaları." },
      { href: routes.team, id: "03", label: "Bot / Web Developer", title: "Komanda", text: "Layihələrdə iştirak edən komanda üzvləri." },
      { href: routes.servers, id: "04", label: "SİSTEMLƏR", title: "Serverlər", text: "Serverlər və texniki sistemlər haqqında." }
    ],
    botCardLabel: "BOT LAYİHƏSİ",
    robot: {
      buttonLabel: "Balaca robota toxun",
      welcomeLine: "Salam! Sənə necə kömək edə bilərəm?",
      dragLine: "Ay... özüm gəzirdim axı.",
      shakenLine: "Ay, başım fırlandı, eləmə!",
      collisionLines: ["Hop! Divara dəydim.", "Bu divar məni artıq tanıyır.", "Divar da bezdi, mən də."],
      allWallsLine: "Deyəsən, bütün divarlar artıq məni tanıyır.",
      scaredLine: "Qorxuram, məni aşağı endir.",
      gamePrompt: "Oyun oynayaq?",
      gameYes: "Hə!",
      gameLater: "Sonra",
      gameTitle: "Snake",
      gameInstruction: "Ox düymələri və ya toxunma düymələri ilə ilanı idarə et.",
      gameCloseLabel: "Oyunu bağla",
      gameProgress: "Xal: {count}",
      gameSuccess: "Əla! Meydanı doldurdun.",
      gameOver: "Oyun bitdi. Yenidən oynayaq?",
      gameAgain: "Yenidən oyna",
      gameControlsLabel: "İstiqamət düymələri",
      gameUp: "Yuxarı",
      gameDown: "Aşağı",
      gameLeft: "Sola",
      gameRight: "Sağa"
    },
    botPickerLabel: "BOT KƏŞFİ",
    botPickerTitle: "Növbəti kəşfin hansı bot olacaq?",
    botPickerText: "Seçim edə bilmirsən? Sənin üçün təsadüfi bir bot seçək.",
    botPickerButton: "Mənə bot seç",
    botPickerResult: "Təsadüfi seçim",
    botDetailEyebrow: "BOT LAYİHƏSİ / ƏTRAFLI",
    botDetailsLabel: "NƏ İŞƏ YARAYIR?",
    botBackLink: "Bütün botlara bax",
    aboutLabel: "HAQQIMDA",
    aboutRole: "Bot / Web Developer",
    profileLink: "Profilə bax",
    profileLinksLabel: "LINKLƏR",
    projectLabel: "AÇIQ LAYİHƏ",
    projectText: "Bot layihəsinin səhifələri.",
    moreLink: "Ətraflı",
    discordAction: "Discord-a keç",
    returnHome: "Əsas səhifəyə qayıt",
    languageLabel: "Dil seçimi",
    menuLabel: "Naviqasiyanı aç / bağla",
    companionLabel: "Ghost",
    companionOn: "ON",
    companionOff: "OFF",
    ambientMusicLabel: "Musiqi",
    ambientMusicOn: "ON",
    ambientMusicOff: "OFF",
    ambientMusicUnavailable: "MÖVCUD DEYİL",
    ambientMusicGesture: "Səs ilk toxunuşdan sonra başlayır",
    otherAccounts: "DİGƏR HESABLAR",
    systemsLabel: "SİSTEMLƏR",
    lightMode: "Açıq rejim",
    darkMode: "Qaranlıq rejim",
    footer: "© 2026 Copyright by abyss700",
    footerBlurb: "Discord botları və veb layihələr hazırlayıram. İdeyan varsa, Discord-da yaz, birlikdə quraq.",
    footerPlatform: "SAYT",
    footerSupport: "DƏSTƏK",
    footerContact: "ƏLAQƏ",
    backToTop: "Yuxarı qayıt",
    pages: {
      [routes.main]: { title: "Rəqəmsal məkanım", eyebrow: "abyss700 / ƏSAS", description: "Bot və Web Developer. Layihələrimə və işlərimə xoş gəlmisən." },
      [routes.about]: { title: "Haqqımda", eyebrow: "PROFİL / abyss700", description: "Bir az mənim haqqımda və gördüyüm işlər." },
      [routes.bots]: { title: "Bot layihələri", eyebrow: "LAYİHƏLƏR / BOTLAR", description: "Botların imkanları və hər biri haqqında ətraflı məlumat." },
      [routes.team]: { title: "Komanda", eyebrow: "İNSANLAR / KOMANDA", description: "Layihələrdə iştirak edən insanlar." },
      [routes.plythonic]: { title: "Plythonic", eyebrow: "KOMANDA / PLYTHONIC", description: "Plythonic haqqında məlumat." },
      [routes.servers]: { title: "Serverlər və sistemlər", eyebrow: "İNFRASTRUKTUR / SERVERLƏR", description: "İdarə etdiyim serverlər və texniki sistemlər." },
      [routes.abyssbot]: { title: "abyssBOT", eyebrow: "BOTLAR / abyssBOT", description: "Təxminən 400 əmri olan güclü public Discord botu." },
      [routes.commands]: { title: "abyssBOT əmrləri", eyebrow: "abyssBOT / ƏMRLƏR", description: "Botun istifadə qaydaları və əmrləri." },
      [routes.invite]: { title: "abyssBOT dəvəti", eyebrow: "abyssBOT / DƏVƏT", description: "abyssBOT icmasına qoşul." },
      [routes.support]: { title: "abyssBOT dəstəyi", eyebrow: "abyssBOT / DƏSTƏK", description: "Suallar və dəstək üçün Discord icması." }
    },
    notFound: { title: "Cay iciyoz gelcez :D", eyebrow: "404 / ÇAY FASİLƏSİ", description: "Deyəsən developerlər çay içməyə gedib :D" },
    notFoundContent: "Sən də çay iç, ya da botlara bax. Ghost-u sağ yuxarıdakı menyudan aktiv edə bilərsən :D"
  },
  tr: {
    siteName: "abyss700",
    navLabel: "Ana gezinme",
    nav: [
      { href: routes.main, label: "Ana Sayfa" },
      { href: routes.about, label: "Hakkımda" },
      { href: routes.bots, label: "Botlar" },
      { href: routes.team, label: "Ekip" },
      { href: routes.servers, label: "Sunucular" }
    ],
    botNavLabel: "abyssBOT bölümleri",
    botNav: [
      { href: routes.abyssbot, label: "Genel Bakış" },
      { href: routes.commands, label: "Komutlar" },
      { href: routes.invite, label: "Davet" },
      { href: routes.support, label: "Destek" }
    ],
    botProjectsLabel: "BOT PROJELERİ",
    sidebarSite: "SİTE",
    sidebarBot: "abyssBOT",
    sidebarNote: "Kişisel projeler",
    sidebarSections: "Sayfa bölümleri",
    homeLandingText: "Discord botları ve dijital projeler için karanlığın içinde yeni bir alan.",
    homeProcessTitle: "Bir proje nasıl oluşturulur?",
    homeProcessDescription: "Yapmak istediğin projeyi düşün, kodu yazıp dene, hataları düzelt ve sonucunu paylaş.",
    homeProcessSteps: [
      { title: "Bir fikir düşün", mobileTitle: "Fikir", description: "Ne yapmak istediğine karar ver." },
      { title: "Kodu yaz", mobileTitle: "Kod", description: "Fikrini kodla ve ilk sürümü hazırla." },
      { title: "Test et ve hataları düzelt", mobileTitle: "Test ve düzelt", description: "Kontrol et, hataları bul ve çöz." },
      { title: "Paylaş", mobileTitle: "Paylaş", description: "Hazır projeni paylaş, başkaları da kullansın." }
    ],
    homeCardsLabel: "Site bölümleri",
    homeCards: [
      { href: routes.about, id: "01", label: "PROFİL", title: "Hakkımda", text: "Ben ve geliştirdiğim işler hakkında." },
      { href: routes.bots, id: "02", label: "PROJELER", title: "Botlar", text: "Bot projeleri, komutlar ve kullanım bilgileri." },
      { href: routes.team, id: "03", label: "Bot / Web Developer", title: "Ekip", text: "Projelerde yer alan ekip üyeleri." },
      { href: routes.servers, id: "04", label: "SİSTEMLER", title: "Sunucular", text: "Sunucular ve teknik sistemler hakkında." }
    ],
    botCardLabel: "BOT PROJESİ",
    robot: {
      buttonLabel: "Küçük robota dokun",
      welcomeLine: "Merhaba! Sana nasıl yardımcı olabilirim?",
      dragLine: "Ah... kendi kendime geziyordum.",
      shakenLine: "Ay, başım döndü, yapma!",
      collisionLines: ["Hop! Duvara çarptım.", "Bu duvar artık beni tanıyor.", "Duvar da bıktı, ben de."],
      allWallsLine: "Sanırım bütün duvarlar artık beni tanıyor.",
      scaredLine: "Korkuyorum, beni aşağı indir.",
      gamePrompt: "Oyun oynayalım mı?",
      gameYes: "Evet!",
      gameLater: "Sonra",
      gameTitle: "Snake",
      gameInstruction: "Ok tuşlarıyla veya dokunma düğmeleriyle yılanı yönet.",
      gameCloseLabel: "Oyunu kapat",
      gameProgress: "Puan: {count}",
      gameSuccess: "Harika! Alanı doldurdun.",
      gameOver: "Oyun bitti. Yeniden oynayalım mı?",
      gameAgain: "Yeniden oyna",
      gameControlsLabel: "Yön düğmeleri",
      gameUp: "Yukarı",
      gameDown: "Aşağı",
      gameLeft: "Sola",
      gameRight: "Sağa"
    },
    botPickerLabel: "BOT KEŞFİ",
    botPickerTitle: "Sıradaki keşfin hangi bot olacak?",
    botPickerText: "Karar veremiyor musun? Senin için rastgele bir bot seçelim.",
    botPickerButton: "Bana bir bot seç",
    botPickerResult: "Rastgele seçim",
    botDetailEyebrow: "BOT PROJESİ / DETAYLAR",
    botDetailsLabel: "NE İŞE YARIYOR?",
    botBackLink: "Tüm botlara göz at",
    aboutLabel: "HAKKIMDA",
    aboutRole: "Bot / Web Developer",
    profileLink: "Profili gör",
    profileLinksLabel: "BAĞLANTILAR",
    projectLabel: "ÖNE ÇIKAN PROJE",
    projectText: "Bot projesinin sayfaları.",
    moreLink: "Daha fazla",
    discordAction: "Discord'a git",
    returnHome: "Ana sayfaya dön",
    languageLabel: "Dil seçimi",
    menuLabel: "Menüyü aç / kapat",
    companionLabel: "Ghost",
    companionOn: "ON",
    companionOff: "OFF",
    ambientMusicLabel: "Müzik",
    ambientMusicOn: "ON",
    ambientMusicOff: "OFF",
    ambientMusicUnavailable: "KULLANILAMIYOR",
    ambientMusicGesture: "Ses ilk dokunuştan sonra başlar",
    otherAccounts: "DİĞER HESAPLAR",
    systemsLabel: "SİSTEMLER",
    lightMode: "Açık tema",
    darkMode: "Koyu tema",
    footer: "© 2026 Copyright by abyss700",
    footerBlurb: "Discord botları ve web projeleri geliştiriyorum. Bir fikrin varsa Discord'dan yaz, birlikte yapalım.",
    footerPlatform: "SİTE",
    footerSupport: "DESTEK",
    footerContact: "İLETİŞİM",
    backToTop: "Başa dön",
    pages: {
      [routes.main]: { title: "Dijital alanım", eyebrow: "abyss700 / ANA SAYFA", description: "Bot ve Web Developer. Projelerime ve işlerime hoş geldin." },
      [routes.about]: { title: "Hakkımda", eyebrow: "PROFİL / abyss700", description: "Ben ve yaptığım işler hakkında." },
      [routes.bots]: { title: "Bot projeleri", eyebrow: "PROJELER / BOTLAR", description: "Botların özellikleri ve her biri hakkında ayrıntılı bilgiler." },
      [routes.team]: { title: "Ekip", eyebrow: "İNSANLAR / EKİP", description: "Projelerde yer alan kişiler." },
      [routes.plythonic]: { title: "Plythonic", eyebrow: "EKİP / PLYTHONIC", description: "Plythonic hakkında bilgi." },
      [routes.servers]: { title: "Sunucular ve sistemler", eyebrow: "ALTYAPI / SUNUCULAR", description: "Yönettiğim sunucular ve teknik sistemler." },
      [routes.abyssbot]: { title: "abyssBOT", eyebrow: "BOTLAR / abyssBOT", description: "Yaklaşık 400 komuta sahip güçlü bir herkese açık Discord botu." },
      [routes.commands]: { title: "abyssBOT komutları", eyebrow: "abyssBOT / KOMUTLAR", description: "Botun kullanım bilgileri ve komutları." },
      [routes.invite]: { title: "abyssBOT daveti", eyebrow: "abyssBOT / DAVET", description: "abyssBOT topluluğuna katıl." },
      [routes.support]: { title: "abyssBOT desteği", eyebrow: "abyssBOT / DESTEK", description: "Sorular ve destek için Discord topluluğu." }
    },
    notFound: { title: "Sayfa kayıp!", eyebrow: "404 / ÇAY MOLASI", description: "Çay içiyoruz, geleceğiz :D" },
    notFoundContent: "Galiba geliştiriciler çay içmeye gitti :D\n\nSen de çay iç ya da botlara göz at. Ghost'u sağ üstteki menüden açabilirsin :D"
  },
  en: {
    siteName: "abyss700",
    navLabel: "Main navigation",
    nav: [
      { href: routes.main, label: "Home" },
      { href: routes.about, label: "About" },
      { href: routes.bots, label: "Bots" },
      { href: routes.team, label: "Team" },
      { href: routes.servers, label: "Servers" }
    ],
    botNavLabel: "abyssBOT sections",
    botNav: [
      { href: routes.abyssbot, label: "Overview" },
      { href: routes.commands, label: "Commands" },
      { href: routes.invite, label: "Invite" },
      { href: routes.support, label: "Support" }
    ],
    botProjectsLabel: "BOT PROJECTS",
    sidebarSite: "SITE",
    sidebarBot: "abyssBOT",
    sidebarNote: "Personal projects",
    sidebarSections: "Page sections",
    homeLandingText: "A new space in the dark for Discord bots and digital projects.",
    homeProcessTitle: "How do you build a project?",
    homeProcessDescription: "Think of the project you want to make, write and test code, fix issues, and share what you build.",
    homeProcessSteps: [
      { title: "Think of an idea", mobileTitle: "Idea", description: "Decide what you want to create." },
      { title: "Write the code", mobileTitle: "Code", description: "Turn your idea into code and make a first version." },
      { title: "Test and fix errors", mobileTitle: "Test & fix", description: "Try it out, find errors, and fix them." },
      { title: "Share", mobileTitle: "Share", description: "Share the finished project so others can use it." }
    ],
    homeCardsLabel: "Site sections",
    homeCards: [
      { href: routes.about, id: "01", label: "PROFILE", title: "About", text: "A little about me and the work I build." },
      { href: routes.bots, id: "02", label: "PROJECTS", title: "Bots", text: "Bot projects, commands, and usage details." },
      { href: routes.team, id: "03", label: "Bot / Web Developer", title: "Team", text: "People involved in the projects." },
      { href: routes.servers, id: "04", label: "SYSTEMS", title: "Servers", text: "Servers and technical systems." }
    ],
    botCardLabel: "BOT PROJECT",
    robot: {
      buttonLabel: "Tap the little robot",
      welcomeLine: "Hi! How can I help you?",
      dragLine: "Oh... I was exploring on my own.",
      shakenLine: "Whoa, I'm dizzy—please stop!",
      collisionLines: ["Boop! I bumped into a wall.", "This wall knows me by now.", "I think the wall and I need some space."],
      allWallsLine: "I think all the walls know me by now.",
      scaredLine: "I'm scared, take me back down.",
      gamePrompt: "Shall we play a game?",
      gameYes: "Yes!",
      gameLater: "Later",
      gameTitle: "Snake",
      gameInstruction: "Use the arrow keys or touch controls to guide the snake.",
      gameCloseLabel: "Close the game",
      gameProgress: "Score: {count}",
      gameSuccess: "Nice! You filled the board.",
      gameOver: "Game over. Want to try again?",
      gameAgain: "Play again",
      gameControlsLabel: "Direction controls",
      gameUp: "Up",
      gameDown: "Down",
      gameLeft: "Left",
      gameRight: "Right"
    },
    botPickerLabel: "BOT DISCOVERY",
    botPickerTitle: "Which bot will you discover next?",
    botPickerText: "Can't decide? Let us pick a random bot for you.",
    botPickerButton: "Pick a bot for me",
    botPickerResult: "Random pick",
    botDetailEyebrow: "BOT PROJECT / DETAILS",
    botDetailsLabel: "WHAT IT DOES",
    botBackLink: "Browse all bots",
    aboutLabel: "ABOUT",
    aboutRole: "Bot / Web Developer",
    profileLink: "View profile",
    profileLinksLabel: "LINKS",
    projectLabel: "FEATURED PROJECT",
    projectText: "Bot project pages.",
    moreLink: "Learn more",
    discordAction: "Open Discord",
    returnHome: "Return home",
    languageLabel: "Language",
    menuLabel: "Open or close navigation",
    companionLabel: "Ghost",
    companionOn: "ON",
    companionOff: "OFF",
    ambientMusicLabel: "Music",
    ambientMusicOn: "ON",
    ambientMusicOff: "OFF",
    ambientMusicUnavailable: "UNAVAILABLE",
    ambientMusicGesture: "Audio starts after your first click",
    otherAccounts: "OTHER ACCOUNTS",
    systemsLabel: "SYSTEMS",
    lightMode: "Light mode",
    darkMode: "Dark mode",
    footer: "© 2026 Copyright by abyss700",
    footerBlurb: "I build Discord bots and web projects. Have an idea? Message me on Discord and let's build it together.",
    footerPlatform: "PLATFORM",
    footerSupport: "SUPPORT",
    footerContact: "CONTACT",
    backToTop: "Back to top",
    pages: {
      [routes.main]: { title: "My digital space", eyebrow: "abyss700 / HOME", description: "Bot and Web Developer. Welcome to my projects and work." },
      [routes.about]: { title: "About me", eyebrow: "PROFILE / abyss700", description: "A little about me and the work I do." },
      [routes.bots]: { title: "Bot projects", eyebrow: "PROJECTS / BOTS", description: "Explore what each bot does and learn more about its features." },
      [routes.team]: { title: "Team", eyebrow: "PEOPLE / TEAM", description: "People involved in the projects." },
      [routes.plythonic]: { title: "Plythonic", eyebrow: "TEAM / PLYTHONIC", description: "Information about Plythonic." },
      [routes.servers]: { title: "Servers and systems", eyebrow: "INFRASTRUCTURE / SERVERS", description: "Servers and technical systems I manage." },
      [routes.abyssbot]: { title: "abyssBOT", eyebrow: "BOTS / abyssBOT", description: "A powerful public Discord bot with around 400 commands." },
      [routes.commands]: { title: "abyssBOT commands", eyebrow: "abyssBOT / COMMANDS", description: "Bot usage information and commands." },
      [routes.invite]: { title: "Invite abyssBOT", eyebrow: "abyssBOT / INVITE", description: "Join the abyssBOT community." },
      [routes.support]: { title: "abyssBOT support", eyebrow: "abyssBOT / SUPPORT", description: "Discord community for questions and support." }
    },
    notFound: { title: "This page wandered off", eyebrow: "404 / TEA BREAK", description: "We're having tea, we'll be back :D" },
    notFoundContent: "Looks like the developers went for tea :D\n\nGrab some tea or browse the bots. You can enable Ghost from the menu at the top right :D"
  }
};
export const localizedContent: Record<Language, Record<string, string>> = {
  az: {
    "/main/": mainAz,
    "/about/": aboutAz,
    "/bots/": botsAz,
    "/team/": teamAz,
    "/team/plythonic/": plythonicAz,
    "/servers/": serversAz,
    "/bots/abyssbot/": abyssBotAz,
    "/bots/abyssbot/commands/": commandsAz,
    "/bots/abyssbot/invite/": inviteAz,
    "/bots/abyssbot/support/": supportAz
  },
  tr: {
    "/main/": mainTr,
    "/about/": aboutTr,
    "/bots/": botsTr,
    "/team/": teamTr,
    "/team/plythonic/": plythonicTr,
    "/servers/": serversTr,
    "/bots/abyssbot/": abyssBotTr,
    "/bots/abyssbot/commands/": commandsTr,
    "/bots/abyssbot/invite/": inviteTr,
    "/bots/abyssbot/support/": supportTr
  },
  en: {
    "/main/": mainEn,
    "/about/": aboutEn,
    "/bots/": botsEn,
    "/team/": teamEn,
    "/team/plythonic/": plythonicEn,
    "/servers/": serversEn,
    "/bots/abyssbot/": abyssBotEn,
    "/bots/abyssbot/commands/": commandsEn,
    "/bots/abyssbot/invite/": inviteEn,
    "/bots/abyssbot/support/": supportEn
  }
};

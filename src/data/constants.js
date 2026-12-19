import meImg from "../assets/images/me.webp";

import jsImg from "../assets/images/skills/js.webp";
import muiImg from "../assets/images/skills/mui.webp";
import firebaseImg from "../assets/images/skills/firebase.webp";
import figmaImg from "../assets/images/skills/Figma.webp";
import csImg from "../assets/images/skills/cs.svg.webp";
import bootstrapImg from "../assets/images/skills/bootstrap.svg";
import nextJsImg from "../assets/images/skills/next-js.webp";
import htmlImg from "../assets/images/skills/html.webp";
import cssImg from "../assets/images/skills/css.svg";
import githubImg from "../assets/images/skills/github.webp";
import reactImg from "../assets/images/skills/react.webp";
import reduxImg from "../assets/images/skills/redux.webp";
import sassImg from "../assets/images/skills/sass.webp";
import tailwindImg from "../assets/images/skills/tailwind.webp";
import nodejsImg from "../assets/images/skills/nodejs.svg";
import expressImg from "../assets/images/skills/express.webp";
import postmanImg from "../assets/images/skills/postman.webp";
import scratchImg from "../assets/images/skills/scratch.svg";
import tinkercadImg from "../assets/images/skills/tinkercad.webp";

import hscImg from "../assets/images/experience/hsc.webp";
import alqoritmikaImg from "../assets/images/experience/alqoritmika.webp";
import itbrainsImg from "../assets/images/experience/itbrains.webp";
import companyImg from "../assets/images/experience/company.webp";
import jetAcademyImg from "../assets/images/experience/jet-academy.webp";

import fitbMoviesImg from "../assets/images/projects/fitb-movies.webp";
import fitbNotepadImg from "../assets/images/projects/fitb-notepad.webp";
import fitbGameImg from "../assets/images/projects/fitb-game.webp";
import jerseyStoreImg from "../assets/images/projects/jersey-store.webp";
import fitbFinderImg from "../assets/images/projects/fitb-finder.webp";
import codelingoImg from "../assets/images/projects/codelingo.webp";
import modshopImg from "../assets/images/projects/modshop.webp";
import dolphinBookImg from "../assets/images/projects/dolphin-book.webp";
import fitbAlgoImg from "../assets/images/projects/fitb-algo.webp";
import chessCraftImg from "../assets/images/projects/chesscraft.webp";

import cssFreecodecampImg from "../assets/images/certificates/css-freecodecamp.webp";
import cssHackerrankImg from "../assets/images/certificates/css-hackerrank.webp";
import codeacademyImg from "../assets/images/certificates/codeacademy.webp";
import reactSimplilearnImg from "../assets/images/certificates/react-simplilearn.webp";
import jsHackerrankImg from "../assets/images/certificates/js-hackerrank.webp";
import jedAcademyImg from "../assets/images/certificates/jed-academy.webp";
import teflImg from "../assets/images/certificates/tefl.webp";
import fsimFrontendImg from "../assets/images/certificates/4sim-frontend.webp";
import milliHakatonImg from "../assets/images/certificates/milli-hakaton.webp";
import pashaHackathonImg from "../assets/images/certificates/pasha-hackathon.webp";
import frontendReactHackerrankImg from "../assets/images/certificates/frontend-developer-react-hackerrank.webp";
import javascriptIntermediateHackerrankImg from "../assets/images/certificates/javascript-intermediate-hackerrank.webp";
import googleAiEssentialsImg from "../assets/images/certificates/google-ai-essentials.webp";
import safaviStemImg from "../assets/images/certificates/stem.webp";
import generativeAiImg from "../assets/images/certificates/generative-ai.webp";
import codeForFutureImg from "../assets/images/certificates/code-for-future.webp";

import milliHakatonTeam931Img from "../assets/images/achievements/milli-hakaton-2025-team-9-31.webp";
import milliHakatonTeam932Img from "../assets/images/achievements/milli-hakaton-2025-team-9-32.webp";
import rcCodeHasanImg from "../assets/images/achievements/rc-code-2026-hasan-talibzade.webp";
import rcCodeAmirImg from "../assets/images/achievements/rc-code-2026-amir-huseyn.webp";
import rcCodePoladImg from "../assets/images/achievements/rc-code-2026-polad-bextiyarzade.webp";
import codingOlympiadPoladImg from "../assets/images/achievements/coding-olympiad-2026-polad-bextiyarzade.webp";
import codingOlympiadAmirImg from "../assets/images/achievements/coding-olympiad-2026-amir-huseyn.webp";

export const navigations = [
  {
    label: { en: "About", az: "Haqqımda" },
    value: "#about",
  },
  {
    label: { en: "Skills", az: "Bacarıqlar" },
    value: "#skills",
  },

  {
    label: { en: "Projects", az: "Layihələr" },
    value: "#projects",
  },
  {
    label: { en: "Journey", az: "Karyera" },
    children: [
      {
        label: { en: "Education", az: "Təhsil" },
        value: "#education",
      },
      {
        label: { en: "Experience", az: "Təcrübə" },
        value: "#experience",
      },
      {
        label: { en: "Certificates", az: "Sertifikatlar" },
        value: "#certificates",
      },
    ],
  },
  {
    label: { en: "Achievements", az: "Nailiyyətlər" },
    value: "#achievements",
  },
  {
    label: { en: "Contact me", az: "Əlaqə" },
    value: "#contact",
  },
];

export const contactDetail = {
  description: {
    en: "Want to get in touch? I'd love to hear from you. Feel free to use the contact form.",
    az: "Əlaqə saxlamaq istəyirsiniz? Sizdən xəbər almağa şad olaram. Əlaqə formasından rahatlıqla istifadə edə bilərsiniz.",
  },
  infos: [
    {
      icon: "ri-map-pin-line",
      label: { en: "Baku, Azerbaijan", az: "Bakı, Azərbaycan" },
    },
    {
      icon: "ri-mail-line",
      label: "fakhrigajar@gmail.com",
    },
    {
      icon: "ri-phone-fill",
      label: "+994 (070) 382 18 11",
    },
  ],
  socials: [
    {
      value: "https://www.facebook.com/profile.php?id=100088924454057",
      icon: "ri-facebook-fill",
    },
    {
      value: "https://github.com/fakhrigajar",
      icon: "ri-github-line",
    },
    {
      value: "https://www.instagram.com/faakhrii03/",
      icon: "ri-instagram-line",
    },
    {
      value: "https://www.linkedin.com/in/fakhrigajar/",
      icon: "ri-linkedin-fill",
    },
  ],
  fields: [
    {
      element: "input",
      type: "text",
      label: "Your Name",
      name: "name",
    },
    {
      element: "input",
      type: "email",
      label: "Email",
      name: "email",
    },
    {
      element: "input",
      type: "number",
      label: "Phone",
      name: "phone",
    },
    {
      element: "textarea",
      type: "text",
      label: "Message",
      name: "message",
    },
  ],
};

export const about = {
  name: "Fakhri Gajar",
  nativeName: "Fəxri Qacar",
  description: {
    en: "I’m a passionate Frontend Developer focused on crafting clean, responsive, and user-friendly web interfaces. I love turning ideas into interactive digital experiences using modern web technologies.",
    az: "Təmiz, responsiv və istifadəçi dostu veb interfeyslər yaratmağa fokuslanmış, işini sevən Frontend Developerəm. Müasir veb texnologiyaları ilə ideyaları interaktiv rəqəmsal təcrübələrə çevirməyi sevirəm.",
  },
  // Typed after "I am a" (English) and "Mən" (Azerbaijani) in the hero.
  roles: {
    en: ["Frontend Developer", "Coder", "Programmer"],
    az: ["Frontend Developerəm", "proqramçıyam", "kod yazıram"],
  },
  resume:
    "https://drive.google.com/file/d/1OF5OBRZb6AWol0lO9-q3QW_BKwSN17Jf/view?usp=sharing",
  image: meImg,
};

export const skills = [
  { label: "Javascript", image: jsImg },
  { label: "Material UI", image: muiImg },
  { label: "Firebase", image: firebaseImg },
  { label: "Figma", image: figmaImg },
  { label: "C#", image: csImg },
  { label: "Bootstrap", image: bootstrapImg },
  { label: "Next JS", image: nextJsImg },
  { label: "HTML", image: htmlImg },
  { label: "CSS", image: cssImg },
  { label: "GitHub", image: githubImg },
  { label: "React JS", image: reactImg },
  { label: "Redux", image: reduxImg },
  { label: "SASS/SCSS", image: sassImg },
  { label: "Tailwind CSS", image: tailwindImg },
  { label: "Node JS", image: nodejsImg },
  { label: "Express JS", image: expressImg },
  { label: "Postman", image: postmanImg },
  { label: "Scratch", image: scratchImg },
  { label: "Tinkercad", image: tinkercadImg },
];

export const experiences = [
  {
    position: { en: "ICT Instructor", az: "İKT müəllimi" },
    company: "Hadaf Stars Campus",
    image: hscImg,
    date: { start: "Sep 2025", end: "", ongoing: true },
    skills: [],
  },
  {
    position: "Mentor — Məktəblilərarası Milli Hakaton",
    company: "Algoritmika",
    image: alqoritmikaImg,
    date: { start: "Nov 2026", end: "Dec 2026", ongoing: false },
    skills: ["HTML", "CSS", "Flask", "Pandas", "PyQT", "PyGame"],
  },
  {
    position: "Frontend Developer (Mentor)",
    company: "IT Brains",
    image: itbrainsImg,
    date: { start: "September 2024", end: "November 2024", ongoing: false },
    skills: [
      "Front-End Development",
      "JavaScript",
      "Problem Solving",
      "Analytical Skills",
      "HTML",
      "CSS",
    ],
  },
  {
    position: {
      en: "Frontend Developer (Startup)",
      az: "Frontend Developer (Startap)",
    },
    company: "NEXT US",
    image: companyImg,
    date: { start: "May 2024", end: "August 2024", ongoing: false },
    skills: [
      "Front-End Development",
      "JavaScript",
      "Problem Solving",
      "Analytical Skills",
      "React.js",
      "HTML",
      "CSS",
      "SCSS",
      "Axios",
      "REST API",
    ],
  },
  {
    position: {
      en: "Frontend Developer (Intern)",
      az: "Frontend Developer (Təcrübəçi)",
    },
    company: "JET Academy",
    image: jetAcademyImg,
    date: { start: "May 2024", end: "June 2024", ongoing: false },
    skills: [
      "Front-End Development",
      "JavaScript",
      "Problem Solving",
      "Analytical Skills",
      "React.js",
      "HTML",
      "CSS",
      "SCSS",
    ],
  },
];

export const educations = [
  {
    institution: {
      en: "Azerbaijan Technical University",
      az: "Azərbaycan Texniki Universiteti",
    },
    degree: {
      en: "Master / Multichannel Telecommunications Engineering",
      az: "Magistr / Çoxkanallı telekommunikasiya mühəndisliyi",
    },
    date: { start: "Sep 2025", end: "", ongoing: true },
  },
  {
    institution: {
      en: "Azerbaijan State Oil and Industry University",
      az: "Azərbaycan Dövlət Neft və Sənaye Universiteti",
    },
    degree: {
      en: "Bachelor / Radiotechnic and Telecommunications Engineering",
      az: "Bakalavr / Radiotexnika və telekommunikasiya mühəndisliyi",
    },
    date: { start: "Sep 2021", end: "Jun 2025", ongoing: false },
  },
];

export const projects = [
  {
    name: "ChessCraft",
    image: chessCraftImg,
    category: { en: "Web App", az: "Veb tətbiq" },
    skills: ["HTML", "CSS", "Javascript", "React JS", "Tailwind CSS"],
    links: ["https://chesscraft-app.vercel.app/"],
  },
  {
    name: "FITB Algo",
    image: fitbAlgoImg,
    category: { en: "Education", az: "Təhsil" },
    skills: ["HTML", "CSS", "Javascript", "React JS", "Tailwind CSS"],
    links: ["https://fitbalgo-quiz.vercel.app/"],
  },
  {
    name: "Dolphin Book",
    image: dolphinBookImg,
    category: { en: "E-Commerce APP", az: "E-ticarət tətbiqi" },
    skills: ["HTML", "CSS", "Javascript", "React JS", "Tailwind CSS"],
    links: ["https://dolphin-az.netlify.app/"],
  },
  {
    name: "Modshop",
    image: modshopImg,
    category: { en: "Warehouse App", az: "Anbar tətbiqi" },
    skills: ["HTML", "CSS", "Javascript", "React JS", "Tailwind CSS"],
    links: ["https://modshopaz.netlify.app/"],
  },
  {
    name: "CodeLingo",
    image: codelingoImg,
    category: { en: "E-Learning", az: "Onlayn təhsil" },
    skills: ["HTML", "CSS", "Javascript", "React JS", "Tailwind CSS"],
    links: ["https://codelingo-app.netlify.app/"],
  },
  {
    name: "FITB Movies",
    image: fitbMoviesImg,
    category: { en: "Web App", az: "Veb tətbiq" },
    skills: [
      "HTML",
      "CSS",
      "Javascript",
      "Tailwind CSS",
      "Swiper",
      "Ant Design",
      "Formik",
      "Axios",
      "Clerk",
    ],
    links: [
      "https://fitbmovies.vercel.app/",
      "https://github.com/itzjustfitb/fitbmovies",
    ],
  },
  {
    name: "FITB NotePad +",
    image: fitbNotepadImg,
    category: { en: "Web App", az: "Veb tətbiq" },
    skills: [
      "HTML",
      "CSS",
      "Javascript",
      "Tailwind CSS",
      "Clerk",
      "Material UI",
    ],
    links: [
      "https://fitb-notepad-plus.netlify.app/",
      "https://github.com/itzjustfitb/fitb-notepad-plus",
    ],
  },
  {
    name: "FITB Game",
    image: fitbGameImg,
    category: { en: "E-Commerce", az: "E-ticarət" },
    skills: ["HTML", "CSS", "Javascript", "SASS/SCSS"],
    links: [
      "https://fitbgame.netlify.app/",
      "https://github.com/itzjustfitb/FITB-Game",
    ],
  },
  {
    name: "Jersey Store",
    image: jerseyStoreImg,
    category: { en: "E-Commerce", az: "E-ticarət" },
    skills: [
      "HTML",
      "CSS",
      "Javascript",
      "SASS/SCSS",
      "React JS",
      "Redux/Redux Toolkit",
      "Firebase",
      "Axios",
    ],
    links: [
      "https://jerseystoreaz.vercel.app/",
      "https://github.com/itzjustfitb/jersey-store",
    ],
  },
  {
    name: "FITB Finder",
    image: fitbFinderImg,
    category: { en: "Web App", az: "Veb tətbiq" },
    skills: ["HTML", "CSS", "Javascript", "SASS/SCSS", "React JS", "Axios"],
    links: [
      "https://fitbfinder.netlify.app/",
      "https://github.com/itzjustfitb/FITB-Finder",
    ],
  },
];

export const certificates = [
  {
    title: "Responsive Web Design",
    issuer: "freeCodeCamp",
    date: "Oct 2023",
    image: cssFreecodecampImg,
  },
  {
    title: "CSS (Basic)",
    issuer: "HackerRank",
    date: "Oct 2023",
    image: cssHackerrankImg,
  },
  {
    title: "Software Development",
    issuer: "Code Academy",
    date: "Dec 2023",
    image: codeacademyImg,
  },
  {
    title: "Getting Started with ReactJS Components",
    issuer: "Simplilearn SkillUp",
    date: "Dec 2023",
    image: reactSimplilearnImg,
  },
  {
    title: "JavaScript (Basic)",
    issuer: "HackerRank",
    date: "Mar 2024",
    image: jsHackerrankImg,
  },
  {
    title: "Front-End Development Course",
    issuer: "JED Academy",
    date: "Apr 2024",
    image: jedAcademyImg,
  },
  {
    title: "Teaching English as a Foreign Language",
    issuer: "TEFL Professional Institute",
    date: "Jun 2026",
    image: teflImg,
  },
  {
    title: "Frontend Developer Internship",
    issuer: "4SİM",
    date: "Aug - Nov 2025",
    image: fsimFrontendImg,
  },
  {
    title: "Məktəblilərarası Milli Hakaton — Mentor",
    issuer: "Algoritmika",
    date: "Dec 2025",
    image: milliHakatonImg,
  },
  {
    title: "PASHA Hackathon 6.0 — Certificate of Participation",
    issuer: "PASHA Holding",
    date: "May 2026",
    image: pashaHackathonImg,
  },
  {
    title: "Frontend Developer (React)",
    issuer: "HackerRank",
    date: "Jul 2026",
    image: frontendReactHackerrankImg,
  },
  {
    title: "JavaScript (Intermediate)",
    issuer: "HackerRank",
    date: "Jul 2026",
    image: javascriptIntermediateHackerrankImg,
  },
  {
    title: "Google AI Essentials",
    issuer: "Coursera",
    date: "Jul 2026",
    image: googleAiEssentialsImg,
  },
  {
    title: "Rəqəmsal Texnologiyanın Gücü: STEM-də texnoloji trendlər",
    issuer: "Coursera",
    date: "Sep 2026",
    image: safaviStemImg,
  },
  {
    title: "Generative AI: Introduction to Large Language Models",
    issuer: "LinkedIn",
    date: "Aug 2026",
    image: generativeAiImg,
  },
  {
    title: "Frontend Developer",
    issuer: "CodeForFuture",
    date: "Jan 2025",
    image: codeForFutureImg,
  },
];

// Student achievements. Each one is a card in the "Achievements" section and has
// its own page at /achievements/<slug> (/az/achievements/<slug> in Azerbaijani).
// Cards appear in the order listed here.
//
// Text shown to visitors can be one string for both languages, or { en: "...", az: "..." }.
//
//   slug         Unique id used in the page URL: lowercase letters, numbers and dashes.
//   title        Headline shown on the card and the page.
//   award        Result as text: "1st place", "Gold medal", "Finalist", "Best Design award"...
//   place        Optional. 1, 2 or 3 gives the gold, silver or bronze style; leave it out otherwise.
//   category     Hackathon, Olympiad, Competition, Robotics, Project or Certificate
//                (in English: it picks the icon, and the label is translated for you).
//   students     Names of the students. Team results list every member.
//   team         Optional team name.
//   ranking      Optional standing in an overall ranking, e.g. "19th in the country".
//   event, organizer
//   date         In English, e.g. "17 May 2026": month names are translated for you.
//   summary      One or two sentences for the card.
//   description  Paragraphs for the detail page.
//   skills       Optional list of technologies or subjects.
//   images       Optional. The first one is the card cover; the page shows them all.
//                Without images the card shows a medal instead.
//   links        Optional list of { label, url }: the project, a news article, the results table...
const MILLI_HAKATON_2025 = {
  en: "Məktəblilərarası Milli Hakaton is a national inter-school programming competition organized by Algoritmika. The 2025 edition ran from 29 November to 1 December.",
  az: "Məktəblilərarası Milli Hakaton Algoritmikanın təşkil etdiyi ölkə miqyaslı proqramlaşdırma müsabiqəsidir. 2025-ci il hakatonu 29 noyabr – 1 dekabr tarixlərində keçirildi.",
};

const RC_CODE_2026 = {
  en: "RC Code is an online programming competition held by Robot Challenge Azerbaijan with the support of the Ministry of Youth and Sports of Azerbaijan and Azercell. This edition took place on 17 May 2026.",
  az: "RC Code Azərbaycan Respublikası Gənclər və İdman Nazirliyinin və Azercell-in dəstəyi ilə Robot Challenge Azerbaijan tərəfindən keçirilən onlayn proqramlaşdırma yarışmasıdır. Yarışma 17 may 2026-cı il tarixində keçirildi.",
};

const CODING_OLYMPIAD_2026 = {
  en: "The International Coding Olympiad is organized by Main Team Organization in collaboration with Codementum and CodeCombat. Its 6th edition (2026–2027) was held on 28 November 2026.",
  az: "Beynəlxalq Kodlaşdırma Olimpiadası Main Team Organization tərəfindən Codementum və CodeCombat ilə birgə təşkil olunur. Olimpiadanın 6-cı mövsümü (2026–2027) 28 noyabr 2026-cı il tarixində keçirildi.",
};

const MILLI_HAKATON_TITLE = (place) => ({
  en: `${place.en} at Məktəblilərarası Milli Hakaton`,
  az: `Məktəblilərarası Milli Hakatonda ${place.az}`,
});

const CODING_OLYMPIAD = {
  title: {
    en: "Bronze medal at the International Coding Olympiad",
    az: "Beynəlxalq Kodlaşdırma Olimpiadasında bürünc medal",
  },
  event: {
    en: "6th International Coding Olympiad, Computer Science category",
    az: "6-cı Beynəlxalq Kodlaşdırma Olimpiadası, Computer Science kateqoriyası",
  },
  links: [
    {
      label: { en: "Coding Olympiad website", az: "Coding Olympiad saytı" },
      url: "https://www.codingolympiad.org",
    },
  ],
};

const RC_CODE_EVENT = {
  en: "RC Code, Scratch category",
  az: "RC Code, Scratch kateqoriyası",
};

const SILVER_MEDAL = { en: "Silver medal", az: "Gümüş medal" };
const BRONZE_MEDAL = { en: "Bronze medal", az: "Bürünc medal" };

export const achievements = [
  {
    slug: "milli-hakaton-2025-team-9-31",
    title: MILLI_HAKATON_TITLE({ en: "2nd place", az: "2-ci yer" }),
    award: { en: "2nd place", az: "2-ci yer" },
    place: 2,
    category: "Hackathon",
    students: [
      "Tuncay Cəfərli",
      "Əhməd Naim",
      "Rəvan Cahangirli",
      "Tunar Hacızadə",
    ],
    team: "9_31",
    event: "Məktəblilərarası Milli Hakaton",
    organizer: "Algoritmika",
    date: "29 Nov – 1 Dec 2025",
    summary: {
      en: "Team 9_31 took 2nd place at the national inter-school hackathon organized by Algoritmika.",
      az: "9_31 komandası Algoritmikanın təşkil etdiyi Məktəblilərarası Milli Hakatonda 2-ci yeri tutdu.",
    },
    description: {
      en: [
        MILLI_HAKATON_2025.en,
        "Tuncay, Əhməd, Rəvan and Tunar competed as team 9_31 and finished in 2nd place. Each member received a certificate for the result. I was the team's mentor during the hackathon.",
      ],
      az: [
        MILLI_HAKATON_2025.az,
        "Tuncay, Əhməd, Rəvan və Tunar 9_31 komandası olaraq yarışdı və 2-ci yeri tutdu. Komandanın hər üzvü bu nəticəyə görə sertifikatla təltif olundu. Hakaton boyu komandanın mentoru mən idim.",
      ],
    },
    images: [milliHakatonTeam931Img],
  },
  {
    slug: "milli-hakaton-2025-team-9-32",
    title: MILLI_HAKATON_TITLE({ en: "3rd place", az: "3-cü yer" }),
    award: { en: "3rd place", az: "3-cü yer" },
    place: 3,
    category: "Hackathon",
    students: [
      "Üzeyir İsrafilzadə",
      "Tuncay Paşayev",
      "Münəvvər Zeynallı",
      "Musa Səftərzadə",
    ],
    team: "9_32",
    event: "Məktəblilərarası Milli Hakaton",
    organizer: "Algoritmika",
    date: "29 Nov – 1 Dec 2025",
    summary: {
      en: "Team 9_32 took 3rd place at the national inter-school hackathon organized by Algoritmika.",
      az: "9_32 komandası Algoritmikanın təşkil etdiyi Məktəblilərarası Milli Hakatonda 3-cü yeri tutdu.",
    },
    description: {
      en: [
        MILLI_HAKATON_2025.en,
        "Üzeyir, Tuncay, Münəvvər and Musa competed as team 9_32 and finished in 3rd place. Each member received a certificate for the result. I was the team's mentor during the hackathon.",
      ],
      az: [
        MILLI_HAKATON_2025.az,
        "Üzeyir, Tuncay, Münəvvər və Musa 9_32 komandası olaraq yarışdı və 3-cü yeri tutdu. Komandanın hər üzvü bu nəticəyə görə sertifikatla təltif olundu. Hakaton boyu komandanın mentoru mən idim.",
      ],
    },
    images: [milliHakatonTeam932Img],
  },
  {
    slug: "coding-olympiad-2026-polad-bextiyarzade",
    title: CODING_OLYMPIAD.title,
    award: BRONZE_MEDAL,
    place: 3,
    category: "Olympiad",
    students: ["Polad Bəxtiyarzadə"],
    event: CODING_OLYMPIAD.event,
    organizer: "Main Team Organization",
    date: "28 Nov 2026",
    summary: {
      en: "Polad won a bronze medal in the Computer Science category of the 6th International Coding Olympiad.",
      az: "Polad 6-cı Beynəlxalq Kodlaşdırma Olimpiadasının Computer Science kateqoriyasında bürünc medal qazandı.",
    },
    description: {
      en: [
        CODING_OLYMPIAD_2026.en,
        "Polad competed in the Computer Science category in the grade 4 group and was awarded a bronze medal.",
      ],
      az: [
        CODING_OLYMPIAD_2026.az,
        "Polad Computer Science kateqoriyasında 4-cü siniflər arasında yarışdı və bürünc medala layiq görüldü.",
      ],
    },
    images: [codingOlympiadPoladImg],
    links: CODING_OLYMPIAD.links,
  },
  {
    slug: "coding-olympiad-2026-amir-huseyn",
    title: CODING_OLYMPIAD.title,
    award: BRONZE_MEDAL,
    place: 3,
    category: "Olympiad",
    students: ["Amir Huseyn"],
    event: CODING_OLYMPIAD.event,
    organizer: "Main Team Organization",
    date: "28 Nov 2026",
    summary: {
      en: "Amir won a bronze medal in the Computer Science category of the 6th International Coding Olympiad.",
      az: "Amir 6-cı Beynəlxalq Kodlaşdırma Olimpiadasının Computer Science kateqoriyasında bürünc medal qazandı.",
    },
    description: {
      en: [
        CODING_OLYMPIAD_2026.en,
        "Amir competed in the Computer Science category in the grade 5 group and was awarded a bronze medal.",
      ],
      az: [
        CODING_OLYMPIAD_2026.az,
        "Amir Computer Science kateqoriyasında 5-ci siniflər arasında yarışdı və bürünc medala layiq görüldü.",
      ],
    },
    images: [codingOlympiadAmirImg],
    links: CODING_OLYMPIAD.links,
  },
  {
    slug: "rc-code-2026-hasan-talibzade",
    title: {
      en: "Silver medal at Robot Challenge Azerbaijan",
      az: "Robot Challenge Azerbaijan yarışmasında gümüş medal",
    },
    award: SILVER_MEDAL,
    place: 2,
    category: "Competition",
    students: ["Həsən Talıbzadə"],
    ranking: { en: "19th in the country", az: "Ölkə üzrə 19-cu yer" },
    event: RC_CODE_EVENT,
    organizer: "Robot Challenge Azerbaijan",
    date: "17 May 2026",
    summary: {
      en: "Həsən won a silver medal certificate (Second Prize) in the Scratch category and placed 19th in the national ranking.",
      az: "Həsən Scratch kateqoriyasında gümüş medal sertifikatı (Second Prize) qazandı və ölkə reytinqində 19-cu yeri tutdu.",
    },
    description: {
      en: [
        RC_CODE_2026.en,
        "Həsən competed in the Scratch category, won the Second Prize award and placed 19th in the national ranking.",
      ],
      az: [
        RC_CODE_2026.az,
        "Həsən Scratch kateqoriyasında yarışaraq \"Second Prize\" nominasiyasını qazandı və ölkə reytinqində 19-cu yeri tutdu.",
      ],
    },
    skills: ["Scratch"],
    images: [rcCodeHasanImg],
  },
  {
    slug: "rc-code-2026-amir-huseyn",
    title: {
      en: "Bronze medal at Robot Challenge Azerbaijan",
      az: "Robot Challenge Azerbaijan yarışmasında bürünc medal",
    },
    award: BRONZE_MEDAL,
    place: 3,
    category: "Competition",
    students: ["Amir Huseyn"],
    ranking: { en: "31st in the country", az: "Ölkə üzrə 31-ci yer" },
    event: RC_CODE_EVENT,
    organizer: "Robot Challenge Azerbaijan",
    date: "17 May 2026",
    summary: {
      en: "Amir won a bronze medal certificate (Third Prize) in the Scratch category and placed 31st in the national ranking.",
      az: "Amir Scratch kateqoriyasında bürünc medal sertifikatı (Third Prize) qazandı və ölkə reytinqində 31-ci yeri tutdu.",
    },
    description: {
      en: [
        RC_CODE_2026.en,
        "Amir competed in the Scratch category, won the Third Prize award and placed 31st in the national ranking.",
      ],
      az: [
        RC_CODE_2026.az,
        "Amir Scratch kateqoriyasında yarışaraq \"Third Prize\" nominasiyasını qazandı və ölkə reytinqində 31-ci yeri tutdu.",
      ],
    },
    skills: ["Scratch"],
    images: [rcCodeAmirImg],
  },
  {
    slug: "rc-code-2026-polad-bextiyarzade",
    title: {
      en: "Bronze medal at Robot Challenge Azerbaijan",
      az: "Robot Challenge Azerbaijan yarışmasında bürünc medal",
    },
    award: BRONZE_MEDAL,
    place: 3,
    category: "Competition",
    students: ["Polad Bəxtiyarzadə"],
    ranking: { en: "35th in the country", az: "Ölkə üzrə 35-ci yer" },
    event: RC_CODE_EVENT,
    organizer: "Robot Challenge Azerbaijan",
    date: "17 May 2026",
    summary: {
      en: "Polad won a bronze medal certificate (Third Prize) in the Scratch category and placed 35th in the national ranking.",
      az: "Polad Scratch kateqoriyasında bürünc medal sertifikatı (Third Prize) qazandı və ölkə reytinqində 35-ci yeri tutdu.",
    },
    description: {
      en: [
        RC_CODE_2026.en,
        "Polad competed in the Scratch category, won the Third Prize award and placed 35th in the national ranking.",
      ],
      az: [
        RC_CODE_2026.az,
        "Polad Scratch kateqoriyasında yarışaraq \"Third Prize\" nominasiyasını qazandı və ölkə reytinqində 35-ci yeri tutdu.",
      ],
    },
    skills: ["Scratch"],
    images: [rcCodePoladImg],
  },
];

export const socials = [
  {
    name: "Instagram",
    icon: "ri-instagram-fill",
    value: "https://www.instagram.com/faakhrii03",
  },
  {
    name: "Facebook",
    icon: "ri-facebook-circle-fill",
    value: "https://www.facebook.com/profile.php?id=100088924454057",
  },
  {
    name: "Linkedin",
    icon: "ri-linkedin-box-fill",
    value: "https://www.linkedin.com/in/fakhrigajar/",
  },
  {
    name: "Github",
    icon: "ri-github-fill",
    value: "https://github.com/fakhrigajar",
  },
];

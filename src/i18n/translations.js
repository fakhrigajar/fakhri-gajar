// Interface text in every language. Both languages must have the same keys;
// a key missing in one language falls back to English.
// Text that belongs to the data (projects, achievements...) lives in src/data/constants.js.
export const translations = {
  en: {
    meta: {
      title: "Fakhri Gajar (Fəxri Qacar) — Frontend Developer",
      description:
        "Fakhri Gajar (Fəxri Qacar, also written Fexri Qacar or Faxri Qacar) — Frontend Developer from Baku, Azerbaijan, crafting clean, responsive, and user-friendly web interfaces.",
    },
    language: {
      label: "Language",
    },
    header: {
      primaryNav: "Primary",
      mobileNav: "Mobile",
      toggleMenu: "Toggle menu",
    },
    theme: {
      toLight: "Switch to light mode",
      toDark: "Switch to dark mode",
    },
    hero: {
      greeting: "Hi, I am",
      rolePrefix: "I am a",
      resume: "Check Resume",
      contact: "Contact me",
      stats: {
        projects: "Projects built",
        certificates: "Certificates",
        technologies: "Technologies",
      },
      scroll: "Scroll",
      scrollLabel: "Scroll to skills",
    },
    skills: {
      title: "My",
      highlight: "Skills",
      description:
        "Here are some of my skills on which I have been working on for the past 2 years.",
    },
    projects: {
      title: "Featured",
      highlight: "Projects",
      description:
        "I have worked on a wide range of projects. Here are some of my projects.",
      viewLive: "View Live",
      viewLiveLabel: "View {name} live",
      sourceLabel: "{name} source code",
      openLabel: "Open {name}",
    },
    education: {
      title: "My",
      highlight: "Education",
      description:
        "My education has been a journey of self-discovery and growth. My educational details are as follows.",
      studying: "Currently studying",
    },
    experience: {
      title: "My",
      highlight: "Journey",
      description:
        "Here's a timeline of my professional experience and the milestones along my journey so far.",
      current: "Current",
      present: "Present",
    },
    certificates: {
      title: "Licenses &",
      highlight: "Certificates",
      description:
        "Courses and skill certifications I have earned along the way.",
      showAll: "Show all {count} certificates",
      showLess: "Show less",
      view: "View Certificate",
      viewLabel: "View {title} certificate",
    },
    achievements: {
      title: "Student",
      highlight: "Achievements",
      description:
        "Proud moments from the students I teach and mentor: the hackathons, olympiads and programming competitions where they placed.",
      medals: {
        gold: "Gold",
        silver: "Silver",
        bronze: "Bronze",
      },
      count: {
        student: "Student",
        students: "Students",
      },
      showAll: "Show all {count} achievements",
      showLess: "Show less",
      viewDetails: "View details",
      and: "&",
      back: "All achievements",
      student: "Student",
      students: "Students",
      details: {
        ranking: "Ranking",
        date: "Date",
        event: "Event",
        organizer: "Organizer",
        team: "Team",
      },
      story: "The story",
      skills: "Skills used",
      share: "Share this achievement",
      linkCopied: "Link copied",
      copyFailed: "Couldn't copy the link",
      moreTitle: "More",
      moreHighlight: "achievements",
      gallery: {
        open: "Open photo {index} of {total} full size",
        fullSize: "View full size",
        show: "Show photo {index}",
        alt: "{title}, photo {index}",
      },
      notFound: {
        title: "Achievement not found",
        text: "This link may be out of date. Every achievement is listed on the home page.",
        cta: "See all achievements",
      },
    },
    categories: {
      hackathon: "Hackathon",
      olympiad: "Olympiad",
      competition: "Competition",
      robotics: "Robotics",
      project: "Project",
      certificate: "Certificate",
    },
    contact: {
      title: "Have a project",
      highlight: "in mind?",
      heading: "Let's get in touch",
      info: {
        location: "Location",
        email: "Email",
        phone: "Phone",
        other: "Info",
      },
      connect: "Connect with me",
      fields: {
        name: "Your Name",
        email: "Email",
        subject: "Subject",
        message: "Message",
      },
      send: "Send message",
      sending: "Sending...",
      fillAll: "Please fill all the inputs",
      sent: "Message sent successfully",
      error: "There is an error!",
    },
    workWithMe: {
      button: "Work with me",
      intro: "Choose how you’d like to get in touch.",
    },
    footer: {
      rights: "© {year} {name}. All rights reserved.",
    },
  },

  az: {
    meta: {
      title: "Fəxri Qacar (Fakhri Gajar) — Frontend Developer",
      description:
        "Fəxri Qacar (Fakhri Gajar) — Bakıdan Frontend Developer. Təmiz, responsiv və istifadəçi dostu veb interfeyslər yaradıram.",
    },
    language: {
      label: "Dil",
    },
    header: {
      primaryNav: "Əsas menyu",
      mobileNav: "Mobil menyu",
      toggleMenu: "Menyunu aç və ya bağla",
    },
    theme: {
      toLight: "İşıqlı rejimə keç",
      toDark: "Qaranlıq rejimə keç",
    },
    hero: {
      greeting: "Salam, mən",
      rolePrefix: "Mən",
      resume: "CV-yə bax",
      contact: "Əlaqə saxla",
      stats: {
        projects: "Layihə",
        certificates: "Sertifikat",
        technologies: "Texnologiya",
      },
      scroll: "Aşağı",
      scrollLabel: "Bacarıqlara keç",
    },
    skills: {
      title: "Mənim",
      highlight: "bacarıqlarım",
      description: "Son 2 ildə üzərində işlədiyim bacarıqlardan bəziləri.",
    },
    projects: {
      title: "Seçilmiş",
      highlight: "layihələr",
      description:
        "Müxtəlif növ layihələr üzərində işləmişəm. Onlardan bəziləri aşağıdadır.",
      viewLive: "Canlı bax",
      viewLiveLabel: "{name} layihəsinə canlı bax",
      sourceLabel: "{name} mənbə kodu",
      openLabel: "{name} layihəsini aç",
    },
    education: {
      title: "Mənim",
      highlight: "təhsilim",
      description:
        "Təhsil mənim üçün özümü kəşf etmə və inkişaf yolu olub. Təhsil məlumatlarım aşağıdadır.",
      studying: "Hazırda oxuyuram",
    },
    experience: {
      title: "Peşəkar",
      highlight: "yolum",
      description:
        "Peşəkar təcrübəm və bu günə qədər keçdiyim yolun əsas mərhələləri.",
      current: "Hazırda",
      present: "Hazırda",
    },
    certificates: {
      title: "Lisenziya və",
      highlight: "sertifikatlar",
      description: "Bu yolda qazandığım kurs və bacarıq sertifikatları.",
      showAll: "Bütün sertifikatları göstər ({count})",
      showLess: "Daha az göstər",
      view: "Sertifikata bax",
      viewLabel: "{title} sertifikatına bax",
    },
    achievements: {
      title: "Şagirdlərimin",
      highlight: "nailiyyətləri",
      description:
        "Dərs dediyim və mentorluq etdiyim şagirdlərin qürurverici anları: yer tutduqları hakatonlar, olimpiadalar və proqramlaşdırma yarışmaları.",
      medals: {
        gold: "qızıl",
        silver: "gümüş",
        bronze: "bürünc",
      },
      count: {
        student: "şagird",
        students: "şagird",
      },
      showAll: "Bütün nailiyyətləri göstər ({count})",
      showLess: "Daha az göstər",
      viewDetails: "Ətraflı bax",
      and: "və",
      back: "Bütün nailiyyətlər",
      student: "Şagird",
      students: "Şagirdlər",
      details: {
        ranking: "Reytinq",
        date: "Tarix",
        event: "Tədbir",
        organizer: "Təşkilatçı",
        team: "Komanda",
      },
      story: "Ətraflı",
      skills: "İstifadə olunan bacarıqlar",
      share: "Bu nailiyyəti paylaş",
      linkCopied: "Link kopyalandı",
      copyFailed: "Linki kopyalamaq alınmadı",
      moreTitle: "Digər",
      moreHighlight: "nailiyyətlər",
      gallery: {
        open: "Fotonu tam ölçüdə aç ({index}/{total})",
        fullSize: "Tam ölçüdə bax",
        show: "{index} nömrəli fotonu göstər",
        alt: "{title}, foto {index}",
      },
      notFound: {
        title: "Nailiyyət tapılmadı",
        text: "Bu link köhnəlmiş ola bilər. Bütün nailiyyətlər ana səhifədədir.",
        cta: "Bütün nailiyyətlərə bax",
      },
    },
    categories: {
      hackathon: "Hakaton",
      olympiad: "Olimpiada",
      competition: "Yarışma",
      robotics: "Robototexnika",
      project: "Layihə",
      certificate: "Sertifikat",
    },
    contact: {
      title: "Layihə",
      highlight: "fikriniz var?",
      heading: "Gəlin əlaqə saxlayaq",
      info: {
        location: "Ünvan",
        email: "E-poçt",
        phone: "Telefon",
        other: "Məlumat",
      },
      connect: "Sosial şəbəkələrdə",
      fields: {
        name: "Adınız",
        email: "E-poçt",
        subject: "Mövzu",
        message: "Mesaj",
      },
      send: "Mesaj göndər",
      sending: "Göndərilir...",
      fillAll: "Zəhmət olmasa, bütün xanaları doldurun",
      sent: "Mesaj uğurla göndərildi",
      error: "Xəta baş verdi!",
    },
    workWithMe: {
      button: "Birlikdə işləyək",
      intro: "Sizə uyğun əlaqə üsulunu seçin.",
    },
    footer: {
      rights: "© {year} {name}. Bütün hüquqlar qorunur.",
    },
  },
};

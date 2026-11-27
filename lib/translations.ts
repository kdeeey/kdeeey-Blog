// All user-facing copy lives here. Components never hardcode text.
export type Lang = "en" | "fr";

// ── Translation shape ────────────────────────────────────────────────
// Every leaf is `string` or `string[]` so both EN and FR satisfy the
// same structural type — no literal-type mismatch.

interface PortfolioRow { pre: string; cat: string; sub: string }

interface ProjectItem { title: string; desc: string; tags: string[] }

interface CtfEntry {
  title: string; xp: string; desc: string; tags: string[];
  performance?: { rank: string; solved: string; score: string; team: string; };
  categories?: string[];
  extendedDesc?: string;
  highlights?: string[];
}

interface HackathonEntry {
  badge: string; title: string; date: string; desc: string;
  quote?: string; team?: string; organizer?: string; tags: string[];
}

interface CertEntry { title: string; issuer: string; tags: string[] }

export interface Translation {
  home: {
    title: string; subtitle: string; hud: string;
    aboutLabel: string; portfolioLabel: string; contactLabel: string;
    catPrompt: string; catSecret: string; catBubbles: string[];
  };
  loading: { label: string; skip: string };
  nav: {
    navigate: string; home: string; about: string; portfolio: string;
    ctf: string; contact: string; replay: string;
    dark: string; light: string; sfxOn: string; sfxOff: string;
  };
  about: {
    badgeProfile: string; badgeLvl: string; badgeClass: string;
    badgeGuild: string; bubble: string; name: string;
    lvl: string; age: string; clazz: string; guild: string;
    currentQuest: string; questText: string;
    guildAffiliation: string; uemfName: string; uemfProg: string;
    downloadCV: string;
    skillsTitle: string;
    skills: Array<{ title: string; items: string[] }>;
  };
  portfolio: {
    questLog: string; selectCategory: string;
    rows: {
      projects: PortfolioRow; internships: PortfolioRow; ctf: PortfolioRow;
      hackathons: PortfolioRow; certificates: PortfolioRow; htb: PortfolioRow;
    };
  };
  projects: {
    title: string; teamProject: string;
    categories: { academic: string; hackathon: string; internship: string };
    items: {
      nood: ProjectItem; malware: ProjectItem; dgi: ProjectItem;
    };
  };
  internships: {
    title: string; sub: string; projectsHdr: string; handsOnLab: string;
    m1337: {
      title: string; role: string; desc: string; tags: string[];
      adLab: { title: string; writeup: string };
      rag: { title: string; desc: string };
    };
    dgi: {
      title: string; role: string; desc: string; tags: string[];
      procurement: { title: string; desc: string };
    };
  };
  ctf: {
    title: string; online: string; local: string;
    inpt: CtfEntry; ensi: CtfEntry; cyberApocalypse: CtfEntry; htb: CtfEntry; csaw: CtfEntry;
  };
  hackathons: {
    title: string; sub: string;
    actinspace: HackathonEntry; hackdays: HackathonEntry; forum: HackathonEntry;
  };
  certificates: {
    title: string;
    categories: { professional: string; ctf: string };
    aws: CertEntry; securinets: CertEntry; cyberApocalypse: CertEntry; cpts: CertEntry;
    locked: string; comingSoon: string;
  };
  htb: {
    title: string; sub: string; machine: string;
    difficulty: string; viewWriteup: string; locked: string;
    challenge: string; solved: string;
    tabs: { htb: string; cpts: string; ctf: string; other: string };
    otherDesc: string;
  };
  contact: {
    title: string; handle: string; sendRaven: string;
    bubbles: {
      default: string[];
      linkedin: string; github: string; tryhackme: string;
      mail: string; x: string; discord: string;
      ctftime: string; medium: string; spotify: string;
      hackthebox: string; seeYou: string;
    };
  };
  common: {
    back: string; backPortfolio: string; viewRepo: string; viewProject: string;
    writeupSoon: string; githubSoon: string;
    completed: string; upcoming: string; inProgress: string;
    inPrep: string; participated: string;
    noImage: string;
  };
}

// ── Translations data ────────────────────────────────────────────────

export const translations: Record<Lang, Translation> = {
  en: {
    home: {
      title: "KARIMA ED DAHHAK",
      subtitle: "START BY WALKING OVER DESIRED GAME MODE OR CLICK",
      hud: "WASD / ARROWS · MOVE\nK · ATTACK",
      aboutLabel: "About Me",
      portfolioLabel: "Portfolio",
      contactLabel: "Contact Me",
      catPrompt: "PSST... CLICK ME! I'LL TELL YOU KARIMA'S SECRETS!",
      catSecret: "STILL THERE? OK, A REAL SECRET: KARIMA TALKS TO ME ABOUT HER EXPLOITS BEFORE ANYONE ELSE.",
      catBubbles: [
        "HI! I'M LUCKY. I LOVE COOKING AND TAKING CARE OF KARIMA!",
        "MEOW! KARIMA LOVES PAINTING, VOLUNTEERING, AND COOKING!",
        "PURR... MY HUMAN IS A CYBERSECURITY STUDENT. SHE FEEDS ME WELL!",
        "LUCKY HERE! DID YOU KNOW KARIMA SOLVES CTF CHALLENGES FOR FUN?",
        "HI! I'M THE REAL BOSS HERE. KARIMA JUST WORKS FOR ME.",
        "PSST... ONLINE SHE GOES BY KDEEEY!",
      ],
    },
    loading: {
      label: "LOADING",
      skip: "CLICK TO SKIP",
    },
    nav: {
      navigate: "navigate",
      home: "HOME",
      about: "ABOUT ME",
      portfolio: "PORTFOLIO",
      ctf: "CTF LOG",
      contact: "CONTACT ME",
      replay: "REPLAY INTRO",
      dark: "DARK MODE",
      light: "LIGHT MODE",
      sfxOn: "SFX: ON",
      sfxOff: "SFX: OFF",
    },
    about: {
      badgeProfile: "PLAYER PROFILE",
      badgeLvl: "LVL 2",
      badgeClass: "CLASS: CYBERSEC",
      badgeGuild: "GUILD: UEMF",
      bubble: "WHO AM I?",
      name: "KARIMA ED DAHHAK",
      lvl: "LVL",
      age: "AGE",
      clazz: "CLASS",
      guild: "GUILD",
      currentQuest: "CURRENT QUEST:",
      questText: "BREAKING THINGS TO LEARN HOW TO DEFEND THEM.",
      guildAffiliation: "GUILD AFFILIATION",
      uemfName: "EURO-MEDITERRANEAN UNIVERSITY OF FES",
      uemfProg: "CYBERSECURITY ENGINEERING",
      downloadCV: "DOWNLOAD CV",
      skillsTitle: "SKILLS & TOOLS",
      skills: [
        { title: "OFFENSIVE SECURITY", items: ["Offensive security fundamentals", "Network scanning", "Attack simulation"] },
        { title: "DEFENSIVE SECURITY", items: ["Threat detection", "Real-time monitoring", "Anomaly detection with Isolation Forest", "Anomaly detection with LSTM Autoencoder"] },
        { title: "CLOUD & INFRASTRUCTURE", items: ["Docker", "Linux CLI", "Git", "Virtual Machines"] },
        { title: "AI & MACHINE LEARNING", items: ["Hugging Face", "LLMs", "RAG", "Prompt engineering", "Basic fine-tuning", "Machine learning models"] },
        { title: "PROGRAMMING & DEVELOPMENT", items: ["Python", "C/C++", "SQL"] },
        { title: "AREAS OF INTEREST", items: ["Active Directory attacks & defense", "Web application security"] },
      ],
    },
    portfolio: {
      questLog: "QUEST LOG",
      selectCategory: "SELECT A CATEGORY",
      rows: {
        projects: { pre: "CRAFTED ITEMS", cat: "PROJECTS", sub: "3 ITEMS FORGED" },
        internships: { pre: "SIDE QUESTS", cat: "INTERNSHIPS", sub: "2 QUESTS · SUMMER 2026" },
        ctf: { pre: "COMPETITIVE MODE", cat: "CTF", sub: "5 QUESTS COMPLETED" },
        hackathons: { pre: "BOSS BATTLES", cat: "HACKATHONS", sub: "3 BATTLES FOUGHT" },
        certificates: { pre: "ACHIEVEMENTS UNLOCKED", cat: "CERTIFICATES", sub: "3 UNLOCKED · 1 IN PREPARATION" },
        htb: { pre: "TRAINING GROUNDS", cat: "LABS", sub: "WRITEUPS COMING SOON" },
      },
    },
    projects: {
      title: "CRAFTED ITEMS · PROJECTS",
      teamProject: "TEAM PROJECT",
      categories: { academic: "ACADEMIC PROJECTS", hackathon: "HACKATHON PROJECTS", internship: "INTERNSHIP PROJECTS" },
      items: {
        nood: {
          title: "NOOD · AI COMMUNICATION COACH",
          desc: "AI-powered coaching platform that analyzes speech and body language to help users improve communication skills.",
          tags: ["JavaScript", "AI", "Electron", "React", "TypeScript"],
        },
        malware: {
          title: "MALWARE FEATURES EXTRACTION",
          desc: "C++ tool that extracts Windows PE file features for machine-learning-based malware detection.",
          tags: ["C++", "Windows PE", "Malware Analysis"],
        },
        dgi: {
          title: "PUBLIC PROCUREMENT ANALYSIS & ANOMALY DETECTION",
          desc: "Detecting unusual patterns in Moroccan public procurement data with a PySpark pipeline, Isolation Forest and SHAP.",
          tags: ["Python", "PySpark", "Machine Learning"],
        },
      },
    },
    internships: {
      title: "SIDE QUESTS · INTERNSHIPS",
      sub: "REAL WORLD XP · SUMMER 2026",
      projectsHdr: "PROJECTS",
      handsOnLab: "HANDS-ON LAB",
      m1337: {
        title: "1337 KHOURIBGA",
        role: "Offensive Security Intern · Summer 2026",
        desc: "Built and attacked realistic lab environments to practice offensive security hands-on.",
        tags: ["Windows Server", "Kali Linux", "Wireshark", "Python", "LLMs", "AI Security"],
        adLab: { title: "AD & KERBEROS ATTACK LAB", writeup: "DOWNLOAD WRITEUP" },
        rag: {
          title: "DAMN VULNERABLE RAG",
          desc: "A deliberately vulnerable RAG assistant for learning prompt injection attacks, defenses, and secure AI architecture. Built locally with Ollama + ChromaDB + Streamlit.",
        },
      },
      dgi: {
        title: "DGI RABAT",
        role: "AI & Cybersecurity Engineering Intern · August 2026",
        desc: "General Directorate of Taxes (DGI) — Automated extraction and analysis of public procurement data for fiscal risk detection.",
        tags: ["Data Engineering", "PySpark", "OCR", "Machine Learning", "Explainable AI", "FastAPI", "Streamlit", "Python"],
        procurement: {
          title: "PUBLIC PROCUREMENT ANALYSIS & ANOMALY DETECTION",
          desc: "Detecting unusual patterns in Moroccan public procurement data. Pipeline: scraping, PDF/OCR, PySpark, PostgreSQL, and anomaly detection with Isolation Forest + SHAP, served via FastAPI and Streamlit.",
        },
      },
    },
    ctf: {
      title: "COMPETITIVE MODE · CTF",
      online: "ONLINE CTFs",
      local: "LOCAL CTFs",
      csaw: {
        title: "CSAW'26 INTERNATIONAL FINALS",
        xp: "+1,000 XP",
        desc: "Qualified for the CSAW'26 International Finals as part of 0xUEMF, representing our university on an international cybersecurity stage. Competing in Abu Dhabi 🇦🇪, we achieved 4th place in MENA and 9th worldwide, with the finals hosted at New York University Abu Dhabi (NYUAD).",
        tags: ["INTERNATIONAL FINALS", "TEAM PLAY", "ABU DHABI", "NYUAD"],
        performance: {
          rank: "MENA RANK: #4",
          solved: "WORLD RANK: #9",
          score: "HOST: NYUAD",
          team: "TEAM: 0xUEMF",
        },
        extendedDesc: "A milestone that reflects teamwork, dedication, and the drive to push beyond limits.",
      },
      inpt: {
        title: "INPT CTF", xp: "+250 XP",
        desc: "Challenges across web security, cryptography, reverse engineering, forensics, and OSINT.",
        tags: ["WEB", "CRYPTO", "REV", "FORENSICS", "OSINT"],
      },
      ensi: {
        title: "ENSI CTF", xp: "+250 XP",
        desc: "Beginner and intermediate cybersecurity challenges, solved in a competitive team environment.",
        tags: ["TEAM PLAY", "MIXED CHALLENGES"],
      },
      cyberApocalypse: {
        title: "CYBER APOCALYPSE 2026",
        xp: "+69,425 XP",
        desc: "Epic lore-driven CTF by Hack The Box. War of infrastructure, logic, and counterfeit governance. 36/136 flags captured with team 0xUEMF.",
        tags: ["WEB", "CRYPTO", "REV", "FORENSICS", "OSINT", "AI"],
        performance: {
          rank: "GLOBAL RANK: #66",
          solved: "FLAGS SOLVED: 136/136",
          score: "EVENT SCORE: 69,425",
          team: "TEAM: 0xUEMF"
        },
        categories: [
          "Web", "AI / ML", "Cloud", "Cryptography", "Forensics", 
          "Reverse Engineering", "Pwn", "ICS", "Mobile", "Blockchain", 
          "Secure Coding", "Quantum", "Hardware", "OSINT"
        ],
        extendedDesc: "Competed across a wide range of offensive security domains, solving challenges involving modern web exploitation, binary analysis, cryptography, AI/ML security, industrial control systems, cloud security, hardware, and digital forensics while collaborating with Team 0xUEMF.",
        highlights: [
          "Ranked #66 worldwide",
          "Solved 36 challenges",
          "Competed in 14 cybersecurity categories",
          "Team: 0xUEMF"
        ]
      },
      htb: {
        title: "HACK THE BOX", xp: "+500 XP",
        desc: "Offensive security challenges involving exploitation, privilege escalation, and enumeration.",
        tags: ["EXPLOITATION", "PRIVESC", "ENUMERATION"],
      },
    },
    hackathons: {
      title: "BOSS BATTLES · HACKATHONS",
      sub: "INTENSIVE MODE · 48H SPRINTS",
      actinspace: {
        badge: "FIRST HACKATHON", title: "ACT IN SPACE", date: "2026",
        desc: "ASTRAEA — autonomous cybersecurity for satellites. On-board threat detection without ground control dependency.",
        quote: "WINNING WASN'T THE LESSON. LEARNING HOW TO THINK UNDER PRESSURE WAS.",
        team: "Team: Aya Driouche, Salma El Messaoudi",
        tags: ["SATELLITE", "CYBERSECURITY", "AI"],
      },
      hackdays: {
        badge: "REGIONAL BOOTCAMP", title: "HACK'DAYS UEMF", date: "APRIL 16-17, 2026",
        desc: "48h innovation sprint at Euromed Innovation Center. Built NOOD — AI-powered public speaking coach.",
        organizer: "Organizer: EIC × TAMWILCOM × BlueSpace (Bank Of Africa)",
        tags: ["AI", "ENTREPRENEURSHIP", "PUBLIC SPEAKING"],
      },
      forum: {
        badge: "SHOWCASE", title: "1ST REGIONAL EMPLOYMENT FORUM", date: "2026 · FÈS CONGRESS PALACE",
        desc: "Presented NOOD AI, our AI-powered public speaking coach, alongside startups and innovators from across the Fès–Meknès region. Showcased our solution and exchanged ideas with professionals and entrepreneurs.",
        tags: ["AI", "ENTREPRENEURSHIP", "PUBLIC SPEAKING"],
      },
    },
    certificates: {
      title: "ACHIEVEMENTS UNLOCKED · CERTIFICATES",
      categories: { professional: "PROFESSIONAL CERTIFICATIONS", ctf: "CTF CERTIFICATES" },
      aws: { title: "AWS CLOUD PRACTITIONER ESSENTIALS", issuer: "Amazon Web Services (AWS)", tags: ["Cloud Computing", "April 2026"] },
      securinets: { title: "SECURINETS CTF 2026 · QUALIFIED FOR THE FINALS", issuer: "Securinets · INSAT, Tunis", tags: ["#7 MENA", "October 2026"] },
      cyberApocalypse: { title: "CYBER APOCALYPSE CTF 2026 · THE SALT CROWN", issuer: "Hack The Box", tags: ["66th / 6,744 Teams", "July 2026"] },
      cpts: { title: "CPTS · CERTIFIED PENETRATION TESTING SPECIALIST", issuer: "Hack The Box", tags: ["Penetration Testing", "Offensive Security"] },
      locked: "???",
      comingSoon: "COMING SOON",
    },
    htb: {
      title: "TRAINING GROUNDS · LABS", sub: "PRACTICE MAKES PERFECT",
      machine: "MACHINE", difficulty: "DIFFICULTY", viewWriteup: "VIEW WRITEUP", locked: "???",
      challenge: "CHALLENGE", solved: "SOLVED",
      tabs: { htb: "HTB LABS", cpts: "CPTS LABS", ctf: "CTF WRITEUPS", other: "OTHER LABS" },
      otherDesc: "TryHackMe, VulnHub and more — coming soon.",
    },
    contact: {
      title: "JOIN MY PARTY",
      handle: "@kdeeey",
      sendRaven: "SEND A RAVEN",
      bubbles: {
        default: [
          "WANT TO TEAM UP?", "CLICK A LINK TO CONNECT!", "I DON'T BITE... MUCH.",
          "FIND ME ON CTFTIME!", "SEND ME A MESSAGE SCROLL!", "JOIN MY PARTY?",
        ],
        linkedin: "LET'S NETWORK!", github: "CHECK MY CODE!", tryhackme: "HACK TOGETHER?",
        mail: "SEND ME A MESSAGE!", x: "FOLLOW ME!", discord: "ADD ME AS KDEEEY!",
        ctftime: "CAPTURE THE FLAG!", medium: "READ MY WRITEUPS!", spotify: "LISTEN WITH ME!",
        hackthebox: "LET'S PLAY LABS AND LEARN CYBERSECURITY TOGETHER!", seeYou: "SEE YOU THERE!",
      },
    },
    common: {
      back: "BACK", backPortfolio: "BACK TO PORTFOLIO", viewRepo: "VIEW REPO", viewProject: "VIEW PROJECT",
      writeupSoon: "WRITEUP · SOON", githubSoon: "GITHUB · SOON",
      completed: "COMPLETED", upcoming: "UPCOMING", inProgress: "IN PROGRESS",
      inPrep: "IN PREPARATION", participated: "PARTICIPATED",
      noImage: "NO IMAGE",
    },
  },
  fr: {
    home: {
      title: "KARIMA ED DAHHAK",
      subtitle: "COMMENCE PAR MARCHER SUR LE MODE DE JEU VOULU OU CLIQUE",
      hud: "WASD / FLÈCHES · BOUGER\nK · ATTAQUE",
      aboutLabel: "À Propos",
      portfolioLabel: "Portfolio",
      contactLabel: "Contact",
      catPrompt: "PSST... CLIQUE SUR MOI! JE TE DIRAI LES SECRETS DE KARIMA!",
      catSecret: "TOUJOURS LÀ? OK, UN VRAI SECRET: KARIMA ME PARLE DE SES EXPLOITS AVANT TOUT LE MONDE.",
      catBubbles: [
        "SALUT! MOI C'EST LUCKY. J'ADORE CUISINER ET PRENDRE SOIN DE KARIMA!",
        "MIAOU! KARIMA AIME LA PEINTURE, LE BÉNÉVOLAT ET LA CUISINE!",
        "RONRON... MON HUMAINE ÉTUDIE LA CYBERSÉCURITÉ. ELLE ME NOURRIT BIEN!",
        "C'EST LUCKY! TU SAVAIS QUE KARIMA RÉSOUT DES CHALLENGES CTF POUR LE PLAISIR?",
        "SALUT! LE VRAI BOSS ICI C'EST MOI. KARIMA TRAVAILLE POUR MOI.",
        "PSST... EN LIGNE, ELLE S'APPELLE KDEEEY!",
      ],
    },
    loading: {
      label: "CHARGEMENT",
      skip: "CLIQUE POUR PASSER",
    },
    nav: {
      navigate: "naviguer",
      home: "ACCUEIL",
      about: "À PROPOS",
      portfolio: "PORTFOLIO",
      ctf: "JOURNAL CTF",
      contact: "CONTACT",
      replay: "REJOUER L'INTRO",
      dark: "MODE SOMBRE",
      light: "MODE CLAIR",
      sfxOn: "SFX: ON",
      sfxOff: "SFX: OFF",
    },
    about: {
      badgeProfile: "PROFIL JOUEUR",
      badgeLvl: "NIV 2",
      badgeClass: "CLASSE: CYBERSEC",
      badgeGuild: "GUILDE: UEMF",
      bubble: "QUI SUIS-JE?",
      name: "KARIMA ED DAHHAK",
      lvl: "NIV",
      age: "ÂGE",
      clazz: "CLASSE",
      guild: "GUILDE",
      currentQuest: "QUÊTE ACTUELLE:",
      questText: "CASSER DES CHOSES POUR APPRENDRE À LES DÉFENDRE.",
      guildAffiliation: "AFFILIATION GUILDE",
      uemfName: "UNIVERSITÉ EURO-MÉDITERRANÉENNE DE FÈS",
      uemfProg: "INGÉNIERIE CYBERSÉCURITÉ",
      downloadCV: "TÉLÉCHARGER CV",
      skillsTitle: "COMPÉTENCES & OUTILS",
      skills: [
        { title: "SÉCURITÉ OFFENSIVE", items: ["Fondamentaux de sécurité offensive", "Scan réseau", "Simulation d'attaques"] },
        { title: "SÉCURITÉ DÉFENSIVE", items: ["Détection de menaces", "Surveillance en temps réel", "Détection d'anomalies avec Isolation Forest", "Détection d'anomalies avec LSTM Autoencoder"] },
        { title: "CLOUD & INFRASTRUCTURE", items: ["Docker", "CLI Linux", "Git", "Machines virtuelles"] },
        { title: "IA & MACHINE LEARNING", items: ["Hugging Face", "LLMs", "RAG", "Prompt engineering", "Fine-tuning de base", "Modèles de machine learning"] },
        { title: "PROGRAMMATION & DEV", items: ["Python", "C/C++", "SQL"] },
        { title: "CENTRES D'INTÉRÊT", items: ["Attaque & défense Active Directory", "Sécurité des applications web"] },
      ],
    },
    portfolio: {
      questLog: "JOURNAL DE QUÊTES",
      selectCategory: "SÉLECTIONNER UNE CATÉGORIE",
      rows: {
        projects: { pre: "OBJETS FABRIQUÉS", cat: "PROJETS", sub: "3 OBJETS FORGÉS" },
        internships: { pre: "QUÊTES ANNEXES", cat: "STAGES", sub: "2 QUÊTES · ÉTÉ 2026" },
        ctf: { pre: "MODE COMPÉTITIF", cat: "CTF", sub: "5 QUÊTES TERMINÉES" },
        hackathons: { pre: "COMBATS DE BOSS", cat: "HACKATHONS", sub: "3 COMBATS MENÉS" },
        certificates: { pre: "SUCCÈS DÉBLOQUÉS", cat: "CERTIFICATS", sub: "3 DÉBLOQUÉS · 1 EN PRÉPARATION" },
        htb: { pre: "TERRAINS D'ENTRAÎNEMENT", cat: "LABS", sub: "WRITEUPS BIENTÔT" },
      },
    },
    projects: {
      title: "OBJETS FABRIQUÉS · PROJETS",
      teamProject: "PROJET D'ÉQUIPE",
      categories: { academic: "PROJETS ACADÉMIQUES", hackathon: "PROJETS HACKATHON", internship: "PROJETS DE STAGE" },
      items: {
        nood: {
          title: "NOOD · COACH IA EN COMMUNICATION",
          desc: "Plateforme de coaching IA qui analyse la parole et le langage corporel pour améliorer les compétences en communication.",
          tags: ["JavaScript", "IA", "Electron", "React", "TypeScript"],
        },
        malware: {
          title: "EXTRACTION DE CARACTÉRISTIQUES MALWARE",
          desc: "Outil C++ d'extraction de caractéristiques de fichiers Windows PE pour la détection de malwares par machine learning.",
          tags: ["C++", "Windows PE", "Analyse de Malware"],
        },
        dgi: {
          title: "ANALYSE DES MARCHÉS PUBLICS & DÉTECTION D'ANOMALIES",
          desc: "Détection de schémas inhabituels dans les marchés publics marocains via un pipeline PySpark, Isolation Forest et SHAP.",
          tags: ["Python", "PySpark", "Machine Learning"],
        },
      },
    },
    internships: {
      title: "QUÊTES ANNEXES · STAGES",
      sub: "XP DU MONDE RÉEL · ÉTÉ 2026",
      projectsHdr: "PROJETS",
      handsOnLab: "LAB PRATIQUE",
      m1337: {
        title: "1337 KHOURIBGA",
        role: "Stagiaire en Sécurité Offensive · Été 2026",
        desc: "Construction et attaque d'environnements de lab réalistes pour pratiquer la sécurité offensive.",
        tags: ["Windows Server", "Kali Linux", "Wireshark", "Python", "LLMs", "Sécurité IA"],
        adLab: { title: "LAB ATTAQUE AD & KERBEROS", writeup: "TÉLÉCHARGER WRITEUP" },
        rag: {
          title: "DAMN VULNERABLE RAG",
          desc: "Assistant RAG délibérément vulnérable pour apprendre les attaques par injection de prompt, les défenses et l'architecture IA sécurisée. Construit localement avec Ollama + ChromaDB + Streamlit.",
        },
      },
      dgi: {
        title: "DGI RABAT",
        role: "Stagiaire en Ingénierie IA & Cybersécurité · Août 2026",
        desc: "Direction Générale des Impôts (DGI) — Extraction et analyse automatisées des données des marchés publics pour la détection du risque fiscal.",
        tags: ["Ingénierie des Données", "PySpark", "OCR", "Machine Learning", "IA Explicable", "FastAPI", "Streamlit", "Python"],
        procurement: {
          title: "ANALYSE DES MARCHÉS PUBLICS & DÉTECTION D'ANOMALIES",
          desc: "Détection de schémas inhabituels dans les données des marchés publics marocains. Pipeline : scraping, PDF/OCR, PySpark, PostgreSQL et détection d'anomalies par Isolation Forest + SHAP, exposé via FastAPI et Streamlit.",
        },
      },
    },
    ctf: {
      title: "MODE COMPÉTITIF · CTF",
      online: "CTF EN LIGNE",
      local: "CTF LOCAUX",
      csaw: {
        title: "FINALE INTERNATIONALE CSAW'26",
        xp: "+1 000 XP",
        desc: "Qualifiée pour la finale internationale CSAW'26 avec l'équipe 0xUEMF, représentant notre université sur la scène internationale de la cybersécurité. En compétition à Abu Dhabi 🇦🇪, nous avons obtenu la 4e place MENA et la 9e place mondiale, la finale étant accueillie par New York University Abu Dhabi (NYUAD).",
        tags: ["FINALE INTERNATIONALE", "JEU D'ÉQUIPE", "ABU DHABI", "NYUAD"],
        performance: {
          rank: "RANG MENA: #4",
          solved: "RANG MONDIAL: #9",
          score: "HÔTE: NYUAD",
          team: "ÉQUIPE: 0xUEMF",
        },
        extendedDesc: "Une étape qui reflète l'esprit d'équipe, la détermination et l'envie de repousser ses limites.",
      },
      inpt: {
        title: "INPT CTF", xp: "+250 XP",
        desc: "Défis en sécurité web, cryptographie, rétro-ingénierie, forensique et OSINT.",
        tags: ["WEB", "CRYPTO", "REV", "FORENSIQUE", "OSINT"],
      },
      ensi: {
        title: "ENSI CTF", xp: "+250 XP",
        desc: "Défis cybersécurité débutant et intermédiaire, résolus en équipe compétitive.",
        tags: ["JEU D'ÉQUIPE", "DÉFIS MIXTES"],
      },
      cyberApocalypse: {
        title: "CYBER APOCALYPSE 2026",
        xp: "+69 425 XP",
        desc: "CTF épique à lore par Hack The Box. Guerre d'infrastructure, de logique et de gouvernance contrefaite. 36/136 flags capturés avec l'équipe 0xUEMF.",
        tags: ["WEB", "CRYPTO", "REV", "FORENSIQUE", "OSINT", "IA"],
        performance: {
          rank: "RANG MONDIAL: #66",
          solved: "FLAGS RÉSOLUS: 136/136",
          score: "SCORE TOTAL: 69 425",
          team: "ÉQUIPE: 0xUEMF"
        },
        categories: [
          "Web", "IA / ML", "Cloud", "Cryptographie", "Forensique", 
          "Rétro-ingénierie", "Pwn", "ICS", "Mobile", "Blockchain", 
          "Code Sécurisé", "Quantique", "Hardware", "OSINT"
        ],
        extendedDesc: "Compétition dans un large éventail de domaines de sécurité offensive, résolution de défis impliquant l'exploitation web moderne, l'analyse binaire, la cryptographie, la sécurité IA/ML, les systèmes de contrôle industriel, la sécurité cloud, le hardware et la forensique numérique, en collaboration avec l'équipe 0xUEMF.",
        highlights: [
          "Classée #66 mondiale",
          "36 défis résolus",
          "Participation dans 14 catégories de cybersécurité",
          "Équipe : 0xUEMF"
        ]
      },
      htb: {
        title: "HACK THE BOX", xp: "+500 XP",
        desc: "Défis sécurité offensive : exploitation, élévation de privilèges et énumération.",
        tags: ["EXPLOITATION", "ÉLÉVATION DE PRIV", "ÉNUMÉRATION"],
      },
    },
    hackathons: {
      title: "COMBATS DE BOSS · HACKATHONS",
      sub: "MODE INTENSIF · SPRINTS 48H",
      actinspace: {
        badge: "PREMIER HACKATHON", title: "ACT IN SPACE", date: "2026",
        desc: "ASTRAEA — cybersécurité autonome pour satellites. Détection de menaces embarquée sans dépendance au contrôle sol.",
        quote: "GAGNER N'ÉTAIT PAS LA LEÇON. APPRENDRE À PENSER SOUS PRESSION L'ÉTAIT.",
        team: "Équipe : Aya Driouche, Salma El Messaoudi",
        tags: ["SATELLITE", "CYBERSÉCURITÉ", "IA"],
      },
      hackdays: {
        badge: "BOOTCAMP RÉGIONAL", title: "HACK'DAYS UEMF", date: "16-17 AVRIL 2026",
        desc: "Sprint d'innovation de 48h à l'Euromed Innovation Center. Création de NOOD — coach de prise de parole propulsé par l'IA.",
        organizer: "Organisateur : EIC × TAMWILCOM × BlueSpace (Bank Of Africa)",
        tags: ["IA", "ENTREPRENEURIAT", "PRISE DE PAROLE"],
      },
      forum: {
        badge: "VITRINE", title: "1ER FORUM RÉGIONAL DE L'EMPLOI", date: "2026 · PALAIS DES CONGRÈS DE FÈS",
        desc: "Présentation de NOOD AI, notre coach de prise de parole propulsé par l'IA, aux côtés de startups et d'innovateurs de la région Fès–Meknès. Échanges avec des professionnels et entrepreneurs.",
        tags: ["IA", "ENTREPRENEURIAT", "PRISE DE PAROLE"],
      },
    },
    certificates: {
      title: "SUCCÈS DÉBLOQUÉS · CERTIFICATS",
      categories: { professional: "CERTIFICATIONS PROFESSIONNELLES", ctf: "CERTIFICATS CTF" },
      aws: { title: "AWS CLOUD PRACTITIONER ESSENTIALS", issuer: "Amazon Web Services (AWS)", tags: ["Cloud Computing", "Avril 2026"] },
      securinets: { title: "SECURINETS CTF 2026 · QUALIFIÉE POUR LA FINALE", issuer: "Securinets · INSAT, Tunis", tags: ["#7 MENA", "Octobre 2026"] },
      cyberApocalypse: { title: "CYBER APOCALYPSE CTF 2026 · THE SALT CROWN", issuer: "Hack The Box", tags: ["66e / 6 744 équipes", "Juillet 2026"] },
      cpts: { title: "CPTS · CERTIFIED PENETRATION TESTING SPECIALIST", issuer: "Hack The Box", tags: ["Tests de Pénétration", "Sécurité Offensive"] },
      locked: "???",
      comingSoon: "BIENTÔT DISPONIBLE",
    },
    htb: {
      title: "TERRAINS D'ENTRAÎNEMENT · LABS", sub: "LA PRATIQUE REND PARFAIT",
      machine: "MACHINE", difficulty: "DIFFICULTÉ", viewWriteup: "VOIR WRITEUP", locked: "???",
      challenge: "CHALLENGE", solved: "RÉSOLU",
      tabs: { htb: "LABS HTB", cpts: "LABS CPTS", ctf: "WRITEUPS CTF", other: "AUTRES LABS" },
      otherDesc: "TryHackMe, VulnHub et plus — bientôt.",
    },
    contact: {
      title: "REJOINS MA PARTIE",
      handle: "@kdeeey",
      sendRaven: "ENVOYER UN CORBEAU",
      bubbles: {
        default: [
          "ON FAIT ÉQUIPE?", "CLIQUE UN LIEN POUR CONNECTER!", "JE NE MORDS PAS... PRESQUE.",
          "TROUVE-MOI SUR CTFTIME!", "ENVOIE-MOI UN PARCHEMIN!", "REJOINS MA PARTIE?",
        ],
        linkedin: "CRÉONS UN RÉSEAU!", github: "REGARDE MON CODE!", tryhackme: "HACKONS ENSEMBLE?",
        mail: "ENVOIE-MOI UN MESSAGE!", x: "SUIS-MOI!", discord: "Ajoute-moi en tant que kdeeey!",
        ctftime: "CAPTURE LE DRAPEAU!", medium: "LIS MES WRITEUPS!", spotify: "ÉCOUTE AVEC MOI!",
        hackthebox: "JOUONS AUX LABS ET APPRENONS LA CYBERSÉCURITÉ ENSEMBLE!", seeYou: "À BIENTÔT!",
      },
    },
    common: {
      back: "RETOUR", backPortfolio: "RETOUR AU PORTFOLIO", viewRepo: "VOIR REPO", viewProject: "VOIR LE PROJET",
      writeupSoon: "WRITEUP · BIENTÔT", githubSoon: "GITHUB · BIENTÔT",
      completed: "TERMINÉ", upcoming: "À VENIR", inProgress: "EN COURS",
      inPrep: "EN PRÉPARATION", participated: "PARTICIPÉ",
      noImage: "PAS D'IMAGE",
    },
  },
};

export type Dict = Translation;

// External links are language-independent.
export const links = {
  linkedin: "https://www.linkedin.com/in/karima-ed-dahhak-8708461a9/",
  github: "https://github.com/kdeeey",
  tryhackme: "https://tryhackme.com/p/kdeeey01",
  mail: "mailto:karimaeddahhak@gmail.com",
  x: "https://x.com/dahhak_karima",
  discord: "https://discord.gg/9nw8fd8z4",
  ctftime: "https://ctftime.org/user/243517",
  medium: "https://medium.com/@karimaeddahhak",
  spotify: "https://open.spotify.com/user/31cmw5vqgkmownoe4xyqdnkinx4e?si=6b3b0488799841b2",
  hackthebox: "https://app.hackthebox.com/public/users/2820064",
  repos: {
    nood: "https://github.com/kdeeey/NOOD-",
    malware: "https://github.com/kdeeey/malware-features-extraction",
    rag: "https://github.com/kdeeey/damn-vulnerable-rag",
    dgi: "https://github.com/kdeeey/public-procurement-intelligence",
  },
  live: {
    dgi: "https://public-procurement-intelligence.streamlit.app/",
  },
} as const;

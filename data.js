/* ===================================================
   قاعدة بيانات التخصصات والمواد
   مصدر: الصور المرفقة من المناهج الجزائرية 2025-2026
   =================================================== */

const PROGRAMS = {
  /* ========== LICENCE ========== */
  "1LMI-Math-S2": {
    label: "ل1 رياضيات — S2",
    level: "licence", year: 1, sem: 2,
    subjects: [
      { name:"Analyse 2",          coeff:4, credits:6,  continu:40, exam:60, hasTP:false, ue:"f" },
      { name:"Algèbre 2",          coeff:2, credits:4,  continu:40, exam:60, hasTP:false, ue:"f" },
      { name:"Algorithmique et structure de données 2", coeff:3, credits:4, continu:40, exam:60, hasTP:true, ue:"f" },
      { name:"Introduction aux probabilités et statistique", coeff:2, credits:4, continu:40, exam:60, hasTP:false, ue:"f" },
      { name:"Introduction à l'intelligence artificielle", coeff:2, credits:4, continu:40, exam:60, hasTP:false, ue:"m" },
      { name:"Fondements de programmation Python", coeff:3, credits:5, continu:40, exam:60, hasTP:true, ue:"m" },
      { name:"Physique 2 (électricité générale)", coeff:2, credits:3, continu:40, exam:60, hasTP:false, ue:"t" },
    ]
  },
  "3LMI-Math-S6": {
    label: "ل3 رياضيات — S6",
    level: "licence", year: 3, sem: 6,
    subjects: [
      { name:"Matière X",          coeff:5, credits:9,  continu:40, exam:60, hasTP:true, ue:"f" },
      { name:"Matière Y",          coeff:5, credits:9,  continu:40, exam:60, hasTP:true, ue:"f" },
      { name:"Transformations intégrales", coeff:2, credits:5, continu:40, exam:60, hasTP:false, ue:"m" },
      { name:"Géométrie différentielle",   coeff:2, credits:5, continu:40, exam:60, hasTP:false, ue:"m" },
      { name:"Ethique et déontologie",     coeff:2, credits:2, continu:0,  exam:100,hasTP:false, ue:"t" },
    ]
  },
  "1INF-S2": {
    label: "ل1 إعلام آلي — S2",
    level: "licence", year: 1, sem: 2,
    subjects: [
      { name:"Analyse 2",          coeff:4, credits:6,  continu:40, exam:60, hasTP:false, ue:"f" },
      { name:"Algèbre 2",          coeff:2, credits:4,  continu:40, exam:60, hasTP:false, ue:"f" },
      { name:"Algorithmique et structure de données 2", coeff:5, credits:7, continu:40, exam:60, hasTP:true, ue:"f" },
      { name:"Structure machine 2",coeff:3, credits:5,  continu:40, exam:60, hasTP:false, ue:"f" },
      { name:"Logique Mathématique",coeff:2, credits:4, continu:40, exam:60, hasTP:false, ue:"m" },
      { name:"Introduction à l'intelligence artificielle", coeff:1, credits:2, continu:40, exam:60, hasTP:true, ue:"m" },
      { name:"Electronique fondamentale", coeff:2, credits:4, continu:40, exam:60, hasTP:false, ue:"d" },
    ]
  },
  "2LMI-INF-S4": {
    label: "ل2 إعلام آلي — S4",
    level: "licence", year: 2, sem: 4,
    subjects: [
      { name:"Théorie des langages",        coeff:2, credits:5, continu:40, exam:60, hasTP:true,  ue:"f" },
      { name:"Système d'exploitation 1",    coeff:3, credits:5, continu:40, exam:60, hasTP:true,  ue:"f" },
      { name:"Bases de données",            coeff:3, credits:5, continu:40, exam:60, hasTP:true,  ue:"f" },
      { name:"Réseaux",                     coeff:3, credits:5, continu:40, exam:60, hasTP:true,  ue:"f" },
      { name:"Programmation orienté objet", coeff:2, credits:4, continu:40, exam:60, hasTP:true,  ue:"m" },
      { name:"Développement d'Applications Web", coeff:2, credits:4, continu:40, exam:60, hasTP:true, ue:"m" },
      { name:"Langue Etrangère",            coeff:1, credits:2, continu:0,  exam:100,hasTP:false, ue:"t" },
    ]
  },
  "1ING-INF-S2": {
    label: "م1 مهندس إعلام آلي — S2",
    level: "ingenieur", year: 1, sem: 2,
    subjects: [
      { name:"Algorithmique et structure de données 2", coeff:4, credits:6, continu:40, exam:60, hasTP:true, ue:"f" },
      { name:"Architecture des ordinateurs",            coeff:4, credits:6, continu:40, exam:60, hasTP:true, ue:"f" },
      { name:"Analyse mathématique 2",                  coeff:3, credits:6, continu:40, exam:60, hasTP:false, ue:"f" },
      { name:"Algèbre 2",                               coeff:3, credits:3, continu:40, exam:60, hasTP:false, ue:"f" },
      { name:"Logique mathématique",                    coeff:3, credits:3, continu:40, exam:60, hasTP:false, ue:"f" },
      { name:"Probabilités et statistique 1",           coeff:2, credits:4, continu:40, exam:60, hasTP:false, ue:"m" },
      { name:"Techniques d'expression orale",           coeff:1, credits:2, continu:0,  exam:100,hasTP:false, ue:"t" },
    ]
  },
  "2ING-INF-S4": {
    label: "م2 مهندس إعلام آلي — S4",
    level: "ingenieur", year: 2, sem: 4,
    subjects: [
      { name:"Programmation orientée objet 2",   coeff:4, credits:6, continu:40, exam:60, hasTP:true,  ue:"f" },
      { name:"Introduction aux systèmes d'exploitation 2", coeff:4, credits:6, continu:40, exam:60, hasTP:true, ue:"f" },
      { name:"Introduction aux réseaux informatiques", coeff:3, credits:4, continu:40, exam:60, hasTP:true, ue:"f" },
      { name:"Introduction aux bases de données",      coeff:3, credits:4, continu:40, exam:60, hasTP:true, ue:"f" },
      { name:"Théorie des langages",                   coeff:3, credits:4, continu:40, exam:60, hasTP:false, ue:"f" },
      { name:"Théorie des graphes",                    coeff:2, credits:4, continu:40, exam:60, hasTP:false, ue:"m" },
      { name:"Déontologie de l'informatique",          coeff:1, credits:2, continu:0,  exam:100,hasTP:false, ue:"t" },
    ]
  },
  "3ING-IA-S6": {
    label: "م3 مهندس ذكاء اصطناعي — S6",
    level: "ingenieur", year: 3, sem: 6,
    subjects: [
      { name:"Réseaux avancés",         coeff:3, credits:6, continu:40, exam:60, hasTP:true, ue:"f" },
      { name:"SE : Synchronisation et Communication", coeff:4, credits:6, continu:40, exam:60, hasTP:true, ue:"f" },
      { name:"Gestion de projets",      coeff:4, credits:4, continu:40, exam:60, hasTP:true, ue:"f" },
      { name:"Programmation WEB",       coeff:3, credits:4, continu:40, exam:60, hasTP:true, ue:"f" },
      { name:"Analyse numérique 2",     coeff:2, credits:4, continu:40, exam:60, hasTP:true, ue:"f" },
      { name:"Introduction à la sécurité Informatique", coeff:2, credits:4, continu:40, exam:60, hasTP:true, ue:"d" },
      { name:"Ethique de l'IA",         coeff:2, credits:2, continu:0,  exam:100,hasTP:false, ue:"t" },
    ]
  },
  "4ING-IA-S8": {
    label: "م4 مهندس ذكاء اصطناعي — S8",
    level: "ingenieur", year: 4, sem: 8,
    subjects: [
      { name:"Traitement Automatique du Langage Naturel", coeff:3, credits:5, continu:40, exam:60, hasTP:true, ue:"f" },
      { name:"Deep Learning",           coeff:4, credits:5, continu:40, exam:60, hasTP:true, ue:"f" },
      { name:"Sécurité des données",    coeff:3, credits:5, continu:40, exam:60, hasTP:true, ue:"f" },
      { name:"Analyse et Traitement d'image", coeff:3, credits:5, continu:40, exam:60, hasTP:true, ue:"f" },
      { name:"Technologies de Calcul Distribué", coeff:2, credits:3, continu:40, exam:60, hasTP:true, ue:"m" },
      { name:"Traitement de données massives",   coeff:2, credits:3, continu:40, exam:60, hasTP:true, ue:"m" },
      { name:"Projet pluridisciplinaire",        coeff:3, credits:4, continu:0,  exam:100,hasTP:false, ue:"t" },
    ]
  },
  "3ING-CS-S6": {
    label: "م3 مهندس أمن سيبراني — S6",
    level: "ingenieur", year: 3, sem: 6,
    subjects: [
      { name:"Advanced Cryptography",   coeff:4, credits:6, continu:50, exam:50, hasTP:true, ue:"f" },
      { name:"Modeling and Simulation", coeff:3, credits:6, continu:50, exam:50, hasTP:true, ue:"f" },
      { name:"Cloud Computing",         coeff:3, credits:4, continu:40, exam:60, hasTP:true, ue:"f" },
      { name:"Advanced Databases",      coeff:3, credits:4, continu:50, exam:50, hasTP:true, ue:"f" },
      { name:"Mobile Development",      coeff:2, credits:3, continu:40, exam:60, hasTP:true, ue:"m" },
      { name:"Digital Signal Processing",coeff:3, credits:4,continu:50, exam:50, hasTP:true, ue:"m" },
      { name:"AI Notions and Principles",coeff:1, credits:2,continu:40, exam:60, hasTP:false, ue:"d" },
      { name:"Startup and Professional Development",coeff:1, credits:1, continu:0, exam:100,hasTP:false, ue:"t" },
    ]
  },
  "4ING-CS-S8": {
    label: "م4 مهندس أمن سيبراني — S8",
    level: "ingenieur", year: 4, sem: 8,
    subjects: [
      { name:"Operating Systems Security",coeff:3, credits:5, continu:40, exam:60, hasTP:true, ue:"f" },
      { name:"Cybersecurity",             coeff:3, credits:5, continu:40, exam:60, hasTP:true, ue:"f" },
      { name:"Network Security",          coeff:4, credits:5, continu:50, exam:50, hasTP:true, ue:"f" },
      { name:"Wireless and Mobile Network Security", coeff:3, credits:5, continu:40, exam:60, hasTP:true, ue:"f" },
      { name:"Identity & Access Management", coeff:1, credits:2, continu:40, exam:60, hasTP:true, ue:"m" },
      { name:"Secure Software Development",  coeff:2, credits:3, continu:50, exam:50, hasTP:true, ue:"m" },
      { name:"Innovation and Entrepreneurship",coeff:1, credits:1, continu:0, exam:100,hasTP:false, ue:"d" },
      { name:"Multidisciplinary Project",    coeff:3, credits:4, continu:0,  exam:100,hasTP:false, ue:"t" },
    ]
  },
  /* ========== MASTER ========== */
  "1M-IA-S2": {
    label: "م1 ماستر ذكاء اصطناعي — S2",
    level: "master", year: 1, sem: 2,
    subjects: [
      { name:"Deep Learning",               coeff:3, credits:5, continu:40, exam:60, hasTP:true, ue:"f" },
      { name:"Systèmes Multi-Agents",       coeff:3, credits:4, continu:40, exam:60, hasTP:true, ue:"f" },
      { name:"Vision par ordinateur",       coeff:3, credits:5, continu:40, exam:60, hasTP:true, ue:"f" },
      { name:"Gestion de l'incertain",      coeff:3, credits:4, continu:40, exam:60, hasTP:false, ue:"f" },
      { name:"Modélisation et simulation",  coeff:2, credits:5, continu:40, exam:60, hasTP:true, ue:"m" },
      { name:"Virtualisation et Cloud",     coeff:2, credits:4, continu:40, exam:60, hasTP:true, ue:"m" },
      { name:"Gestion de projets informatiques", coeff:1, credits:2, continu:40, exam:60, hasTP:true, ue:"t" },
      { name:"Un module au choix",          coeff:1, credits:1, continu:0,  exam:100,hasTP:false, ue:"d" },
    ]
  },
  "1M-RSD-S2": {
    label: "م1 ماستر شبكات — S2",
    level: "master", year: 1, sem: 2,
    subjects: [
      { name:"Réseaux Avancés 2",           coeff:3, credits:5, continu:40, exam:60, hasTP:true, ue:"f" },
      { name:"Réseaux sans Fil",            coeff:3, credits:5, continu:40, exam:60, hasTP:true, ue:"f" },
      { name:"Systèmes Distribués 2",       coeff:3, credits:4, continu:40, exam:60, hasTP:false, ue:"f" },
      { name:"Modèles de spécification des systèmes distribués", coeff:3, credits:4, continu:40, exam:60, hasTP:true, ue:"f" },
      { name:"Qualité des services dans les réseaux", coeff:2, credits:4, continu:40, exam:60, hasTP:true, ue:"m" },
      { name:"Machine learning",            coeff:2, credits:5, continu:40, exam:60, hasTP:true, ue:"m" },
      { name:"Gestion de projets informatiques", coeff:1, credits:2, continu:40, exam:60, hasTP:true, ue:"t" },
      { name:"Un module au choix",          coeff:1, credits:1, continu:0,  exam:100,hasTP:false, ue:"d" },
    ]
  },
  "1M-MPS-S2": {
    label: "م1 ماستر احتمالات وإحصاء — S2",
    level: "master", year: 1, sem: 2,
    subjects: [
      { name:"Séries chronologiques",       coeff:3, credits:6, continu:33, exam:67, hasTP:false, ue:"f" },
      { name:"Tests statistiques",          coeff:3, credits:6, continu:33, exam:67, hasTP:false, ue:"f" },
      { name:"Statistiques Bayésiennes",    coeff:3, credits:6, continu:33, exam:67, hasTP:false, ue:"f" },
      { name:"Recherche opérationnelle",    coeff:3, credits:5, continu:33, exam:67, hasTP:false, ue:"m" },
      { name:"Analyse des matrices aléatoires", coeff:2, credits:4, continu:33, exam:67, hasTP:false, ue:"m" },
      { name:"Applications statistiques sous R", coeff:2, credits:2, continu:50, exam:50, hasTP:true, ue:"d" },
      { name:"Logiciel SPSS",              coeff:1, credits:1, continu:0,  exam:100,hasTP:false, ue:"t" },
    ]
  },
  "custom": {
    label: "تخصص مخصص (أضف مواد يدوياً)",
    level: "custom", year: 0, sem: 0,
    subjects: []
  }
};

// قائمة مرتبة للعرض في القائمة
const PROGRAM_GROUPS = [
  { group: "ليسانس", keys: ["1LMI-Math-S2","3LMI-Math-S6","1INF-S2","2LMI-INF-S4"] },
  { group: "مهندس دولة", keys: ["1ING-INF-S2","2ING-INF-S4","3ING-IA-S6","4ING-IA-S8","3ING-CS-S6","4ING-CS-S8"] },
  { group: "ماستر", keys: ["1M-IA-S2","1M-RSD-S2","1M-MPS-S2"] },
  { group: "مخصص", keys: ["custom"] },
];

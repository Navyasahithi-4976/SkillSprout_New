import { useState, useEffect } from 'react';

type Language = 'en' | 'hi' | 'te' | 'or';

interface Translations {
  [key: string]: {
    [lang in Language]: string;
  };
}

const translations: Translations = {
  // App Navigation
  welcome: { en: 'Welcome to Rural Learning Hub', hi: 'ग्रामीण शिक्षा हब में आपका स्वागत है', te: 'గ్రామీణ అభ్యాస కేంద్రానికి స్వాగతం', or: 'ଗ୍ରାମୀଣ ଶିକ୍ଷା କେନ୍ଦ୍ରକୁ ସ୍ୱାଗତ' },
  selectRole: { en: 'Please select your role to continue', hi: 'जारी रखने के लिए अपनी भूमिका चुनें', te: 'కొనసాగించడానికి దయచేసి మీ పాత్రను ఎంచుకోండి', or: 'ଜାରି ରଖିବା ପାଇଁ ଦୟାକରି ଆପଣଙ୍କର ଭୂମିକା ବାଛନ୍ତୁ' },
  student: { en: 'Student', hi: 'छात्र', te: 'విద్యార్థి', or: 'ଛାତ୍ର' },
  teacher: { en: 'Teacher', hi: 'शिक्षक', te: 'ఉపాధ్యాయుడు', or: 'ଶିକ୍ଷକ' },
  online: { en: 'Online', hi: 'ऑनलाइन', te: 'ఆన్లైన్', or: 'ଅନଲାଇନ୍' },
  offline: { en: 'Offline', hi: 'ऑफलाइन', te: 'ఆఫ్లైన్', or: 'ଅଫଲାଇନ୍' },
  logout: { en: 'Logout', hi: 'लॉग आउट', te: 'లాగ్ అవుట్', or: 'ଲଗଆଉଟ୍' },

  // Platform
  platformName: { en: 'Rural Learning Hub', hi: 'ग्रामीण शिक्षा हब', te: 'గ్రామీణ అభ్యాస కేంద్రం', or: 'ଗ୍ରାମୀଣ ଶିକ୍ଷା କେନ୍ଦ୍ର' },
  dashboard: { en: 'Dashboard', hi: 'डैशबोर्ड', te: 'డ్యాష్‌బోర్డ్', or: 'ଡ୍ୟାସବୋର୍ଡ' },
  games: { en: 'Games', hi: 'खेल', te: 'ఆటలు', or: 'ଖେଳଗୁଡ଼ିକ' },
  progress: { en: 'Progress', hi: 'प्रगति', te: 'పురోగతి', or: 'ପ୍ରଗତି' },
  analytics: { en: 'Analytics', hi: 'विश्लेषण', te: 'విశ్లేషణలు', or: 'ବିଶ୍ଳେଷଣ' },

  // Student Dashboard
  welcomeBack: { en: 'Welcome Back', hi: 'वापसी पर स्वागत है', te: 'పునః స్వాగతం', or: 'ପୁଣି ଆପଣଙ୍କୁ ସ୍ୱାଗତ' },
  readyToLearn: { en: 'Ready to continue your learning journey?', hi: 'अपनी शिक्षा की यात्रा जारी रखने के लिए तैयार हैं?', te: 'మీ అభ్యాస ప్రయాణాన్ని కొనసాగించడానికి సిద్ధంగా ఉన్నారా?', or: 'ଆପଣଙ୍କର ଶିକ୍ଷଣ ଯାତ୍ରା ଜାରି ରଖିବାକୁ ପ୍ରସ୍ତୁତ ନାହାଁନ୍ତି କି?' },
  totalXP: { en: 'Total XP', hi: 'कुल XP', te: 'మొత్తం XP', or: 'ସମୁଦାୟ XP' },
  level: { en: 'Level', hi: 'स्तर', te: 'స్థాయి', or: 'ସ୍ତର' },
  dayStreak: { en: 'Day Streak', hi: 'दिनों की श्रृंखला', te: 'రోజుల అవిచ్ఛిన్న శ్రేణి', or: 'ଦିନ ଷ୍ଟ୍ରିକ୍' },
  achievements: { en: 'Achievements', hi: 'उपलब्धियाँ', te: 'సాధనలు', or: 'ସଫଳତା' },
  subjectProgress: { en: 'Subject Progress', hi: 'विषय प्रगति', te: 'ବିଷୟ పురోగతి', or: 'ବିଷୟ ପ୍ରଗତି' },
  recentActivity: { en: 'Recent Activity', hi: 'हाल की गतिविधियाँ', te: 'ସାମ୍ପ୍ରତିକ କାର୍ଯ୍ୟକଳାପ', or: 'ସାମ୍ପ୍ରତିକ କାର୍ଯ୍ୟକଳାପ' },

  // Subjects
  mathematics: { en: 'Mathematics', hi: 'गणित', te: 'ଗణିତ', or: 'ଗଣିତ' },
  science: { en: 'Science', hi: 'विज्ञान', te: 'ବିଜ୍ଞାన', or: 'ବିଜ୍ଞାନ' },
  physics: { en: 'Physics', hi: 'भौतिक शास्त्र', te: 'ପଦାର୍ଥ ବିଜ୍ଞାନ', or: 'ପଦାର୍ଥ ବିଜ୍ଞାନ' },
  chemistry: { en: 'Chemistry', hi: 'रसायन शास्त्र', te: 'ରସାୟన ବିଜ୍ଞାନ', or: 'ରସାୟନ ବିଜ୍ଞାନ' },

  // Achievements
  firstSteps: { en: 'First Steps', hi: 'पहले कदम', te: 'ପ୍ରଥମ ପଦକ୍ଷେପ', or: 'ପ୍ରଥମ ପଦକ୍ଷେପ' },
  firstStepsDesc: { en: 'Complete your first game', hi: 'अपना पहला गेम पूरा करें', te: 'ଆପଣଙ୍କର ପ୍ରଥମ ଖେଳ ସମାପ୍ତ କରନ୍ତୁ', or: 'ଆପଣଙ୍କର ପ୍ରଥମ ଖେଳ ସମାପ୍ତ କରନ୍ତୁ' },

  // Games
  gameHub: { en: 'Game Hub', hi: 'गेम हब', te: 'గేమ్ హబ్', or: 'ଖେଳ ହବ୍' },
  gameHubDesc: { en: 'Learn through interactive games and challenges designed for STEM subjects', hi: 'STEM विषयों के लिए डिज़ाइन किए गए इंटरैक्टिव गेम और चुनौतियों के माध्यम से सीखें', te: 'స్టెమ్ విషయాల కోసం రూపొందించిన ఇంటరాక్టివ్ గేమ్లు మరియు సవాళ్ల ద్వారా నేర్చుకోండి', or: 'ଷ୍ଟେମ୍ ବିଷୟଗୁଡ଼ିକ ପାଇଁ ଡିଜାଇନ୍ କରାଯାଇଥିବା ଇଣ୍ଟରାକ୍ଟିଭ୍ ଖେଳ ଏବଂ ଚ୍ୟାଲେଞ୍ଜଗୁଡ଼ିକ ମାଧ୍ୟମରେ ଶିଖନ୍ତୁ' },

  // Teacher Dashboard
  teacherDashboard: { en: 'Teacher Dashboard', hi: 'शिक्षक डैशबोर्ड', te: 'ఉపాధ్యాయ డ్యాష్‌బోర్డ్', or: 'ଶିକ୍ଷକ ଡ୍ୟାସବୋର୍ଡ' },
  monitorProgress: { en: 'Monitor student progress and engagement', hi: 'छात्र प्रगति और सहभागिता की निगरानी करें', te: 'విద్యార్థి పురోగతి మరియు పాల్గొనడం పర్యవేక్షించండి', or: 'ଛାତ୍ର ପ୍ରଗତି ଏବଂ ସହଭାଗୀତା ନିରୀକ୍ଷଣ କରନ୍ତୁ' }
};

export const useTranslation = () => {
  const [currentLanguage, setCurrentLanguage] = useState<Language>('en');

  useEffect(() => {
    const savedLanguage = localStorage.getItem('selectedLanguage') as Language;
    if (savedLanguage && ['en', 'hi', 'te', 'or'].includes(savedLanguage)) {
      setCurrentLanguage(savedLanguage);
    }
  }, []);

  const changeLanguage = (language: string) => {
    const lang = language as Language;
    setCurrentLanguage(lang);
    localStorage.setItem('selectedLanguage', lang);
  };

  const t = (key: string): string => {
    return translations[key]?.[currentLanguage] || translations[key]?.['en'] || key;
  };

  return {
    currentLanguage,
    changeLanguage,
    t
  };
};

import { useState, useEffect } from "react";
import {
  HeartPulse,
  AlertCircle,
  Phone,
  User,
  BookOpen,
  Shield,
  Search,
  Bell,
  MapPin,
  Pill,
  Activity,
  Award,
  Settings,
  LogOut,
  ChevronLeft,
  ChevronRight,
  Play,
  CheckCircle,
  X,
  Plus,
  Edit,
  Trash2,
  Stethoscope,
  Droplet,
  Flame,
  Bone,
  Skull,
  Zap,
  Brain,
  ShieldAlert,
  FileText,
  BarChart3,
  Users,
  Send,
  Clock,
  Calendar,
  Download,
  Wifi,
  WifiOff,
  Globe,
} from "lucide-react";

// ─── TRANSLATIONS ───────────────────────────────────────────────────────────────
const translations = {
  pt: {
    // Common
    appName: "Primeiros Socorros",
    subtitle: "Assistente de Resposta a Emergências",
    signIn: "Entrar",
    email: "E-mail",
    password: "Senha",
    back: "Voltar",
    logout: "Sair",
    notifications: "Notificações",
    language: "Idioma",
    portuguese: "Português",
    english: "Inglês",
    
    // Home
    firstAid: "Primeiros Socorros",
    searchPlaceholder: "Pesquisar procedimentos...",
    emergencyCall: "CHAMADA D. EMERGÊNCIA (112)",
    commonEmergencies: "Emergências Comuns",
    noProceduresFound: "Nenhum procedimento encontrado",
    
    // First Aid Guide
    safetyWarning: "Aviso de Segurança",
    stepByStepInstructions: "Instruções Passo a Passo",
    whenToCall: "Quando Chamar os Serviços de Emergência",
    callImmediately: "Ligue {number} imediatamente se for uma situação de risco de vida",
    
    // Emergency Contacts
    emergencyContacts: "Contatos",
    myContacts: "Meus Contatos",
    addContact: "Adicionar",
    nearbyFacilities: "Hospitais Próximos",
    away: "distância",
    name: "Nome",
    relation: "Parentesco",
    
    // Medical Information
    medicalInfo: "Informações",
    quickAccessCard: "Cartão Rápido",
    bloodType: "Tipo Sanguíneo",
    emergencyContact: "Contato Emergência",
    profileDetails: "Detalhes",
    allergies: "Alergias",
    medications: "Medicamentos",
    chronicConditions: "Condições",
    
    // Learning & Training
    learningTraining: "Aprender",
    tutorials: "Tutoriais",
    quizzes: "Testes",
    badges: "Distintivos",
    questions: "perguntas",
    start: "Iniciar",
    retake: "Refazer",
    startQuiz: "Iniciar",
    
    // Alerts
    healthAlerts: "Alertas",
    
    // Admin Panel
    adminPanel: "Admin",
    content: "Conteúdo",
    users: "Usuários",
    analytics: "Análises",
    firstAidProcedures: "Procedimentos",
    sendHealthAlert: "Enviar Alerta",
    createNewAlert: "Novo Alerta",
    userManagement: "Gerenciar",
    totalUsers: "Total de Usuários",
    activeToday: "Ativos hoje",
    trainingCompletions: "Treinos Concluídos",
    quizzesTaken: "Testes Feitos",
    usageStatistics: "Estatísticas",
    cprGuideViews: "Visualizações RCP",
    emergencyCalls: "Chamadas Emergência",
    trainingModules: "Módulos Treinamento",
    mostPopularProcedures: "Mais Populares",
    newHealthAlert: "Novo Alerta",
    alertTitle: "Título",
    alertMessage: "Mensagem",
    sendAlert: "Enviar",
    cancel: "Cancelar",
    callNow: "Ligar Agora",
    
    // Procedure Titles
    cpr: "RCP",
    choking: "Engasgo",
    bleeding: "Hemorragia",
    burns: "Queimaduras",
    fractures: "Fraturas",
    poisoning: "Envenenamento",
    shock: "Choque Elétrico",
    heartAttack: "Ataque Cardíaco",
    stroke: "AVC",
    seizures: "Convulsões",
    allergicReactions: "Reações Alérgicas",
    
    // Tutorials
    cprBasics: "RCP Básico",
    chokingResponse: "Engasgo",
    burnTreatment: "Queimaduras",
    fractureManagement: "Fraturas",
    allergyAwareness: "Alergias",
    
    // Quizzes
    cprKnowledgeTest: "Teste RCP",
    emergencyDrugs: "Medicamentos",
    woundCareQuiz: "Ferimentos",
    
    // Alerts
    heatWaveWarning: "Onda de Calor",
    heatWaveMsg: "Temperaturas altas esperadas. Mantenha-se hidratado.",
    fluSeasonAlert: "Temporada de Gripe",
    fluSeasonMsg: "Vacinas contra gripe disponíveis nos postos de saúde.",
    
    // Status
    completed: "Concluído",
    emergency: "EMERGÊNCIA",
  },
  en: {
    // Common
    appName: "First Aid",
    subtitle: "Emergency Response Assistant",
    signIn: "Sign In",
    email: "Email",
    password: "Password",
    back: "Back",
    logout: "Log Out",
    notifications: "Notifications",
    language: "Language",
    portuguese: "Português",
    english: "English",
    
    // Home
    firstAid: "First Aid",
    searchPlaceholder: "Search procedures...",
    emergencyCall: "EMERGENCY CALL (112)",
    commonEmergencies: "Common Emergencies",
    noProceduresFound: "No procedures found",
    
    // First Aid Guide
    safetyWarning: "Safety Warning",
    stepByStepInstructions: "Step-by-Step Instructions",
    whenToCall: "When to Call Emergency Services",
    callImmediately: "Call {number} immediately if this is a life-threatening situation",
    
    // Emergency Contacts
    emergencyContacts: "Contacts",
    myContacts: "My Contacts",
    addContact: "Add",
    nearbyFacilities: "Nearby Hospitals",
    away: "away",
    name: "Name",
    relation: "Relation",
    
    // Medical Information
    medicalInfo: "Medical",
    quickAccessCard: "Quick Card",
    bloodType: "Blood Type",
    emergencyContact: "Emergency Contact",
    profileDetails: "Details",
    allergies: "Allergies",
    medications: "Medications",
    chronicConditions: "Conditions",
    
    // Learning & Training
    learningTraining: "Learn",
    tutorials: "Tutorials",
    quizzes: "Quizzes",
    badges: "Badges",
    questions: "questions",
    start: "Start",
    retake: "Retake",
    startQuiz: "Start",
    
    // Alerts
    healthAlerts: "Alerts",
    
    // Admin Panel
    adminPanel: "Admin",
    content: "Content",
    users: "Users",
    analytics: "Analytics",
    firstAidProcedures: "Procedures",
    sendHealthAlert: "Send Alert",
    createNewAlert: "New Alert",
    userManagement: "Manage",
    totalUsers: "Total Users",
    activeToday: "Active today",
    trainingCompletions: "Training Done",
    quizzesTaken: "Quizzes Done",
    usageStatistics: "Statistics",
    cprGuideViews: "CPR Views",
    emergencyCalls: "Emergency Calls",
    trainingModules: "Training Modules",
    mostPopularProcedures: "Most Popular",
    newHealthAlert: "New Alert",
    alertTitle: "Title",
    alertMessage: "Message",
    sendAlert: "Send",
    cancel: "Cancel",
    callNow: "Call Now",
    
    // Procedure Titles
    cpr: "CPR",
    choking: "Choking",
    bleeding: "Bleeding",
    burns: "Burns",
    fractures: "Fractures",
    poisoning: "Poisoning",
    shock: "Electric Shock",
    heartAttack: "Heart Attack",
    stroke: "Stroke",
    seizures: "Seizures",
    allergicReactions: "Allergic",
    
    // Tutorials
    cprBasics: "CPR Basics",
    chokingResponse: "Choking",
    burnTreatment: "Burns",
    fractureManagement: "Fractures",
    allergyAwareness: "Allergies",
    
    // Quizzes
    cprKnowledgeTest: "CPR Test",
    emergencyDrugs: "Drugs",
    woundCareQuiz: "Wound Care",
    
    // Alerts
    heatWaveWarning: "Heat Wave",
    heatWaveMsg: "High temperatures expected. Stay hydrated.",
    fluSeasonAlert: "Flu Season",
    fluSeasonMsg: "Flu vaccines available at clinics.",
    
    // Status
    completed: "Completed",
    emergency: "EMERGENCY",
  },
};

// ─── MOCK DATA ───────────────────────────────────────────────────────────────
const getEmergencyProcedures = (lang) => {
  const t = translations[lang];
  return [
    {
      id: "cpr",
      title: t.cpr,
      icon: HeartPulse,
      color: "bg-primary-500",
      steps: [
        "Check if the person is responsive and breathing",
        "Call emergency services (112/911) immediately",
        "Place the person on their back on a firm surface",
        "Kneel beside the chest and place the heel of one hand on the center of the chest",
        "Place your other hand on top and interlock your fingers",
        "Push hard and fast - at least 2 inches deep, 100-120 compressions per minute",
        "After 30 compressions, give 2 rescue breaths",
        "Continue until help arrives or the person shows signs of life"
      ],
      warning: "Only perform CPR if you are trained or in a life-threatening situation",
      emergencyNumber: "112"
    },
    {
      id: "choking",
      title: t.choking,
      icon: AlertCircle,
      color: "bg-orange-500",
      steps: [
        "Identify if the person can cough and speak - encourage coughing",
        "If they cannot speak or cough effectively, they need help",
        "Stand behind the person and wrap your arms around their waist",
        "Make a fist with one hand and place thumb side just above navel",
        "Grab the fist with other hand and thrust inward and upward",
        "Perform 5 quick abdominal thrusts",
        "If the person becomes unconscious, call emergency services and start CPR"
      ],
      warning: "For infants under 1 year, use back blows and chest thrusts instead",
      emergencyNumber: "112"
    },
    {
      id: "bleeding",
      title: t.bleeding,
      icon: Droplet,
      color: "bg-blue-500",
      steps: [
        "Apply direct pressure with a clean cloth or bandage",
        "Maintain pressure - do not remove to check wound",
        "If blood soaks through, add more layers on top",
        "Elevate the injured area above heart level if possible",
        "Apply a pressure bandage if direct pressure isn't enough",
        "Monitor for signs of shock - pale, clammy skin, rapid breathing",
        "Call emergency services for severe or uncontrolled bleeding"
      ],
      warning: "Do not use a tourniquet unless absolutely necessary and trained",
      emergencyNumber: "112"
    },
    {
      id: "burns",
      title: t.burns,
      icon: Flame,
      color: "bg-yellow-500",
      steps: [
        "Remove person from source of burn immediately",
        "Cool the burn with clean, cool running water for 10-20 minutes",
        "Remove jewelry or tight items near the burn",
        "Cover with a clean, dry cloth or sterile bandage",
        "Do NOT apply ice, butter, oils, or ointments",
        "For severe burns, call emergency services immediately",
        "Keep the person warm and comfortable"
      ],
      warning: "Burns larger than 3 inches or on face, hands, feet, genitals need medical attention",
      emergencyNumber: "112"
    },
    {
      id: "fractures",
      title: t.fractures,
      icon: Bone,
      color: "bg-purple-500",
      steps: [
        "Stop any bleeding and immobilize the injured area",
        "Do not move the person unless necessary for safety",
        "Immobilize the limb with a splint if available",
        "Apply ice wrapped in cloth to reduce swelling",
        "Check for circulation - nail color, feeling, movement",
        "Call emergency services for severe fractures or if bone is visible"
      ],
      warning: "Do not attempt to straighten the bone - this can cause more damage",
      emergencyNumber: "112"
    },
    {
      id: "poisoning",
      title: t.poisoning,
      icon: Skull,
      color: "bg-green-500",
      steps: [
        "Remove person from source of poisoning",
        "Call Poison Control Center or emergency services immediately",
        "Do NOT induce vomiting unless instructed by professionals",
        "If conscious and breathing normally, monitor vital signs",
        "Identify the substance if possible - bring container to hospital",
        "Keep person calm and still while waiting for help"
      ],
      warning: "Bring the poison container or label to the hospital for proper treatment",
      emergencyNumber: "112"
    },
    {
      id: "shock",
      title: t.shock,
      icon: Zap,
      color: "bg-indigo-500",
      steps: [
        "Turn off the source of electricity if possible",
        "Do NOT touch the person if they are still in contact with electricity",
        "Once safe, check if the person is conscious and breathing",
        "Call emergency services immediately",
        "Treat for burns if present",
        "If unconscious, place in recovery position and monitor breathing"
      ],
      warning: "The person may have internal burns - always seek medical attention",
      emergencyNumber: "112"
    },
    {
      id: "heart",
      title: t.heartAttack,
      icon: HeartPulse,
      color: "bg-pink-500",
      steps: [
        "Call emergency services immediately (112/911)",
        "Help the person sit in a comfortable position",
        "Loosen tight clothing and keep them calm",
        "If unconscious but breathing, place in recovery position",
        "If trained and available, give aspirin (300mg) to chew",
        "Monitor breathing and be prepared for CPR if needed"
      ],
      warning: "Women may have different symptoms - nausea, back pain, jaw pain",
      emergencyNumber: "112"
    },
    {
      id: "stroke",
      title: t.stroke,
      icon: Brain,
      color: "bg-cyan-500",
      steps: [
        "Remember FAST: Face drooping, Arm weakness, Speech difficulty, Time to call",
        "Call emergency services immediately",
        "Keep the person comfortable and still",
        "Check if the person is breathing and has a pulse",
        "If unconscious, place in recovery position",
        "Do not give food or water - swallowing may be affected"
      ],
      warning: "Time is critical - brain damage can occur within minutes",
      emergencyNumber: "112"
    },
    {
      id: "seizures",
      title: t.seizures,
      icon: Activity,
      color: "bg-teal-500",
      steps: [
        "Stay calm and note the time the seizure starts",
        "Clear the area of dangerous objects",
        "Place something soft under the person's head",
        "Do NOT put anything in their mouth or try to restrain them",
        "Turn them on their side if possible to keep airway clear",
        "After seizure, check breathing and consciousness",
        "Call emergency services if seizure lasts more than 5 minutes"
      ],
      warning: "Most seizures last less than 2 minutes - stay with the person",
      emergencyNumber: "112"
    },
    {
      id: "allergic",
      title: t.allergicReactions,
      icon: ShieldAlert,
      color: "bg-amber-500",
      steps: [
        "Remove the person from allergen exposure if possible",
        "If symptoms are mild, monitor and comfort the person",
        "For severe reactions (difficulty breathing, swelling), call emergency services",
        "If available and trained, use an EpiPen for severe reactions",
        "Help the person into a comfortable sitting position",
        "Monitor vital signs and be prepared for CPR"
      ],
      warning: "Anaphylaxis is life-threatening - always call emergency services",
      emergencyNumber: "112"
    }
  ];
};

const mockHospitals = [
  { id: 1, name: "Central Hospital", distance: "2.5 km", address: "123 Main St", phone: "123-456-7890" },
  { id: 2, name: "Emergency Medical Center", distance: "4.2 km", address: "456 Oak Ave", phone: "123-456-7891" },
  { id: 3, name: "Children's Hospital", distance: "5.8 km", address: "789 Pine Rd", phone: "123-456-7892" },
  { id: 4, name: "Urgent Care Clinic", distance: "1.2 km", address: "321 Elm St", phone: "123-456-7893" }
];

const getMockTutorials = (lang) => {
  const t = translations[lang];
  return [
    { id: 1, title: t.cprBasics, duration: "15 min", completed: true, icon: HeartPulse },
    { id: 2, title: t.chokingResponse, duration: "10 min", completed: true, icon: AlertCircle },
    { id: 3, title: t.burnTreatment, duration: "12 min", completed: false, icon: Flame },
    { id: 4, title: t.fractureManagement, duration: "18 min", completed: false, icon: Bone },
    { id: 5, title: t.allergyAwareness, duration: "8 min", completed: false, icon: ShieldAlert }
  ];
};

const getMockQuizzes = (lang) => {
  const t = translations[lang];
  return [
    { id: 1, title: t.cprKnowledgeTest, questions: 10, score: 90, completed: true },
    { id: 2, title: t.emergencyDrugs, questions: 15, score: null, completed: false },
    { id: 3, title: t.woundCareQuiz, questions: 8, score: null, completed: false }
  ];
};

const getMockAlerts = (lang) => {
  const t = translations[lang];
  return [
    { id: 1, title: t.heatWaveWarning, message: t.heatWaveMsg, date: "2024-01-15", read: false },
    { id: 2, title: t.fluSeasonAlert, message: t.fluSeasonMsg, date: "2024-01-10", read: true }
  ];
};

// ─── LANGUAGE SELECTOR ─────────────────────────────────────────────────────────
const LanguageSelector = ({ language, setLanguage, t }) => {
  return (
    <div className="relative group">
      <button className="p-2 text-gray-600 hover:bg-gray-100 rounded-lg flex items-center space-x-1">
        <Globe className="w-5 h-5" />
        <span className="text-xs">{language === "pt" ? "PT" : "EN"}</span>
      </button>
      <div className="absolute right-0 mt-2 w-36 bg-white rounded-lg shadow-lg border border-gray-100 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all z-50">
        <button
          onClick={() => setLanguage("pt")}
          className={`w-full text-left px-4 py-2 text-sm hover:bg-gray-50 rounded-t-lg ${language === "pt" ? "text-primary-500 bg-primary-50" : "text-gray-700"}`}
        >
          {t.portuguese}
        </button>
        <button
          onClick={() => setLanguage("en")}
          className={`w-full text-left px-4 py-2 text-sm hover:bg-gray-50 rounded-b-lg ${language === "en" ? "text-primary-500 bg-primary-50" : "text-gray-700"}`}
        >
          {t.english}
        </button>
      </div>
    </div>
  );
};

// ─── LOGIN PAGE ───────────────────────────────────────────────────────────────
const LoginPage = ({ onLogin, language, setLanguage }) => {
  const t = translations[language];
  const [credentials, setCredentials] = useState({ email: "", password: "" });
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (credentials.email === "user@test.com" && credentials.password === "user123") {
      onLogin("user");
    } else if (credentials.email === "admin@test.com" && credentials.password === "admin123") {
      onLogin("admin");
    } else {
      setError("Invalid credentials. Use user@test.com/user123 or admin@test.com/admin123");
    }
  };

  const quickLogin = (role) => {
    if (role === "user") {
      setCredentials({ email: "user@test.com", password: "user123" });
      onLogin("user");
    } else if (role === "admin") {
      setCredentials({ email: "admin@test.com", password: "admin123" });
      onLogin("admin");
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-primary-100 to-primary-200 p-4">
      <div className="w-full max-w-sm bg-white rounded-2xl shadow-xl p-6">
        <div className="flex justify-end mb-2">
          <LanguageSelector language={language} setLanguage={setLanguage} t={t} />
        </div>
        <div className="text-center mb-6">
          <div className="w-16 h-16 bg-primary-500 rounded-full flex items-center justify-center mx-auto mb-3">
            <HeartPulse className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-2xl font-bold text-gray-800">{t.appName}</h1>
          <p className="text-gray-500 text-sm mt-1">{t.subtitle}</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">{t.email}</label>
            <input
              type="email"
              value={credentials.email}
              onChange={(e) => setCredentials({ ...credentials, email: e.target.value })}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              placeholder="user@test.com"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">{t.password}</label>
            <input
              type="password"
              value={credentials.password}
              onChange={(e) => setCredentials({ ...credentials, password: e.target.value })}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              placeholder="••••••••"
              required
            />
          </div>
          {error && <p className="text-red-500 text-sm">{error}</p>}
          <button
            type="submit"
            className="w-full bg-primary-500 text-white py-2 rounded-lg font-medium hover:bg-primary-600 transition"
          >
            {t.signIn}
          </button>
        </form>

        <div className="mt-4 p-3 bg-gray-50 rounded-lg">
          <p className="text-xs text-gray-600 font-medium mb-2 text-center">Quick Login:</p>
          <div className="grid grid-cols-2 gap-2">
            <button
              onClick={() => quickLogin("user")}
              className="py-2 bg-primary-500 text-white rounded-lg text-sm font-medium hover:bg-primary-600 transition"
            >
              User Login
            </button>
            <button
              onClick={() => quickLogin("admin")}
              className="py-2 bg-purple-500 text-white rounded-lg text-sm font-medium hover:bg-purple-600 transition"
            >
              Admin Login
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

// ─── EMERGENCY HOME SCREEN ───────────────────────────────────────────────────
const EmergencyHome = ({ onNavigate, onEmergencyCall, language, setLanguage }) => {
  const t = translations[language];
  const [searchTerm, setSearchTerm] = useState("");
  const [offlineMode, setOfflineMode] = useState(false);
  const [procedures, setProcedures] = useState(getEmergencyProcedures(language));

  useEffect(() => {
    setProcedures(getEmergencyProcedures(language));
  }, [language]);

  const filteredProcedures = procedures.filter(p =>
    p.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div>
      {/* Header */}
      <div className="bg-primary-500 text-white p-4 pb-6">
        <div className="flex items-center justify-between mb-4">
          <h1 className="text-xl font-bold">{t.firstAid}</h1>
          <div className="flex items-center gap-2">
            <LanguageSelector language={language} setLanguage={setLanguage} t={t} />
            <button
              onClick={() => setOfflineMode(!offlineMode)}
              className="p-2 rounded-full bg-white/20"
              title={offlineMode ? "Online Mode" : "Offline Mode"}
            >
              {offlineMode ? <WifiOff className="w-5 h-5" /> : <Wifi className="w-5 h-5" />}
            </button>
            <button onClick={() => onNavigate("alerts")} className="p-2 rounded-full bg-white/20 relative">
              <Bell className="w-5 h-5" />
              {getMockAlerts(language).some(a => !a.read) && (
                <span className="absolute top-1 right-1 w-2 h-2 bg-yellow-400 rounded-full"></span>
              )}
            </button>
          </div>
        </div>

        {/* Search Bar */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-white/70" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder={t.searchPlaceholder}
            className="w-full pl-10 pr-4 py-2.5 bg-white/20 rounded-lg placeholder-white/70 text-white focus:bg-white/30 transition"
          />
        </div>
      </div>

      {/* Emergency Call Button */}
      <div className="px-4 -mt-3">
        <button
          onClick={onEmergencyCall}
          className="w-full bg-red-600 text-white py-4 rounded-xl font-bold text-lg shadow-lg flex items-center justify-center gap-2 hover:bg-red-700 transition"
        >
          <Phone className="w-6 h-6" />
          {t.emergencyCall}
        </button>
      </div>

      {/* Emergency Grid */}
      <div className="p-4">
        <h2 className="text-lg font-semibold text-gray-800 mb-3">{t.commonEmergencies}</h2>
        <div className="grid grid-cols-2 gap-3">
          {filteredProcedures.map((procedure) => (
            <button
              key={procedure.id}
              onClick={() => onNavigate("guide", procedure.id)}
              className={`${procedure.color} text-white p-4 rounded-xl flex flex-col items-center gap-2 hover:opacity-90 transition shadow-md`}
            >
              <procedure.icon className="w-8 h-8" />
              <span className="text-sm font-medium text-center">{procedure.title}</span>
            </button>
          ))}
        </div>

        {searchTerm && filteredProcedures.length === 0 && (
          <p className="text-center text-gray-500 mt-4">{t.noProceduresFound}</p>
        )}
      </div>
    </div>
  );
};

// ─── FIRST AID GUIDE ─────────────────────────────────────────────────────────
const FirstAidGuide = ({ procedureId, onBack, language }) => {
  const t = translations[language];
  const procedures = getEmergencyProcedures(language);
  const procedure = procedures.find(p => p.id === procedureId);

  if (!procedure) return null;

  return (
    <div>
      {/* Header */}
      <div className={`${procedure.color} text-white p-4 pb-6`}>
        <button onClick={onBack} className="mb-3 flex items-center gap-1">
          <ChevronLeft className="w-5 h-5" />
          {t.back}
        </button>
        <div className="flex items-center gap-3">
          <procedure.icon className="w-10 h-10" />
          <h1 className="text-2xl font-bold">{procedure.title}</h1>
        </div>
      </div>

      {/* Content */}
      <div className="p-4 bg-gray-50">
        <div className="bg-white rounded-xl p-4 shadow-sm mb-4">
          <h2 className="font-semibold text-gray-800 mb-3 flex items-center gap-2">
            <AlertCircle className="w-5 h-5 text-red-500" />
            {t.safetyWarning}
          </h2>
          <p className="text-gray-600 text-sm">{procedure.warning}</p>
        </div>

        <div className="bg-white rounded-xl p-4 shadow-sm mb-4">
          <h2 className="font-semibold text-gray-800 mb-3">{t.stepByStepInstructions}</h2>
          <ol className="space-y-3">
            {procedure.steps.map((step, index) => (
              <li key={index} className="flex gap-3">
                <span className="flex-shrink-0 w-6 h-6 bg-primary-500 text-white rounded-full flex items-center justify-center text-sm font-bold">
                  {index + 1}
                </span>
                <span className="text-gray-700 text-sm pt-1">{step}</span>
              </li>
            ))}
          </ol>
        </div>

        <div className="bg-red-50 border border-red-200 rounded-xl p-4">
          <h2 className="font-semibold text-red-800 mb-2">{t.whenToCall}</h2>
          <p className="text-red-700 text-sm">{t.callImmediately.replace("{number}", procedure.emergencyNumber)}</p>
        </div>
      </div>
    </div>
  );
};

// ─── EMERGENCY CONTACTS ─────────────────────────────────────────────────────
const EmergencyContacts = ({ onBack, language }) => {
  const t = translations[language];
  const [contacts, setContacts] = useState([
    { id: 1, name: "John Doe", phone: "123-456-7890", relation: "Spouse" },
    { id: 2, name: "Jane Smith", phone: "123-456-7891", relation: "Parent" }
  ]);
  const [showAddForm, setShowAddForm] = useState(false);
  const [newContact, setNewContact] = useState({ name: "", phone: "", relation: "" });

  const handleAddContact = () => {
    if (newContact.name && newContact.phone) {
      setContacts([...contacts, { ...newContact, id: Date.now() }]);
      setNewContact({ name: "", phone: "", relation: "" });
      setShowAddForm(false);
    }
  };

  return (
    <div>
      {/* Header */}
      <div className="bg-primary-500 text-white p-4 pb-6">
        <button onClick={onBack} className="mb-3 flex items-center gap-1">
          <ChevronLeft className="w-5 h-5" />
          {t.back}
        </button>
        <h1 className="text-2xl font-bold">{t.emergencyContacts}</h1>
      </div>

      {/* Content */}
      <div className="p-4 bg-gray-50">
        {/* One-tap Emergency Call */}
        <button
          onClick={() => window.location.href = "tel:112"}
          className="w-full bg-red-600  text-white py-4 rounded-xl font-bold text-lg shadow-lg flex items-center justify-center gap-2 mb-4 hover:bg-red-700 transition"
        >
          <Phone className="w-6 h-6" />
          {t.emergencyCall}
        </button>

        {/* Contacts List */}
        <div className="bg-white rounded-xl shadow-sm mb-4">
          <div className="p-4 border-b border-gray-100 flex justify-between items-center">
            <h2 className="font-semibold text-gray-800">{t.myContacts}</h2>
            <button
              onClick={() => setShowAddForm(true)}
              className="p-2 bg-primary-500 text-white rounded-lg hover:bg-primary-600"
            >
              <Plus className="w-5 h-5" />
            </button>
          </div>
          {contacts.length > 0 ? (
            <div className="divide-y divide-gray-100">
              {contacts.map(contact => (
                <div key={contact.id} className="p-4 flex items-center justify-between">
                  <div>
                    <p className="font-medium text-gray-800">{contact.name}</p>
                    <p className="text-sm text-gray-500">{contact.relation}</p>
                    <p className="text-sm text-gray-600">{contact.phone}</p>
                  </div>
                  <div className="flex gap-2">
                    <button
                      onClick={() => window.location.href = `tel:${contact.phone}`}
                      className="p-2 text-primary-500 hover:bg-primary-50 rounded-lg"
                    >
                      <Phone className="w-5 h-5" />
                    </button>
                    <button className="p-2 text-gray-500 hover:bg-gray-100 rounded-lg">
                      <Edit className="w-5 h-5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p className="p-4 text-center text-gray-500">No contacts added</p>
          )}
        </div>

        {/* Nearby Hospitals */}
        <div className="bg-white rounded-xl shadow-sm">
          <div className="p-4 border-b border-gray-100">
            <h2 className="font-semibold text-gray-800 flex items-center gap-2">
              <MapPin className="w-5 h-5 text-primary-500" />
              {t.nearbyFacilities}
            </h2>
          </div>
          <div className="divide-y divide-gray-100">
            {mockHospitals.map(hospital => (
              <div key={hospital.id} className="p-4 flex items-center justify-between">
                <div>
                  <p className="font-medium text-gray-800">{hospital.name}</p>
                  <p className="text-sm text-gray-500">{hospital.address}</p>
                  <p className="text-sm text-primary-600">{hospital.distance} {t.away}</p>
                </div>
                <button
                  onClick={() => window.location.href = `tel:${hospital.phone}`}
                  className="p-2 text-primary-500 hover:bg-primary-50 rounded-lg"
                >
                  <Phone className="w-5 h-5" />
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Add Contact Modal */}
      {showAddForm && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-xl w-full max-w-sm p-4">
            <div className="flex justify-between items-center mb-4">
              <h3 className="font-bold text-lg">{t.addContact}</h3>
              <button onClick={() => setShowAddForm(false)} className="p-1">
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="space-y-3">
              <input
                type="text"
                placeholder={t.name}
                value={newContact.name}
                onChange={(e) => setNewContact({ ...newContact, name: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg"
              />
              <input
                type="tel"
                placeholder="Phone"
                value={newContact.phone}
                onChange={(e) => setNewContact({ ...newContact, phone: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg"
              />
              <input
                type="text"
                placeholder={t.relation}
                value={newContact.relation}
                onChange={(e) => setNewContact({ ...newContact, relation: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg"
              />
              <button
                onClick={handleAddContact}
                className="w-full bg-primary-500 text-white py-2 rounded-lg font-medium"
              >
                {t.addContact}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

// ─── MEDICAL INFORMATION ─────────────────────────────────────────────────────
const MedicalInfo = ({ onBack, language }) => {
  const t = translations[language];
  const [profile, setProfile] = useState({
    bloodType: "O+",
    allergies: ["Penicillin", "Peanuts"],
    medications: ["Lisinopril 10mg", "Metformin 500mg"],
    conditions: ["Hypertension", "Diabetes"],
    emergencyContact: "John Doe - 123-456-7890"
  });
  const [isEditing, setIsEditing] = useState(false);

  return (
    <div>
      {/* Header */}
      <div className="bg-primary-500 text-white p-4 pb-6">
        <button onClick={onBack} className="mb-3 flex items-center gap-1">
          <ChevronLeft className="w-5 h-5" />
          {t.back}
        </button>
        <h1 className="text-2xl font-bold">{t.medicalInfo}</h1>
      </div>

      {/* Content */}
      <div className="p-4 bg-gray-50">
        {/* Quick Access Card */}
        <div className="bg-white rounded-xl p-4 shadow-sm mb-4">
          <div className="flex items-center justify-between mb-3">
            <h2 className="font-semibold text-gray-800">{t.quickAccessCard}</h2>
            <button
              onClick={() => window.print()}
              className="p-2 text-primary-500 hover:bg-primary-50 rounded-lg"
            >
              <Download className="w-5 h-5" />
            </button>
          </div>
          <div className="border-2 border-primary-500 rounded-lg p-3">
            <div className="grid grid-cols-2 gap-2 text-sm">
              <div>
                <span className="text-gray-500">{t.bloodType}:</span>
                <p className="font-bold text-lg text-black">{profile.bloodType}</p>
              </div>
              <div>
                <span className="text-gray-500">{t.emergencyContact}:</span>
                <p className="font-medium text-black">{profile.emergencyContact}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Profile Details */}
        <div className="bg-white rounded-xl shadow-sm">
          <div className="p-4 border-b border-gray-100 flex justify-between items-center">
            <h2 className="font-semibold text-gray-800">{t.profileDetails}</h2>
            <button
              onClick={() => setIsEditing(!isEditing)}
              className="p-2 text-primary-500 hover:bg-primary-50 rounded-lg"
            >
              <Edit className="w-5 h-5" />
            </button>
          </div>

          <div className="p-4 space-y-4">
            <div>
              <label className="text-sm text-gray-500">{t.bloodType}</label>
              {isEditing ? (
                <select
                  value={profile.bloodType}
                  onChange={(e) => setProfile({ ...profile, bloodType: e.target.value })}
                  className="w-full mt-1 px-3 py-2 border border-gray-300 rounded-lg"
                >
                  <option>A+</option><option>A-</option><option>B+</option><option>B-</option>
                  <option>AB+</option><option>AB-</option><option>O+</option><option>O-</option>
                </select>
              ) : (
                <p className="font-medium text-black">{profile.bloodType}</p>
              )}
            </div>

            <div>
              <label className="text-sm text-gray-500">{t.allergies}</label>
              {isEditing ? (
                <input
                  type="text"
                  value={profile.allergies.join(", ")}
                  onChange={(e) => setProfile({ ...profile, allergies: e.target.value.split(", ").filter(a => a) })}
                  className="w-full mt-1 px-3 py-2 border border-gray-300 rounded-lg"
                  placeholder="Separate with commas"
                />
              ) : (
                <div className="flex flex-wrap gap-1 mt-1">
                  {profile.allergies.map((a, i) => (
                    <span key={i} className="px-2 py-1 bg-red-100 text-red-700 rounded text-sm">{a}</span>
                  ))}
                </div>
              )}
            </div>

            <div>
              <label className="text-sm text-gray-500">{t.medications}</label>
              {isEditing ? (
                <textarea
                  value={profile.medications.join("\n")}
                  onChange={(e) => setProfile({ ...profile, medications: e.target.value.split("\n").filter(m => m) })}
                  className="w-full mt-1 px-3 py-2 border border-gray-300 rounded-lg"
                  placeholder="One per line"
                  rows={3}
                />
              ) : (
                <ul className="mt-1 space-y-1">
                  {profile.medications.map((m, i) => (
                    <li key={i} className="text-sm text-black flex items-center gap-2">
                      <Pill className="w-4 h-4 text-primary-500" />
                      {m}
                    </li>
                  ))}
                </ul>
              )}
            </div>

            <div>
              <label className="text-sm text-gray-500">{t.chronicConditions}</label>
              {isEditing ? (
                <input
                  type="text"
                  value={profile.conditions.join(", ")}
                  onChange={(e) => setProfile({ ...profile, conditions: e.target.value.split(", ").filter(c => c) })}
                  className="w-full mt-1 px-3 py-2 border border-gray-300 rounded-lg"
                  placeholder="Separate with commas"
                />
              ) : (
                <div className="flex flex-wrap gap-1 mt-1">
                  {profile.conditions.map((c, i) => (
                    <span key={i} className="px-2 py-1 bg-blue-100 text-blue-700 rounded text-sm">{c}</span>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// ─── LEARNING & TRAINING ─────────────────────────────────────────────────────
const LearningTraining = ({ onBack, language }) => {
  const t = translations[language];
  const [activeTab, setActiveTab] = useState("tutorials");
  const [tutorials, setTutorials] = useState(getMockTutorials(language));
  const [quizzes, setQuizzes] = useState(getMockQuizzes(language));

  useEffect(() => {
    setTutorials(getMockTutorials(language));
    setQuizzes(getMockQuizzes(language));
  }, [language]);

  return (
    <div>
      {/* Header */}
      <div className="bg-primary-500 text-white p-4 pb-6">
        <button onClick={onBack} className="mb-3 flex items-center gap-1">
          <ChevronLeft className="w-5 h-5" />
          {t.back}
        </button>
        <h1 className="text-2xl font-bold">{t.learningTraining}</h1>
      </div>

      {/* Tabs */}
      <div className="bg-white border-b border-gray-200">
        <div className="flex">
          <button
            onClick={() => setActiveTab("tutorials")}
            className={`flex-1 py-3 text-center font-medium ${activeTab === "tutorials" ? "text-primary-500 border-b-2 border-primary-500" : "text-gray-500"}`}
          >
            {t.tutorials}
          </button>
          <button
            onClick={() => setActiveTab("quizzes")}
            className={`flex-1 py-3 text-center font-medium ${activeTab === "quizzes" ? "text-primary-500 border-b-2 border-primary-500" : "text-gray-500"}`}
          >
            {t.quizzes}
          </button>
          <button
            onClick={() => setActiveTab("badges")}
            className={`flex-1 py-3 text-center font-medium ${activeTab === "badges" ? "text-primary-500 border-b-2 border-primary-500" : "text-gray-500"}`}
          >
            {t.badges}
          </button>
        </div>
      </div>

      {/* Content */}
      <div className="p-4 bg-gray-50">
        {activeTab === "tutorials" && (
          <div className="space-y-3">
            {tutorials.map(tutorial => (
              <div key={tutorial.id} className="bg-white rounded-xl p-4 shadow-sm flex items-center gap-3">
                <div className={`w-12 h-12 ${tutorial.completed ? "bg-green-100" : "bg-primary-100"} rounded-lg flex items-center justify-center`}>
                  <tutorial.icon className={`w-6 h-6 ${tutorial.completed ? "text-green-600" : "text-primary-600"}`} />
                </div>
                <div className="flex-1">
                  <h3 className="font-medium text-gray-800">{tutorial.title}</h3>
                  <p className="text-sm text-gray-500">{tutorial.duration}</p>
                </div>
                {tutorial.completed ? (
                  <CheckCircle className="w-5 h-5 text-green-500" />
                ) : (
                  <button className="px-4 py-2 bg-primary-500 text-white rounded-lg text-sm font-medium">
                    {t.start}
                  </button>
                )}
              </div>
            ))}
          </div>
        )}

        {activeTab === "quizzes" && (
          <div className="space-y-3">
            {quizzes.map(quiz => (
              <div key={quiz.id} className="bg-white rounded-xl p-4 shadow-sm">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="font-medium text-gray-800">{quiz.title}</h3>
                  {quiz.completed && (
                    <span className="text-sm font-bold text-green-600">{quiz.score}%</span>
                  )}
                </div>
                <p className="text-sm text-gray-500 mb-3">{quiz.questions} {t.questions}</p>
                <button className={`w-full py-2 rounded-lg font-medium ${quiz.completed ? "bg-gray-100 text-gray-600" : "bg-primary-500 text-white"}`}>
                  {quiz.completed ? t.retake : t.startQuiz}
                </button>
              </div>
            ))}
          </div>
        )}

        {activeTab === "badges" && (
          <div className="grid grid-cols-3 gap-3">
            {tutorials.filter(t => t.completed).map((tutorial, i) => (
              <div key={i} className="bg-white rounded-xl p-4 flex flex-col items-center">
                <div className="w-16 h-16 bg-yellow-100 rounded-full flex items-center justify-center mb-2">
                  <Award className="w-8 h-8 text-yellow-600" />
                </div>
                <p className="text-xs text-center font-medium text-gray-700">{tutorial.title}</p>
              </div>
            ))}
            {quizzes.filter(q => q.completed).map((quiz, i) => (
              <div key={i} className="bg-white rounded-xl p-4 flex flex-col items-center">
                <div className="w-16 h-16 bg-yellow-100 rounded-full flex items-center justify-center mb-2">
                  <Award className="w-8 h-8 text-yellow-600" />
                </div>
                <p className="text-xs text-center font-medium text-gray-700">Quiz</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

// ─── ALERTS PAGE ─────────────────────────────────────────────────────────────
const AlertsPage = ({ onBack, language }) => {
  const t = translations[language];
  const [alerts, setAlerts] = useState(getMockAlerts(language));

  useEffect(() => {
    setAlerts(getMockAlerts(language));
  }, [language]);

  const markAsRead = (id) => {
    setAlerts(alerts.map(a => a.id === id ? { ...a, read: true } : a));
  };

  return (
    <div>
      {/* Header */}
      <div className="bg-primary-500 text-white p-4 pb-6">
        <button onClick={onBack} className="mb-3 flex items-center gap-1">
          <ChevronLeft className="w-5 h-5" />
          {t.back}
        </button>
        <h1 className="text-2xl font-bold">{t.healthAlerts}</h1>
      </div>

      {/* Content */}
      <div className="p-4 bg-gray-50">
        <div className="space-y-3">
          {alerts.map(alert => (
            <div
              key={alert.id}
              onClick={() => markAsRead(alert.id)}
              className={`bg-white rounded-xl p-4 shadow-sm cursor-pointer ${!alert.read ? "border-l-4 border-primary-500" : ""}`}
            >
              <div className="flex items-start justify-between">
                <div>
                  <h3 className="font-semibold text-gray-800">{alert.title}</h3>
                  <p className="text-sm text-gray-600 mt-1">{alert.message}</p>
                  <p className="text-xs text-gray-400 mt-2">{alert.date}</p>
                </div>
                {!alert.read && (
                  <span className="w-2 h-2 bg-primary-500 rounded-full flex-shrink-0 mt-1"></span>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

// ─── ADMIN PANEL ─────────────────────────────────────────────────────────────
const AdminPanel = ({ onBack, onLogout, language, setLanguage }) => {
  const t = translations[language];
  const [activeTab, setActiveTab] = useState("content");
  const [content, setContent] = useState(getEmergencyProcedures(language));
  const [newAlert, setNewAlert] = useState({ title: "", message: "" });
  const [showAlertForm, setShowAlertForm] = useState(false);
  const [alerts, setAlerts] = useState(getMockAlerts(language));

  useEffect(() => {
    setContent(getEmergencyProcedures(language));
    setAlerts(getMockAlerts(language));
  }, [language]);

  const handleAddAlert = () => {
    if (newAlert.title && newAlert.message) {
      alerts.unshift({
        id: Date.now(),
        title: newAlert.title,
        message: newAlert.message,
        date: new Date().toISOString().split("T")[0],
        read: false
      });
      setNewAlert({ title: "", message: "" });
      setShowAlertForm(false);
    }
  };

  return (
    <div>
      {/* Header */}
      <div className="bg-gray-800 text-white p-4 pb-6">
        <div className="flex items-center justify-between mb-3">
          <button onClick={onBack} className="flex items-center gap-1">
            <ChevronLeft className="w-5 h-5" />
            {t.back}
          </button>
          <div className="flex items-center gap-2">
            <LanguageSelector language={language} setLanguage={setLanguage} t={t} />
            <button onClick={onLogout} className="p-2 hover:bg-white/10 rounded-lg">
              <LogOut className="w-5 h-5" />
            </button>
          </div>
        </div>
        <h1 className="text-2xl font-bold">{t.adminPanel}</h1>
      </div>

      {/* Tabs */}
      <div className="bg-white border-b border-gray-200">
        <div className="flex">
          <button
            onClick={() => setActiveTab("content")}
            className={`flex-1 py-3 text-center font-medium ${activeTab === "content" ? "text-primary-500 border-b-2 border-primary-500" : "text-gray-500"}`}
          >
            {t.content}
          </button>
          <button
            onClick={() => setActiveTab("users")}
            className={`flex-1 py-3 text-center font-medium ${activeTab === "users" ? "text-primary-500 border-b-2 border-primary-500" : "text-gray-500"}`}
          >
            {t.users}
          </button>
          <button
            onClick={() => setActiveTab("analytics")}
            className={`flex-1 py-3 text-center font-medium ${activeTab === "analytics" ? "text-primary-500 border-b-2 border-primary-500" : "text-gray-500"}`}
          >
            {t.analytics}
          </button>
        </div>
      </div>

      {/* Content */}
      <div className="p-4 bg-gray-50">
        {activeTab === "content" && (
          <div className="space-y-4">
            <div className="bg-white rounded-xl p-4 shadow-sm">
              <h2 className="font-semibold text-gray-800 mb-3 flex items-center gap-2">
                <FileText className="w-5 h-5 text-primary-500" />
                {t.firstAidProcedures}
              </h2>
              <div className="space-y-2">
                {content.map(item => (
                  <div key={item.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <div className="flex items-center gap-3">
                      <div className={`w-8 h-8 ${item.color} rounded-lg flex items-center justify-center`}>
                        <item.icon className="w-4 h-4 text-white" />
                      </div>
                      <span className="font-medium text-gray-800">{item.title}</span>
                    </div>
                    <button className="p-1 text-gray-500 hover:text-primary-500">
                      <Edit className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-white rounded-xl p-4 shadow-sm">
              <h2 className="font-semibold text-gray-800 mb-3 flex items-center gap-2">
                <Send className="w-5 h-5 text-primary-500" />
                {t.sendHealthAlert}
              </h2>
              <button
                onClick={() => setShowAlertForm(true)}
                className="w-full bg-primary-500 text-white py-2 rounded-lg font-medium"
              >
                {t.createNewAlert}
              </button>
            </div>
          </div>
        )}

        {activeTab === "users" && (
          <div className="bg-white rounded-xl p-4 shadow-sm">
            <h2 className="font-semibold text-gray-800 mb-3 flex items-center gap-2">
              <Users className="w-5 h-5 text-primary-500" />
              {t.userManagement}
            </h2>
            <div className="space-y-2">
              <div className="p-3 bg-gray-50 rounded-lg">
                <p className="font-medium text-gray-800">{t.totalUsers}: 1,245</p>
                <p className="text-sm text-gray-500">{t.activeToday}: 89</p>
              </div>
              <div className="p-3 bg-gray-50 rounded-lg">
                <p className="font-medium text-gray-800">{t.trainingCompletions}: 342</p>
                <p className="text-sm text-gray-500">{t.quizzesTaken}: 156</p>
              </div>
            </div>
          </div>
        )}

        {activeTab === "analytics" && (
          <div className="space-y-4">
            <div className="bg-white rounded-xl p-4 shadow-sm">
              <h2 className="font-semibold text-gray-800 mb-3 flex items-center gap-2">
                <BarChart3 className="w-5 h-5 text-primary-500" />
                {t.usageStatistics}
              </h2>
              <div className="space-y-3">
                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span className="text-black">{t.cprGuideViews}</span>
                    <span className="text-black">342</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div className="bg-primary-500 h-2 rounded-full" style={{ width: "85%" }}></div>
                  </div>
                </div>
                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span className="text-black">{t.emergencyCalls}</span>
                    <span className="text-black">23</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div className="bg-primary-500 h-2 rounded-full" style={{ width: "60%" }}></div>
                  </div>
                </div>
                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span className="text-black">{t.trainingModules}</span>
                    <span className="text-black">156</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div className="bg-primary-500 h-2 rounded-full" style={{ width: "45%" }}></div>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-xl p-4 shadow-sm">
              <h3 className="font-medium text-gray-800 mb-2">{t.mostPopularProcedures}</h3>
              <ol className="space-y-2">
                {["CPR", "Choking", "Burns", "Heart Attack", "Severe Bleeding"].map((proc, i) => (
                  <li key={i} className="flex items-center gap-2 text-sm">
                    <span className="w-5 h-5 bg-primary-100 text-primary-600 rounded-full flex items-center justify-center text-xs font-bold">
                      {i + 1}
                    </span>
                    <span className="text-gray-700">{proc}</span>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        )}
      </div>

      {/* Alert Form Modal */}
      {showAlertForm && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-xl w-full max-w-sm p-4">
            <div className="flex justify-between items-center mb-4">
              <h3 className="font-bold text-lg">{t.newHealthAlert}</h3>
              <button onClick={() => setShowAlertForm(false)} className="p-1">
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="space-y-3">
              <input
                type="text"
                placeholder={t.alertTitle}
                value={newAlert.title}
                onChange={(e) => setNewAlert({ ...newAlert, title: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg"
              />
              <textarea
                placeholder={t.alertMessage}
                value={newAlert.message}
                onChange={(e) => setNewAlert({ ...newAlert, message: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                rows={3}
              />
              <button
                onClick={handleAddAlert}
                className="w-full bg-primary-500 text-white py-2 rounded-lg font-medium"
              >
                {t.sendAlert}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

// ─── BOTTOM NAVIGATION ───────────────────────────────────────────────────────
const BottomNavigation = ({ currentPage, onNavigate, userRole, onLogout, language }) => {
  const t = translations[language];
  const navItems = [
    { id: "home", icon: HeartPulse, label: "Home" },
    { id: "contacts", icon: Phone, label: "Contacts" },
    { id: "medical", icon: User, label: "Medical" },
    { id: "learning", icon: BookOpen, label: "Learn" }
  ];

  if (userRole === "admin") {
    navItems.push({ id: "admin", icon: Settings, label: "Admin" });
  }

  return (
    <div className="bg-white border-t border-gray-200 px-4 py-2">
      <div className="flex justify-around items-center">
        {navItems.map(item => (
          <button
            key={item.id}
            onClick={() => onNavigate(item.id)}
            className={`flex flex-col items-center py-2 px-3 rounded-lg ${currentPage === item.id ? "text-primary-500" : "text-gray-500"}`}
          >
            <item.icon className="w-5 h-5" />
            <span className="text-xs font-medium mt-1">{item.label}</span>
          </button>
        ))}
        <button
          onClick={onLogout}
          className="flex hidden flex-col items-center py-2 px-3 rounded-lg text-gray-500"
        >
          <LogOut className="w-5 h-5" />
          <span className="text-xs font-medium mt-1">{t.logout}</span>
        </button>
      </div>
    </div>
  );
};

// ─── MAIN APP COMPONENT ───────────────────────────────────────────────────────
export default function App() {
  const [user, setUser] = useState(null); // 'user', 'admin', or null
  const [currentPage, setCurrentPage] = useState("home");
  const [selectedProcedure, setSelectedProcedure] = useState(null);
  const [showEmergencyModal, setShowEmergencyModal] = useState(false);
  const [language, setLanguage] = useState("pt"); // Portuguese as default

  const handleLogin = (role) => {
    setUser(role);
    setCurrentPage("home");
  };

  const handleLogout = () => {
    setUser(null);
    setCurrentPage("home");
  };

  const navigateTo = (page, data = null) => {
    if (data) setSelectedProcedure(data);
    setCurrentPage(page);
  };

  const handleEmergencyCall = () => {
    setShowEmergencyModal(true);
  };

  const renderPage = () => {
    if (!user) return <LoginPage onLogin={handleLogin} language={language} setLanguage={setLanguage} />;

    const commonProps = { language, setLanguage };

    switch (currentPage) {
      case "home":
        return <EmergencyHome onNavigate={navigateTo} onEmergencyCall={handleEmergencyCall} {...commonProps} />;
      case "guide":
        return <FirstAidGuide procedureId={selectedProcedure} onBack={() => navigateTo("home")} language={language} />;
      case "contacts":
        return <EmergencyContacts onBack={() => navigateTo("home")} language={language} />;
      case "medical":
        return <MedicalInfo onBack={() => navigateTo("home")} language={language} />;
      case "learning":
        return <LearningTraining onBack={() => navigateTo("home")} language={language} />;
      case "alerts":
        return <AlertsPage onBack={() => navigateTo("home")} language={language} />;
      case "admin":
        return <AdminPanel onBack={() => navigateTo("home")} onLogout={handleLogout} {...commonProps} />;
      default:
        return <EmergencyHome onNavigate={navigateTo} onEmergencyCall={handleEmergencyCall} {...commonProps} />;
    }
  };

  const t = translations[language];

  // Mobile-first app with desktop smartphone frame
  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center">
      {/* Smartphone Frame for Desktop */}
      <div className="relative">
        {/* Desktop Frame */}
        <div className="hidden md:block">
          <div className="w-[375px] h-[700px] bg-black rounded-[40px] p-3 shadow-2xl">
            <div className="w-full h-full bg-white rounded-[30px] overflow-hidden relative flex flex-col">
              {/* Notch */}
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-24 h-6 bg-black rounded-b-xl z-10"></div>
              <div className="flex-1 pt-8 overflow-y-auto">
                {renderPage()}
              </div>
              {user && <BottomNavigation currentPage={currentPage} onNavigate={navigateTo} userRole={user} onLogout={handleLogout} language={language} />}
            </div>
          </div>
        </div>

        {/* Mobile Full Screen */}
        <div className="md:hidden w-screen h-screen flex flex-col">
          <div className="flex-1 overflow-y-auto">{renderPage()}</div>
          {user && <BottomNavigation currentPage={currentPage} onNavigate={navigateTo} userRole={user} onLogout={handleLogout} language={language} />}
        </div>
      </div>

      {/* Emergency Call Modal */}
      {showEmergencyModal && (
        <div className="fixed inset-0 bg-black/70 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-2xl w-full max-w-sm p-6 text-center">
            <div className="w-20 h-20 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Phone className="w-10 h-10 text-red-600" />
            </div>
            <h2 className="text-2xl font-bold text-gray-800 mb-2">{t.emergency}</h2>
            <p className="text-gray-600 mb-6">{t.emergencyCall}</p>
            <div className="flex gap-3">
              <button
                onClick={() => setShowEmergencyModal(false)}
                className="flex-1 py-3 bg-gray-200 text-gray-700 rounded-lg font-medium"
              >
                {t.cancel}
              </button>
              <button
                onClick={() => {
                  window.location.href = "tel:112";
                  setShowEmergencyModal(false);
                }}
                className="flex-1 py-3 bg-red-600 text-white rounded-lg font-medium"
              >
                {t.callNow}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
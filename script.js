/* ═══════════════════════════════════════════════════════════
   FINANCE JAR — CORE JAVASCRIPT ENGINE
   script.js
   Author: Branavan Loganathan (UT011651)
   Unicom TIC, Jaffna, Sri Lanka - 2026
═══════════════════════════════════════════════════════════ */

'use strict';

/* ─────────────────────────────────────────────
   1. LANGUAGE DATA ENGINE
───────────────────────────────────────────── */
const languageData = {
  en: {
    appTagline: 'Professional Financial Intelligence',
    lblLogin: 'Sign In', lblRegister: 'Create Account',
    lblUsername: 'Username', lblPassword: 'Password',
    lblRegUsername: 'Username', lblRegPassword: 'Password',
    lblUserType: 'Account Type',
    switchToRegisterText: "Don't have an account?", switchToRegister: 'Register',
    switchToLoginText: 'Already have an account?', switchToLogin: 'Sign In',
    navLblDashboard: 'Dashboard', navLblIncome: 'Income', navLblExpenses: 'Expenses',
    navLblReports: 'Reports', navLblSettings: 'Settings', navLblAbout: 'About',
    lblLogout: 'Logout',
    dashTitle: 'Financial Overview',
    kpiLblIncome: 'Monthly Income', kpiLblExpected: 'Expected Spend',
    kpiLblActual: 'Actual Spend', kpiLblBalance: 'Remaining Balance',
    lblCategoryBreakdown: 'Category Breakdown', lblOverviewChart: 'Overview Chart',
    incomeTitle: 'Income Management', lblSetIncome: 'Set Monthly Income',
    lblIncomeAmount: 'Monthly Income Amount (LKR)', lblAltCurrency1: 'Preferred Currency 1',
    lblAltCurrency2: 'Preferred Currency 2', btnSaveIncome: 'Save Income',
    lblCurrencyDisplay: 'Currency Display',
    expTitle: 'Expense Tracker', lblExpected2: 'Expected', lblActual2: 'Actual',
    reportTitle: 'Reports & Analytics', settingsTitle: 'Settings',
    lblProfileSettings: 'Profile', lblThemeSettings: 'Appearance',
    lblLanguageSettings: 'Language', lblCurrencySettings: 'Base Currency',
    lblSecuritySettings: 'Security', lblProfileName: 'Display Name',
    lblDarkMode: 'Dark Mode', lblSelectLanguage: 'Select Language',
    lblBaseCurrency: 'Base Currency', lblNewPassword: 'New Password',
    aboutTitle: 'About Finance Jar',
    footerText: 'Copyright © FinanceJar by Branavan Loganathan (UT011651). All rights reserved.',
  },
  si: {
    appTagline: 'වෘත්තීය මූල්‍ය බුද්ධිය',
    lblLogin: 'පිවිසෙන්න', lblRegister: 'ගිණුම සාදන්න',
    lblUsername: 'පරිශීලක නාමය', lblPassword: 'මුරපදය',
    lblRegUsername: 'පරිශීලක නාමය', lblRegPassword: 'මුරපදය',
    lblUserType: 'ගිණුම් වර්ගය',
    switchToRegisterText: 'ගිණුමක් නැද්ද?', switchToRegister: 'ලියාපදිංචි වන්න',
    switchToLoginText: 'දැනටමත් ගිණුමක් තිබේද?', switchToLogin: 'පිවිසෙන්න',
    navLblDashboard: 'උපකරණ පුවරුව', navLblIncome: 'ආදායම', navLblExpenses: 'වියදම්',
    navLblReports: 'වාර්තා', navLblSettings: 'සැකසීම්', navLblAbout: 'ගැන',
    lblLogout: 'ඉවත් වන්න',
    dashTitle: 'මූල්‍ය දළ විශ්ලේෂණය',
    kpiLblIncome: 'මාසික ආදායම', kpiLblExpected: 'අපේක්ෂිත වියදම',
    kpiLblActual: 'සැබෑ වියදම', kpiLblBalance: 'ඉතිරි ශේෂය',
    lblCategoryBreakdown: 'කාණ්ඩ විශ්ලේෂණය', lblOverviewChart: 'දළ සිතුවම',
    incomeTitle: 'ආදායම් කළමනාකරණය', lblSetIncome: 'මාසික ආදායම සකසන්න',
    lblIncomeAmount: 'මාසික ආදායම (රුපියල්)', lblAltCurrency1: 'ප්‍රිය මුදල් 1',
    lblAltCurrency2: 'ප්‍රිය මුදල් 2', btnSaveIncome: 'ආදායම සුරකින්න',
    lblCurrencyDisplay: 'මුදල් ප්‍රදර්ශනය',
    expTitle: 'වියදම් සොයාගැනීම', lblExpected2: 'අපේක්ෂිත', lblActual2: 'සැබෑ',
    reportTitle: 'වාර්තා සහ විශ්ලේෂණ', settingsTitle: 'සැකසීම්',
    lblProfileSettings: 'පැතිකඩ', lblThemeSettings: 'පෙනුම',
    lblLanguageSettings: 'භාෂාව', lblCurrencySettings: 'මූල මුදල',
    lblSecuritySettings: 'ආරක්ෂාව', lblProfileName: 'ප්‍රදර්ශන නාමය',
    lblDarkMode: 'අඳුරු ආකාරය', lblSelectLanguage: 'භාෂාව තෝරන්න',
    lblBaseCurrency: 'මූල මුදල', lblNewPassword: 'නව මුරපදය',
    aboutTitle: 'Finance Jar ගැන',
    footerText: 'හිමිකම © FinanceJar — Branavan Loganathan (UT011651). සියලු හිමිකම් ආරක්ෂිතයි.',
  },
  ta: {
    appTagline: 'தொழில்முறை நிதி நுண்ணறிவு',
    lblLogin: 'உள்நுழைக', lblRegister: 'கணக்கு உருவாக்கு',
    lblUsername: 'பயனர் பெயர்', lblPassword: 'கடவுச்சொல்',
    lblRegUsername: 'பயனர் பெயர்', lblRegPassword: 'கடவுச்சொல்',
    lblUserType: 'கணக்கு வகை',
    switchToRegisterText: 'கணக்கு இல்லையா?', switchToRegister: 'பதிவு செய்யுங்கள்',
    switchToLoginText: 'ஏற்கனவே கணக்கு உள்ளதா?', switchToLogin: 'உள்நுழைக',
    navLblDashboard: 'டாஷ்போர்டு', navLblIncome: 'வருமானம்', navLblExpenses: 'செலவுகள்',
    navLblReports: 'அறிக்கைகள்', navLblSettings: 'அமைப்புகள்', navLblAbout: 'பற்றி',
    lblLogout: 'வெளியேறு',
    dashTitle: 'நிதி கண்ணோட்டம்',
    kpiLblIncome: 'மாத வருமானம்', kpiLblExpected: 'எதிர்பார்த்த செலவு',
    kpiLblActual: 'உண்மையான செலவு', kpiLblBalance: 'மீதமுள்ள இருப்பு',
    lblCategoryBreakdown: 'வகை விவரம்', lblOverviewChart: 'மேலோட்ட விளக்கப்படம்',
    incomeTitle: 'வருமான மேலாண்மை', lblSetIncome: 'மாத வருமானம் அமைக்கவும்',
    lblIncomeAmount: 'மாத வருமான தொகை (ரூபாய்)', lblAltCurrency1: 'விருப்பமான நாணயம் 1',
    lblAltCurrency2: 'விருப்பமான நாணயம் 2', btnSaveIncome: 'வருமானம் சேமி',
    lblCurrencyDisplay: 'நாணய காட்சி',
    expTitle: 'செலவு கண்காணிப்பு', lblExpected2: 'எதிர்பார்க்கப்பட்டது', lblActual2: 'உண்மையானது',
    reportTitle: 'அறிக்கைகள் மற்றும் பகுப்பாய்வு', settingsTitle: 'அமைப்புகள்',
    lblProfileSettings: 'சுயவிவரம்', lblThemeSettings: 'தோற்றம்',
    lblLanguageSettings: 'மொழி', lblCurrencySettings: 'அடிப்படை நாணயம்',
    lblSecuritySettings: 'பாதுகாப்பு', lblProfileName: 'காட்சி பெயர்',
    lblDarkMode: 'இருண்ட பயன்முறை', lblSelectLanguage: 'மொழியை தேர்ந்தெடுக்கவும்',
    lblBaseCurrency: 'அடிப்படை நாணயம்', lblNewPassword: 'புதிய கடவுச்சொல்',
    aboutTitle: 'Finance Jar பற்றி',
    footerText: 'பதிப்புரிமை © FinanceJar — Branavan Loganathan (UT011651). அனைத்து உரிமைகளும் பாதுகாக்கப்பட்டவை.',
  },
  fr: {
    appTagline: 'Intelligence Financière Professionnelle',
    lblLogin: 'Se Connecter', lblRegister: 'Créer un Compte',
    lblUsername: 'Nom d\'utilisateur', lblPassword: 'Mot de passe',
    lblRegUsername: 'Nom d\'utilisateur', lblRegPassword: 'Mot de passe',
    lblUserType: 'Type de Compte',
    switchToRegisterText: 'Pas de compte?', switchToRegister: 'S\'inscrire',
    switchToLoginText: 'Déjà un compte?', switchToLogin: 'Se Connecter',
    navLblDashboard: 'Tableau de Bord', navLblIncome: 'Revenus', navLblExpenses: 'Dépenses',
    navLblReports: 'Rapports', navLblSettings: 'Paramètres', navLblAbout: 'À Propos',
    lblLogout: 'Déconnexion',
    dashTitle: 'Aperçu Financier',
    kpiLblIncome: 'Revenu Mensuel', kpiLblExpected: 'Dépense Prévue',
    kpiLblActual: 'Dépense Réelle', kpiLblBalance: 'Solde Restant',
    lblCategoryBreakdown: 'Répartition par Catégorie', lblOverviewChart: 'Graphique',
    incomeTitle: 'Gestion des Revenus', lblSetIncome: 'Définir le Revenu Mensuel',
    lblIncomeAmount: 'Montant du Revenu Mensuel (LKR)', lblAltCurrency1: 'Devise Préférée 1',
    lblAltCurrency2: 'Devise Préférée 2', btnSaveIncome: 'Enregistrer',
    lblCurrencyDisplay: 'Affichage Devise',
    expTitle: 'Suivi des Dépenses', lblExpected2: 'Prévu', lblActual2: 'Réel',
    reportTitle: 'Rapports & Analyses', settingsTitle: 'Paramètres',
    lblProfileSettings: 'Profil', lblThemeSettings: 'Apparence',
    lblLanguageSettings: 'Langue', lblCurrencySettings: 'Devise de Base',
    lblSecuritySettings: 'Sécurité', lblProfileName: 'Nom Affiché',
    lblDarkMode: 'Mode Sombre', lblSelectLanguage: 'Sélectionner la Langue',
    lblBaseCurrency: 'Devise de Base', lblNewPassword: 'Nouveau Mot de passe',
    aboutTitle: 'À Propos de Finance Jar',
    footerText: 'Copyright © FinanceJar par Branavan Loganathan (UT011651). Tous droits réservés.',
  },
  de: { appTagline: 'Professionelle Finanzintelligenz', lblLogin: 'Anmelden', lblRegister: 'Konto Erstellen', lblUsername: 'Benutzername', lblPassword: 'Passwort', lblRegUsername: 'Benutzername', lblRegPassword: 'Passwort', lblUserType: 'Kontotyp', switchToRegisterText: 'Kein Konto?', switchToRegister: 'Registrieren', switchToLoginText: 'Bereits ein Konto?', switchToLogin: 'Anmelden', navLblDashboard: 'Dashboard', navLblIncome: 'Einkommen', navLblExpenses: 'Ausgaben', navLblReports: 'Berichte', navLblSettings: 'Einstellungen', navLblAbout: 'Über', lblLogout: 'Abmelden', dashTitle: 'Finanzübersicht', kpiLblIncome: 'Monatliches Einkommen', kpiLblExpected: 'Erwartete Ausgaben', kpiLblActual: 'Tatsächliche Ausgaben', kpiLblBalance: 'Verbleibendes Guthaben', lblCategoryBreakdown: 'Kategorieübersicht', lblOverviewChart: 'Übersichtsdiagramm', incomeTitle: 'Einkommensverwaltung', lblSetIncome: 'Monatliches Einkommen festlegen', lblIncomeAmount: 'Monatliches Einkommen (LKR)', lblAltCurrency1: 'Bevorzugte Währung 1', lblAltCurrency2: 'Bevorzugte Währung 2', btnSaveIncome: 'Einkommen Speichern', lblCurrencyDisplay: 'Währungsanzeige', expTitle: 'Ausgaben Tracker', lblExpected2: 'Erwartet', lblActual2: 'Tatsächlich', reportTitle: 'Berichte & Analysen', settingsTitle: 'Einstellungen', lblProfileSettings: 'Profil', lblThemeSettings: 'Erscheinungsbild', lblLanguageSettings: 'Sprache', lblCurrencySettings: 'Basiswährung', lblSecuritySettings: 'Sicherheit', lblProfileName: 'Anzeigename', lblDarkMode: 'Dunkelmodus', lblSelectLanguage: 'Sprache Auswählen', lblBaseCurrency: 'Basiswährung', lblNewPassword: 'Neues Passwort', aboutTitle: 'Über Finance Jar', footerText: 'Copyright © FinanceJar von Branavan Loganathan (UT011651). Alle Rechte vorbehalten.' },
  zh: { appTagline: '专业财务智能系统', lblLogin: '登录', lblRegister: '创建账户', lblUsername: '用户名', lblPassword: '密码', lblRegUsername: '用户名', lblRegPassword: '密码', lblUserType: '账户类型', switchToRegisterText: '没有账户?', switchToRegister: '注册', switchToLoginText: '已有账户?', switchToLogin: '登录', navLblDashboard: '仪表板', navLblIncome: '收入', navLblExpenses: '支出', navLblReports: '报告', navLblSettings: '设置', navLblAbout: '关于', lblLogout: '退出', dashTitle: '财务概览', kpiLblIncome: '月收入', kpiLblExpected: '预期支出', kpiLblActual: '实际支出', kpiLblBalance: '剩余余额', lblCategoryBreakdown: '类别明细', lblOverviewChart: '概览图表', incomeTitle: '收入管理', lblSetIncome: '设置月收入', lblIncomeAmount: '月收入金额 (LKR)', lblAltCurrency1: '首选货币 1', lblAltCurrency2: '首选货币 2', btnSaveIncome: '保存收入', lblCurrencyDisplay: '货币显示', expTitle: '支出跟踪器', lblExpected2: '预期', lblActual2: '实际', reportTitle: '报告与分析', settingsTitle: '设置', lblProfileSettings: '个人资料', lblThemeSettings: '外观', lblLanguageSettings: '语言', lblCurrencySettings: '基础货币', lblSecuritySettings: '安全', lblProfileName: '显示名称', lblDarkMode: '深色模式', lblSelectLanguage: '选择语言', lblBaseCurrency: '基础货币', lblNewPassword: '新密码', aboutTitle: '关于 Finance Jar', footerText: '版权所有 © FinanceJar — Branavan Loganathan (UT011651). 保留所有权利.' },
  ja: { appTagline: 'プロフェッショナル財務インテリジェンス', lblLogin: 'ログイン', lblRegister: 'アカウント作成', lblUsername: 'ユーザー名', lblPassword: 'パスワード', lblRegUsername: 'ユーザー名', lblRegPassword: 'パスワード', lblUserType: 'アカウントの種類', switchToRegisterText: 'アカウントがありませんか?', switchToRegister: '登録', switchToLoginText: 'すでにアカウントがありますか?', switchToLogin: 'ログイン', navLblDashboard: 'ダッシュボード', navLblIncome: '収入', navLblExpenses: '支出', navLblReports: 'レポート', navLblSettings: '設定', navLblAbout: '概要', lblLogout: 'ログアウト', dashTitle: '財務概要', kpiLblIncome: '月収', kpiLblExpected: '予定支出', kpiLblActual: '実際の支出', kpiLblBalance: '残高', lblCategoryBreakdown: 'カテゴリ内訳', lblOverviewChart: '概要チャート', incomeTitle: '収入管理', lblSetIncome: '月収を設定', lblIncomeAmount: '月収金額 (LKR)', lblAltCurrency1: '希望通貨 1', lblAltCurrency2: '希望通貨 2', btnSaveIncome: '収入を保存', lblCurrencyDisplay: '通貨表示', expTitle: '支出トラッカー', lblExpected2: '予定', lblActual2: '実際', reportTitle: 'レポート & 分析', settingsTitle: '設定', lblProfileSettings: 'プロフィール', lblThemeSettings: '外観', lblLanguageSettings: '言語', lblCurrencySettings: '基本通貨', lblSecuritySettings: 'セキュリティ', lblProfileName: '表示名', lblDarkMode: 'ダークモード', lblSelectLanguage: '言語を選択', lblBaseCurrency: '基本通貨', lblNewPassword: '新しいパスワード', aboutTitle: 'Finance Jar について', footerText: '著作権 © FinanceJar — Branavan Loganathan (UT011651). 全著作権所有.' },
  ar: { appTagline: 'ذكاء مالي احترافي', lblLogin: 'تسجيل الدخول', lblRegister: 'إنشاء حساب', lblUsername: 'اسم المستخدم', lblPassword: 'كلمة المرور', lblRegUsername: 'اسم المستخدم', lblRegPassword: 'كلمة المرور', lblUserType: 'نوع الحساب', switchToRegisterText: 'ليس لديك حساب؟', switchToRegister: 'تسجيل', switchToLoginText: 'لديك حساب بالفعل؟', switchToLogin: 'تسجيل الدخول', navLblDashboard: 'لوحة التحكم', navLblIncome: 'الدخل', navLblExpenses: 'المصروفات', navLblReports: 'التقارير', navLblSettings: 'الإعدادات', navLblAbout: 'حول', lblLogout: 'تسجيل الخروج', dashTitle: 'النظرة المالية العامة', kpiLblIncome: 'الدخل الشهري', kpiLblExpected: 'الإنفاق المتوقع', kpiLblActual: 'الإنفاق الفعلي', kpiLblBalance: 'الرصيد المتبقي', lblCategoryBreakdown: 'تفصيل الفئات', lblOverviewChart: 'مخطط النظرة العامة', incomeTitle: 'إدارة الدخل', lblSetIncome: 'تعيين الدخل الشهري', lblIncomeAmount: 'مبلغ الدخل الشهري (LKR)', lblAltCurrency1: 'العملة المفضلة 1', lblAltCurrency2: 'العملة المفضلة 2', btnSaveIncome: 'حفظ الدخل', lblCurrencyDisplay: 'عرض العملة', expTitle: 'تتبع المصروفات', lblExpected2: 'متوقع', lblActual2: 'فعلي', reportTitle: 'التقارير والتحليلات', settingsTitle: 'الإعدادات', lblProfileSettings: 'الملف الشخصي', lblThemeSettings: 'المظهر', lblLanguageSettings: 'اللغة', lblCurrencySettings: 'العملة الأساسية', lblSecuritySettings: 'الأمان', lblProfileName: 'اسم العرض', lblDarkMode: 'الوضع الداكن', lblSelectLanguage: 'اختر اللغة', lblBaseCurrency: 'العملة الأساسية', lblNewPassword: 'كلمة المرور الجديدة', aboutTitle: 'حول Finance Jar', footerText: 'حقوق النشر © FinanceJar — Branavan Loganathan (UT011651). جميع الحقوق محفوظة.' },
};

/* ─────────────────────────────────────────────
   2. EXPENDITURE STRUCTURE ENGINE
───────────────────────────────────────────── */
const userTypeStructures = {
  individual: [
    { id: 'necessities',      label: 'Necessities',          pct: 55, color: '#1a56db', subItems: ['Housing/Rent', 'Utilities', 'Food & Groceries', 'Transport', 'Health/Medical', 'Insurance', 'Other (Specify)'] },
    { id: 'longTermSavings',  label: 'Long Term Savings',    pct: 10, color: '#0a7a4b', subItems: ['Bank Savings', 'Fixed Deposit', 'Investments', 'Retirement Fund', 'Other (Specify)'] },
    { id: 'education',        label: 'Education',            pct: 10, color: '#b45309', subItems: ['Tuition Fees', 'Books & Materials', 'Online Courses', 'Training', 'Other (Specify)'] },
    { id: 'financialFreedom', label: 'Financial Freedom',    pct: 10, color: '#7c3aed', subItems: ['Stocks/Shares', 'Real Estate', 'Business Fund', 'Crypto Assets', 'Other (Specify)'] },
    { id: 'personalSpending', label: 'Personal Spending',    pct: 10, color: '#0e7490', subItems: ['Entertainment', 'Clothing', 'Dining Out', 'Hobbies', 'Subscriptions', 'Other (Specify)'] },
    { id: 'giving',           label: 'Giving / Charity',     pct:  5, color: '#be185d', subItems: ['Donations', 'Family Support', 'Community', 'Religious', 'Other (Specify)'] },
  ],
  family: [
    { id: 'necessities',      label: 'Household Necessities', pct: 45, color: '#1a56db', subItems: ['Housing/Rent', 'Utilities', 'Food & Groceries', 'Transport', 'Other (Specify)'] },
    { id: 'familyMedical',    label: 'Medical & Insurance',   pct: 10, color: '#0e7490', subItems: ['Health Insurance', 'Medicines', 'Doctor Visits', 'Family Insurance', 'Other (Specify)'] },
    { id: 'childrenEdu',      label: 'Children Education',    pct: 15, color: '#b45309', subItems: ['School Fees', 'Uniforms', 'Books', 'Tuition', 'Activities', 'Other (Specify)'] },
    { id: 'sharedSavings',    label: 'Shared Savings',        pct: 10, color: '#0a7a4b', subItems: ['Joint Savings', 'Emergency Fund', 'Fixed Deposit', 'Other (Specify)'] },
    { id: 'financialFreedom', label: 'Financial Freedom',     pct: 10, color: '#7c3aed', subItems: ['Investments', 'Real Estate', 'Business', 'Other (Specify)'] },
    { id: 'personalSpending', label: 'Personal Spending',     pct:  5, color: '#ea580c', subItems: ['Entertainment', 'Clothing', 'Dining', 'Other (Specify)'] },
    { id: 'giving',           label: 'Giving / Charity',      pct:  5, color: '#be185d', subItems: ['Donations', 'Family Support', 'Community', 'Other (Specify)'] },
  ],
  organization: [
    { id: 'operatingExpenses',    label: 'Operating Expenses',    pct: 50, color: '#1a56db', subItems: ['Salaries', 'Rent & Utilities', 'Office Supplies', 'IT Infrastructure', 'Maintenance', 'Other (Specify)'] },
    { id: 'financialInvestments', label: 'Financial Investments', pct: 10, color: '#0a7a4b', subItems: ['Equipment', 'Technology', 'Business Expansion', 'Other (Specify)'] },
    { id: 'emergencyReserve',     label: 'Emergency Reserve',     pct: 10, color: '#b45309', subItems: ['Cash Reserve', 'Credit Line', 'Risk Fund', 'Other (Specify)'] },
    { id: 'employeeDevelopment',  label: 'Employee Development',  pct: 10, color: '#7c3aed', subItems: ['Training', 'Workshops', 'Certifications', 'Welfare', 'Other (Specify)'] },
    { id: 'marketingRnD',         label: 'Marketing & R&D',       pct: 10, color: '#0e7490', subItems: ['Marketing', 'Advertising', 'Research', 'Product Development', 'Other (Specify)'] },
    { id: 'csrDonations',         label: 'CSR & Donations',       pct: 10, color: '#be185d', subItems: ['Community Projects', 'Sponsorship', 'Charitable Donations', 'Environmental', 'Other (Specify)'] },
  ]
};

/* ─────────────────────────────────────────────
   3. CURRENCY ENGINE
───────────────────────────────────────────── */
const currencyList = [
  { code: 'LKR', name: 'Sri Lankan Rupee', rate: 1 },
  { code: 'USD', name: 'US Dollar', rate: 0.003125 },
  { code: 'EUR', name: 'Euro', rate: 0.002887 },
  { code: 'GBP', name: 'British Pound', rate: 0.002475 },
  { code: 'INR', name: 'Indian Rupee', rate: 0.2593 },
  { code: 'AUD', name: 'Australian Dollar', rate: 0.004782 },
  { code: 'CAD', name: 'Canadian Dollar', rate: 0.004269 },
  { code: 'SGD', name: 'Singapore Dollar', rate: 0.004194 },
  { code: 'JPY', name: 'Japanese Yen', rate: 0.4688 },
  { code: 'CNY', name: 'Chinese Yuan', rate: 0.02268 },
  { code: 'AED', name: 'UAE Dirham', rate: 0.01147 },
  { code: 'SAR', name: 'Saudi Riyal', rate: 0.01172 },
  { code: 'MYR', name: 'Malaysian Ringgit', rate: 0.01399 },
  { code: 'CHF', name: 'Swiss Franc', rate: 0.002793 },
  { code: 'HKD', name: 'Hong Kong Dollar', rate: 0.02441 },
  { code: 'NZD', name: 'New Zealand Dollar', rate: 0.005208 },
  { code: 'SEK', name: 'Swedish Krona', rate: 0.03229 },
  { code: 'NOK', name: 'Norwegian Krone', rate: 0.03325 },
  { code: 'DKK', name: 'Danish Krone', rate: 0.02153 },
  { code: 'KWD', name: 'Kuwaiti Dinar', rate: 0.000959 },
  { code: 'BHD', name: 'Bahraini Dinar', rate: 0.001178 },
  { code: 'THB', name: 'Thai Baht', rate: 0.1063 },
  { code: 'IDR', name: 'Indonesian Rupiah', rate: 51.04 },
  { code: 'PKR', name: 'Pakistani Rupee', rate: 0.8681 },
  { code: 'BDT', name: 'Bangladeshi Taka', rate: 0.3434 },
  { code: 'ZAR', name: 'South African Rand', rate: 0.05674 },
  { code: 'BRL', name: 'Brazilian Real', rate: 0.01823 },
  { code: 'MXN', name: 'Mexican Peso', rate: 0.0625 },
  { code: 'TRY', name: 'Turkish Lira', rate: 0.1087 },
  { code: 'RUB', name: 'Russian Ruble', rate: 0.2857 },
];

function convertCurrency(amountLKR, targetCode) {
  const found = currencyList.find(c => c.code === targetCode);
  return found ? amountLKR * found.rate : amountLKR;
}

function formatCurrency(amount, code) {
  const symbols = { LKR: 'Rs.', USD: '$', EUR: '€', GBP: '£', INR: '₹', JPY: '¥', CNY: '¥', AUD: 'A$', CAD: 'C$', CHF: 'Fr', AED: 'د.إ', SAR: '﷼' };
  const sym = symbols[code] || code + ' ';
  return sym + parseFloat(amount).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

/* ─────────────────────────────────────────────
   4. LOCAL STORAGE MANAGER
───────────────────────────────────────────── */
const storageManager = {
  get(key) { try { return JSON.parse(localStorage.getItem(key)); } catch { return null; } },
  set(key, value) { localStorage.setItem(key, JSON.stringify(value)); },
  remove(key) { localStorage.removeItem(key); },
  getUserAccounts() { return this.get('fj_accounts') || {}; },
  saveUserAccounts(accounts) { this.set('fj_accounts', accounts); },
  getSession() { return this.get('fj_session'); },
  setSession(username) { this.set('fj_session', { username, loginTime: Date.now() }); },
  clearSession() { this.remove('fj_session'); },
  getUserData(username) { return this.get('fj_data_' + username) || {}; },
  setUserData(username, data) { this.set('fj_data_' + username, data); },
};

/* ─────────────────────────────────────────────
   5. AUTH MANAGER
───────────────────────────────────────────── */
const authManager = {
  currentUser: null,

  init() {
  const session = storageManager.getSession();
  if (session) {
    const normalizedUsername = (session.username || '').trim().toLowerCase();
    const accounts = storageManager.getUserAccounts();
    if (accounts[normalizedUsername]) {
      this.currentUser = accounts[normalizedUsername];
      return true;
    }
  }
  return false;
  },

  login(username, password) {
    const normalizedUsername = username.trim().toLowerCase();
    const accounts = storageManager.getUserAccounts();
    if (!accounts[normalizedUsername]) return { ok: false, msg: 'Account not found.' };
    if (accounts[normalizedUsername].password !== password) return { ok: false, msg: 'Incorrect password.' };
    this.currentUser = accounts[normalizedUsername];
    storageManager.setSession(normalizedUsername);
    return { ok: true };
  },

  register(username, password, userType) {
    const normalizedUsername = username.trim().toLowerCase();
    if (!normalizedUsername || normalizedUsername.length < 3) return { ok: false, msg: 'Username must be at least 3 characters.' };
    if (!password || password.length < 4) return { ok: false, msg: 'Password must be at least 4 characters.' };
    const accounts = storageManager.getUserAccounts();
    if (accounts[normalizedUsername]) return { ok: false, msg: 'Username already taken.' };
    const newUser = { username: normalizedUsername, password, userType, displayName: username.trim(), createdAt: Date.now() };
    accounts[normalizedUsername] = newUser;
    storageManager.saveUserAccounts(accounts);
    this.currentUser = newUser;
    storageManager.setSession(normalizedUsername);
    return { ok: true };
  },

  logout() {
    this.currentUser = null;
    storageManager.clearSession();
  }
};

/* ─────────────────────────────────────────────
   6. USER DATA MANAGER
───────────────────────────────────────────── */
const dataManager = {
  getDefault(username, userType) {
    return {
      username,
      income: 0,
      altCurrency1: 'USD',
      altCurrency2: 'INR',
      baseCurrency: 'LKR',
      transactions: [],
      settings: { theme: 'light', language: 'en' },
    };
  },

  loadData() {
    const u = authManager.currentUser;
    let data = storageManager.getUserData(u.username);
    if (!data || typeof data !== 'object') {
      // Only create default data if truly nothing exists — never overwrite
      data = this.getDefault(u.username, u.userType);
      storageManager.setUserData(u.username, data);
    }
    // Safely patch any missing fields without wiping existing data
    if (!data.transactions)  data.transactions  = [];
    if (!data.settings)      data.settings      = { theme: 'light', language: 'en' };
    if (!data.altCurrency1)  data.altCurrency1  = 'USD';
    if (!data.altCurrency2)  data.altCurrency2  = 'INR';
    if (!data.baseCurrency)  data.baseCurrency  = 'LKR';
    return data;
    },

  saveData(data) {
    storageManager.setUserData(authManager.currentUser.username, data);
  },

  getCategories() {
    return userTypeStructures[authManager.currentUser.userType] || userTypeStructures.individual;
  },

  getCurrentMonthKey() {
    const now = new Date();
    return now.getFullYear() + '-' + String(now.getMonth() + 1).padStart(2, '0');
  },

  getMonthTransactions(data, monthKey) {
    return (data.transactions || []).filter(t => t.monthKey === monthKey);
  },

  getActualByCategory(data, monthKey) {
    const txns = this.getMonthTransactions(data, monthKey);
    const result = {};
    txns.forEach(t => {
      result[t.categoryId] = (result[t.categoryId] || 0) + parseFloat(t.amount || 0);
    });
    return result;
  },

  addTransaction(data, txn) {
    txn.id = 'txn_' + Date.now() + '_' + Math.random().toString(36).slice(2, 7);
    txn.monthKey = this.getCurrentMonthKey();
    data.transactions = data.transactions || [];
    data.transactions.push(txn);
    return txn;
  },

  updateTransaction(data, id, updates) {
    const idx = data.transactions.findIndex(t => t.id === id);
    if (idx !== -1) Object.assign(data.transactions[idx], updates);
  },

  deleteTransaction(data, id) {
    data.transactions = data.transactions.filter(t => t.id !== id);
  },
};

/* ─────────────────────────────────────────────
   7. CANVAS CHART ENGINE
───────────────────────────────────────────── */
const chartEngine = {
  drawPieChart(canvasId, segments, hoveredIndex) {
    const canvas = document.getElementById(canvasId);
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const w = canvas.width;
    const h = canvas.height;
    const cx = w / 2;
    const cy = h / 2;
    const radius = Math.min(w, h) / 2 - 10;

    ctx.clearRect(0, 0, w, h);

    const total = segments.reduce((s, seg) => s + (seg.value || 0), 0);
    if (total === 0) {
      ctx.fillStyle = '#dde1ea';
      ctx.beginPath();
      ctx.arc(cx, cy, radius, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#8a95a3';
      ctx.font = '11px Segoe UI';
      ctx.textAlign = 'center';
      ctx.fillText('No data', cx, cy + 4);
      return;
    }

    let startAngle = -Math.PI / 2;
    segments.forEach((seg, i) => {
      const sliceAngle = (seg.value / total) * Math.PI * 2;
      const isHovered = hoveredIndex === i;
      const hoverOffset = isHovered ? 8 : 0;
      const midAngle = startAngle + sliceAngle / 2;
      const offsetX = Math.cos(midAngle) * hoverOffset;
      const offsetY = Math.sin(midAngle) * hoverOffset;

      ctx.beginPath();
      ctx.moveTo(cx + offsetX, cy + offsetY);
      ctx.arc(cx + offsetX, cy + offsetY, radius + (isHovered ? 4 : 0), startAngle, startAngle + sliceAngle);
      ctx.closePath();
      ctx.fillStyle = seg.color || '#ccc';
      ctx.fill();
      ctx.strokeStyle = '#fff';
      ctx.lineWidth = 2;
      ctx.stroke();

      startAngle += sliceAngle;
    });

    /* Inner circle */
    ctx.beginPath();
    ctx.arc(cx, cy, radius * 0.55, 0, Math.PI * 2);
    ctx.fillStyle = getComputedStyle(document.documentElement).getPropertyValue('--color-surface').trim() || '#fff';
    ctx.fill();
  },

  attachHover(canvasId, segments, legendId) {
    const canvas = document.getElementById(canvasId);
    if (!canvas) return;
    let hoveredIndex = -1;

    const getSegmentAtAngle = (mx, my) => {
      const rect = canvas.getBoundingClientRect();
      const x = mx - rect.left - canvas.width / 2;
      const y = my - rect.top - canvas.height / 2;
      const angle = Math.atan2(y, x);
      const dist = Math.sqrt(x * x + y * y);
      const radius = Math.min(canvas.width, canvas.height) / 2 - 10;
      if (dist > radius || dist < radius * 0.55) return -1;

      const total = segments.reduce((s, seg) => s + (seg.value || 0), 0);
      if (total === 0) return -1;
      let startAngle = -Math.PI / 2;
      for (let i = 0; i < segments.length; i++) {
        const sliceAngle = (segments[i].value / total) * Math.PI * 2;
        let a = angle;
        if (a < startAngle) a += Math.PI * 2;
        if (a >= startAngle && a < startAngle + sliceAngle) return i;
        startAngle += sliceAngle;
      }
      return -1;
    };

    canvas.addEventListener('mousemove', e => {
      const idx = getSegmentAtAngle(e.clientX, e.clientY);
      if (idx !== hoveredIndex) {
        hoveredIndex = idx;
        this.drawPieChart(canvasId, segments, hoveredIndex);
        if (legendId) this.updateLegendHighlight(legendId, hoveredIndex);
      }
    });

    canvas.addEventListener('mouseleave', () => {
      hoveredIndex = -1;
      this.drawPieChart(canvasId, segments, -1);
      if (legendId) this.updateLegendHighlight(legendId, -1);
    });
  },

  updateLegendHighlight(legendId, activeIdx) {
    const legend = document.getElementById(legendId);
    if (!legend) return;
    legend.querySelectorAll('.legend-item').forEach((item, i) => {
      item.style.opacity = activeIdx === -1 || activeIdx === i ? '1' : '0.4';
    });
  },

  buildLegendHtml(segments) {
    const total = segments.reduce((s, seg) => s + (seg.value || 0), 0);
    return segments.map((seg, i) => {
      const pct = total > 0 ? ((seg.value / total) * 100).toFixed(1) : '0.0';
      return `<div class="legend-item">
        <div class="legend-dot" style="background:${seg.color}"></div>
        <span class="legend-label">${seg.label}</span>
        <span class="legend-pct">${pct}%</span>
      </div>`;
    }).join('');
  }
};

/* ─────────────────────────────────────────────
   8. RENDERER — DASHBOARD
───────────────────────────────────────────── */
function renderDashboard() {
  const data = dataManager.loadData();
  const categories = dataManager.getCategories();
  const monthKey = dataManager.getCurrentMonthKey();
  const actualByCategory = dataManager.getActualByCategory(data, monthKey);
  const income = parseFloat(data.income || 0);

  /* Month label */
  const now = new Date();
  const monthNames = ['January','February','March','April','May','June','July','August','September','October','November','December'];
  const el = id => document.getElementById(id);
  el('dashMonthLabel').textContent = monthNames[now.getMonth()] + ' ' + now.getFullYear();

  /* KPI: Income */
  el('kpiIncome').textContent = formatCurrency(income, 'LKR');
  const altAmt1 = convertCurrency(income, data.altCurrency1 || 'USD');
  el('kpiIncomeAlt').textContent = formatCurrency(altAmt1, data.altCurrency1 || 'USD');

  /* KPI: Expected */
  const totalExpected = income; /* 100% allocation */
  el('kpiExpected').textContent = formatCurrency(totalExpected, 'LKR');
  el('kpiExpectedPct').textContent = '100% of income allocated';

  /* KPI: Actual */
  const totalActual = Object.values(actualByCategory).reduce((s, v) => s + v, 0);
  el('kpiActual').textContent = formatCurrency(totalActual, 'LKR');
  const actualPct = income > 0 ? ((totalActual / income) * 100).toFixed(1) : '0.0';
  el('kpiActualPct').textContent = actualPct + '% spent';

  /* KPI: Balance */
  const balance = income - totalActual;
  el('kpiBalance').textContent = formatCurrency(balance, 'LKR');
  const balPct = income > 0 ? ((balance / income) * 100).toFixed(1) : '0.0';
  el('kpiBalancePct').textContent = balPct + '% remaining';

  /* Category Breakdown Table */
  let tableHtml = `<div class="category-row category-row-header">
    <div>Category</div><div>Progress</div><div>Actual</div><div>Expected</div><div>Status</div>
  </div>`;

  const chartSegments = [];

  categories.forEach(cat => {
    const expectedAmt = (cat.pct / 100) * income;
    const actualAmt   = actualByCategory[cat.id] || 0;
    const pct         = expectedAmt > 0 ? Math.min((actualAmt / expectedAmt) * 100, 100) : 0;
    const overBudget  = actualAmt > expectedAmt && expectedAmt > 0;
    const nearLimit   = !overBudget && pct >= 80 && expectedAmt > 0;

    let statusClass = 'status-none';
    let statusText  = 'No Data';
    if (actualAmt > 0) {
      if (overBudget) { statusClass = 'status-over'; statusText = 'Over'; }
      else if (nearLimit) { statusClass = 'status-warn'; statusText = 'Near'; }
      else { statusClass = 'status-ok'; statusText = 'OK'; }
    }

    tableHtml += `<div class="category-row">
      <div class="cat-name">
        <div class="cat-dot" style="background:${cat.color}"></div>
        ${cat.label}
      </div>
      <div class="progress-bar-wrap">
        <div class="progress-bar-fill" style="width:${pct}%;background:${cat.color}"></div>
      </div>
      <div class="cat-amount">${formatCurrency(actualAmt, 'LKR')}</div>
      <div class="cat-expected">${formatCurrency(expectedAmt, 'LKR')}</div>
      <div><span class="status-badge ${statusClass}">${statusText}</span></div>
    </div>`;

    chartSegments.push({ label: cat.label, value: actualAmt > 0 ? actualAmt : expectedAmt, color: cat.color });
  });

  el('categoryBreakdownTable').innerHTML = tableHtml;

  /* Overview Pie Chart */
  chartEngine.drawPieChart('overviewChart', chartSegments, -1);
  el('overviewLegend').innerHTML = chartEngine.buildLegendHtml(chartSegments);
  chartEngine.attachHover('overviewChart', chartSegments, 'overviewLegend');
}

/* ─────────────────────────────────────────────
   9. RENDERER — INCOME
───────────────────────────────────────────── */
function renderIncome() {
  const data = dataManager.loadData();
  const income = parseFloat(data.income || 0);

  document.getElementById('incomeAmount').value = income || '';
  populateCurrencySelects();

  const sel1 = document.getElementById('altCurrency1');
  const sel2 = document.getElementById('altCurrency2');
  if (sel1) sel1.value = data.altCurrency1 || 'USD';
  if (sel2) sel2.value = data.altCurrency2 || 'INR';

  renderIncomeSummary(data, income);
  renderCurrencyDisplay(data, income);
}

function renderIncomeSummary(data, income) {
  const categories = dataManager.getCategories();
  let html = categories.map(cat => {
    const amt = (cat.pct / 100) * income;
    return `<div class="income-summary-row">
      <span class="income-summary-label"><span style="color:${cat.color};font-weight:700">${cat.pct}%</span> ${cat.label}</span>
      <span class="income-summary-value">${formatCurrency(amt, 'LKR')}</span>
    </div>`;
  }).join('');
  document.getElementById('incomeSummaryBlock').innerHTML = html;
}

function renderCurrencyDisplay(data, income) {
  const currencies = ['LKR', data.altCurrency1 || 'USD', data.altCurrency2 || 'INR'];
  let html = currencies.map(code => {
    const amt = convertCurrency(income, code);
    const curr = currencyList.find(c => c.code === code);
    return `<div class="currency-display-item">
      <div class="currency-display-code">${code} — ${curr ? curr.name : ''}</div>
      <div class="currency-display-amount">${formatCurrency(amt, code)}</div>
      <div class="currency-display-note">1 LKR = ${currencyList.find(c=>c.code===code)?.rate || 1} ${code}</div>
    </div>`;
  }).join('');
  document.getElementById('currencyDisplayBlock').innerHTML = html;
}

function populateCurrencySelects() {
  const options = currencyList.map(c => `<option value="${c.code}">${c.code} — ${c.name}</option>`).join('');
  ['altCurrency1', 'altCurrency2', 'settingBaseCurrency'].forEach(selId => {
    const sel = document.getElementById(selId);
    if (sel) sel.innerHTML = options;
  });
}

/* ─────────────────────────────────────────────
   10. RENDERER — EXPENSES
───────────────────────────────────────────── */
function renderExpenses() {
  const data = dataManager.loadData();
  const categories = dataManager.getCategories();
  const monthKey = dataManager.getCurrentMonthKey();
  const actualByCategory = dataManager.getActualByCategory(data, monthKey);
  const income = parseFloat(data.income || 0);

  const totalExpected = income;
  const totalActual   = Object.values(actualByCategory).reduce((s, v) => s + v, 0);
  document.getElementById('bannerExpected').textContent = formatCurrency(totalExpected, 'LKR');
  document.getElementById('bannerActual').textContent   = formatCurrency(totalActual, 'LKR');

  /* Category Filter Dropdown */
  const filter = document.getElementById('expCategoryFilter');
  const currentFilter = filter.value;
  filter.innerHTML = `<option value="all">All Categories</option>` +
    categories.map(c => `<option value="${c.id}">${c.label}</option>`).join('');
  if (currentFilter) filter.value = currentFilter;

  /* Category Cards */
  const container = document.getElementById('expenseCategoryCards');
  container.innerHTML = '';

  categories.forEach(cat => {
    const expectedAmt = (cat.pct / 100) * income;
    const actualAmt   = actualByCategory[cat.id] || 0;
    const monthTxns   = dataManager.getMonthTransactions(data, monthKey).filter(t => t.categoryId === cat.id);

    const card = document.createElement('div');
    card.className = 'expense-cat-card';
    card.id = 'catCard_' + cat.id;

    const headerExpanded = document.querySelector(`#catCard_${cat.id} .expense-cat-header.expanded`) ? 'expanded' : '';

    /* Build sub-items entries HTML */
    let entriesHtml = monthTxns.length > 0
      ? monthTxns.map(t => `
        <div class="expense-entry-row" data-txn-id="${t.id}">
          <div class="expense-entry-info">
            <span class="expense-entry-sub">${t.subItem}</span>
            <span class="expense-entry-meta">${t.date || ''} ${t.note ? '— ' + t.note : ''}</span>
          </div>
          <div class="expense-entry-actions">
            <span class="expense-entry-amount">${formatCurrency(t.amount, 'LKR')}</span>
            <button class="btn-icon btn-icon-edit" onclick="openEditExpense('${t.id}')">✎</button>
            <button class="btn-icon btn-icon-del" onclick="deleteExpense('${t.id}')">✕</button>
          </div>
        </div>`).join('')
      : `<div style="font-size:12px;color:var(--color-text-muted);padding:12px 0;">No entries this month.</div>`;

    /* Chart for this category */
    const chartId   = 'catChart_' + cat.id;
    const legendId  = 'catLegend_' + cat.id;
    const chartSegs = [
      { label: 'Actual',   value: actualAmt,               color: cat.color },
      { label: 'Remaining', value: Math.max(0, expectedAmt - actualAmt), color: '#dde1ea' },
    ];

    card.innerHTML = `
      <div class="expense-cat-header" onclick="toggleCatCard('${cat.id}')">
        <div class="expense-cat-title-block">
          <div class="expense-cat-color-bar" style="background:${cat.color}"></div>
          <div>
            <div class="expense-cat-name">${cat.label}</div>
            <div class="expense-cat-pct">${cat.pct}% allocation</div>
          </div>
        </div>
        <div class="expense-cat-amounts">
          <div class="expense-cat-amount-block">
            <div class="expense-cat-amount-label">Expected</div>
            <div class="expense-cat-amount-value">${formatCurrency(expectedAmt, 'LKR')}</div>
          </div>
          <div class="expense-cat-amount-block">
            <div class="expense-cat-amount-label">Actual</div>
            <div class="expense-cat-amount-value" style="color:${actualAmt > expectedAmt ? 'var(--color-danger)' : 'var(--color-text-primary)'}">${formatCurrency(actualAmt, 'LKR')}</div>
          </div>
          <span class="expense-cat-expand-icon">▼</span>
        </div>
      </div>
      <div class="expense-cat-body" id="catBody_${cat.id}">
        <div class="expense-cat-chart-row">
          <div class="expense-cat-canvas-wrap">
            <canvas id="${chartId}" width="120" height="120"></canvas>
          </div>
          <div class="expense-entries-list">
            ${entriesHtml}
          </div>
        </div>
        <button class="btn btn-primary btn-sm expense-cat-add-btn" onclick="openAddExpense('${cat.id}')">+ Add Entry</button>
      </div>`;

    container.appendChild(card);

    /* Restore expanded state */
    if (expandedCategories[cat.id]) {
      card.querySelector('.expense-cat-header').classList.add('expanded');
      card.querySelector('.expense-cat-body').classList.add('open');
    }

    /* Draw mini chart */
    setTimeout(() => {
      chartEngine.drawPieChart(chartId, chartSegs, -1);
      chartEngine.attachHover(chartId, chartSegs, null);
    }, 0);
  });
}

const expandedCategories = {};

window.toggleCatCard = function(catId) {
  const header = document.querySelector(`#catCard_${catId} .expense-cat-header`);
  const body   = document.getElementById('catBody_' + catId);
  if (!header || !body) return;
  const isOpen = body.classList.contains('open');
  body.classList.toggle('open', !isOpen);
  header.classList.toggle('expanded', !isOpen);
  expandedCategories[catId] = !isOpen;
};

/* ─────────────────────────────────────────────
   11. EXPENSE MODAL
───────────────────────────────────────────── */
function openAddExpense(categoryId) {
  currentEditTxnId = null;
  const categories = dataManager.getCategories();
  const modal = document.getElementById('addExpenseModal');

  /* Populate category dropdown */
  const catSel = document.getElementById('modalCategory');
  catSel.innerHTML = categories.map(c => `<option value="${c.id}">${c.label}</option>`).join('');
  catSel.value = categoryId || categories[0].id;
  populateSubItems(catSel.value);

  document.getElementById('modalAmount').value = '';
  document.getElementById('modalNote').value = '';
  document.getElementById('modalDate').value = new Date().toISOString().slice(0, 10);
  document.getElementById('modalTitle').textContent = 'Add Expense';
  modal.classList.remove('hidden');
}

window.openAddExpense = openAddExpense;

let currentEditTxnId = null;

window.openEditExpense = function(txnId) {
  const data = dataManager.loadData();
  const txn  = data.transactions.find(t => t.id === txnId);
  if (!txn) return;
  currentEditTxnId = txnId;

  const categories = dataManager.getCategories();
  const catSel = document.getElementById('modalCategory');
  catSel.innerHTML = categories.map(c => `<option value="${c.id}">${c.label}</option>`).join('');
  catSel.value = txn.categoryId;
  populateSubItems(txn.categoryId);
  document.getElementById('modalSubItem').value = txn.subItem || '';
  document.getElementById('modalAmount').value = txn.amount;
  document.getElementById('modalNote').value   = txn.note || '';
  document.getElementById('modalDate').value   = txn.date || '';
  document.getElementById('modalTitle').textContent = 'Edit Expense';
  document.getElementById('addExpenseModal').classList.remove('hidden');
};

window.deleteExpense = function(txnId) {
  if (!confirm('Delete this entry?')) return;
  const data = dataManager.loadData();
  dataManager.deleteTransaction(data, txnId);
  dataManager.saveData(data);
  renderExpenses();
  renderDashboard();
};

function populateSubItems(categoryId) {
  const categories = dataManager.getCategories();
  const cat = categories.find(c => c.id === categoryId);
  const subSel = document.getElementById('modalSubItem');
  if (!cat) return;
  subSel.innerHTML = cat.subItems.map(s => `<option value="${s}">${s}</option>`).join('');
  toggleCustomSubItem();
}

function toggleCustomSubItem() {
  const subSel = document.getElementById('modalSubItem');
  const customGroup = document.getElementById('customSubItemGroup');
  if (subSel && customGroup) {
    customGroup.classList.toggle('hidden', subSel.value !== 'Other (Specify)');
  }
}

function closeModal() {
  document.getElementById('addExpenseModal').classList.add('hidden');
  currentEditTxnId = null;
}

function saveExpenseModal() {
  const catId   = document.getElementById('modalCategory').value;
  const subSel  = document.getElementById('modalSubItem').value;
  const custom  = document.getElementById('customSubItem').value.trim();
  const subItem = subSel === 'Other (Specify)' ? (custom || 'Other') : subSel;
  const amount  = parseFloat(document.getElementById('modalAmount').value);
  const note    = document.getElementById('modalNote').value.trim();
  const date    = document.getElementById('modalDate').value;

  if (!catId || isNaN(amount) || amount <= 0) {
    alert('Please enter a valid amount.');
    return;
  }

  const data = dataManager.loadData();
  if (currentEditTxnId) {
    dataManager.updateTransaction(data, currentEditTxnId, { categoryId: catId, subItem, amount, note, date });
  } else {
    dataManager.addTransaction(data, { categoryId: catId, subItem, amount, note, date });
  }
  dataManager.saveData(data);
  closeModal();
  renderExpenses();
  renderDashboard();
}

/* ─────────────────────────────────────────────
   12. RENDERER — REPORTS
───────────────────────────────────────────── */
function generateReport() {
  const data = dataManager.loadData();
  const categories = dataManager.getCategories();
  const income = parseFloat(data.income || 0);
  const period = document.getElementById('reportPeriod').value;
  const monthKey = dataManager.getCurrentMonthKey();

  let txns = data.transactions || [];
  const now = new Date();

  if (period === 'monthly') {
    txns = txns.filter(t => t.monthKey === monthKey);
  } else if (period === 'weekly') {
    const weekAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
    txns = txns.filter(t => t.date && new Date(t.date) >= weekAgo);
  } else if (period === 'daily') {
    const today = now.toISOString().slice(0, 10);
    txns = txns.filter(t => t.date === today);
  } else if (period === 'yearly') {
    const thisYear = now.getFullYear().toString();
    txns = txns.filter(t => t.monthKey && t.monthKey.startsWith(thisYear));
  }

  const actualByCategory = {};
  txns.forEach(t => {
    actualByCategory[t.categoryId] = (actualByCategory[t.categoryId] || 0) + parseFloat(t.amount || 0);
  });

  const totalActual = Object.values(actualByCategory).reduce((s, v) => s + v, 0);
  const balance = income - totalActual;

  const periodLabel = { monthly: 'Monthly', weekly: 'Weekly', daily: 'Daily', yearly: 'Yearly' }[period];

  let html = `<div class="report-block">
    <div class="report-block-header">${periodLabel} Report — ${now.toLocaleDateString()}</div>
    <div class="report-block-body">
      <div class="report-summary-grid">
        <div class="report-summary-item">
          <div class="report-summary-label">Income</div>
          <div class="report-summary-value">${formatCurrency(income, 'LKR')}</div>
        </div>
        <div class="report-summary-item">
          <div class="report-summary-label">Total Spent</div>
          <div class="report-summary-value" style="color:var(--color-danger)">${formatCurrency(totalActual, 'LKR')}</div>
        </div>
        <div class="report-summary-item">
          <div class="report-summary-label">Balance</div>
          <div class="report-summary-value" style="color:var(--color-success)">${formatCurrency(balance, 'LKR')}</div>
        </div>
      </div>

      <div class="report-cat-row report-cat-row-header">
        <div>Category</div><div>Expected</div><div>Actual</div><div>Variance</div>
      </div>`;

  categories.forEach(cat => {
    const expected = (cat.pct / 100) * income;
    const actual   = actualByCategory[cat.id] || 0;
    const variance = expected - actual;
    const varColor = variance >= 0 ? 'var(--color-success)' : 'var(--color-danger)';
    html += `<div class="report-cat-row">
      <div style="display:flex;align-items:center;gap:8px;">
        <div class="cat-dot" style="background:${cat.color}"></div>${cat.label}
      </div>
      <div>${formatCurrency(expected, 'LKR')}</div>
      <div>${formatCurrency(actual, 'LKR')}</div>
      <div style="color:${varColor};font-weight:700">${variance >= 0 ? '+' : ''}${formatCurrency(variance, 'LKR')}</div>
    </div>`;
  });

  html += `</div></div>`;
  document.getElementById('reportContent').innerHTML = html;
  document.getElementById('reportPlaceholder') && (document.getElementById('reportPlaceholder').style.display = 'none');
}

function exportReportPDF() {
  const data = dataManager.loadData();
  const categories = dataManager.getCategories();
  const income = parseFloat(data.income || 0);
  const monthKey = dataManager.getCurrentMonthKey();
  const actualByCategory = dataManager.getActualByCategory(data, monthKey);
  const totalActual = Object.values(actualByCategory).reduce((s, v) => s + v, 0);
  const now = new Date();

  let printHtml = `
    <html><head><title>Finance Jar Report</title>
    <style>
      body { font-family: Arial, sans-serif; font-size: 13px; color: #222; padding: 40px; }
      h1 { font-size: 22px; margin-bottom: 4px; }
      .watermark { position: fixed; top: 40%; left: 20%; font-size: 80px; color: rgba(26,86,219,0.07); transform: rotate(-30deg); pointer-events: none; font-weight: 900; z-index: 0; }
      table { width: 100%; border-collapse: collapse; margin-top: 20px; }
      th, td { border: 1px solid #dde1ea; padding: 8px 12px; text-align: left; }
      th { background: #f0f2f6; font-weight: 700; font-size: 11px; text-transform: uppercase; }
      .summary { display: flex; gap: 30px; margin: 20px 0; }
      .sumbox { border: 1px solid #dde1ea; border-radius: 8px; padding: 14px 20px; }
      .sumbox-label { font-size: 11px; color: #666; }
      .sumbox-value { font-size: 20px; font-weight: 800; }
      .footer-note { margin-top: 30px; font-size: 11px; color: #888; border-top: 1px solid #eee; padding-top: 10px; }
    </style></head><body>
    <div class="watermark">FinanceJar</div>
    <h1>Finance<span style="color:#1a56db">Jar</span> — Financial Report</h1>
    <p style="color:#666">${now.toLocaleDateString('en-US', { weekday:'long', year:'numeric', month:'long', day:'numeric' })} &nbsp;|&nbsp; ${authManager.currentUser.username} &nbsp;|&nbsp; ${authManager.currentUser.userType}</p>
    <div class="summary">
      <div class="sumbox"><div class="sumbox-label">Monthly Income</div><div class="sumbox-value">${formatCurrency(income, 'LKR')}</div></div>
      <div class="sumbox"><div class="sumbox-label">Total Spent</div><div class="sumbox-value" style="color:#b91c1c">${formatCurrency(totalActual, 'LKR')}</div></div>
      <div class="sumbox"><div class="sumbox-label">Remaining</div><div class="sumbox-value" style="color:#0a7a4b">${formatCurrency(income - totalActual, 'LKR')}</div></div>
    </div>
    <table>
      <thead><tr><th>Category</th><th>Expected (%)</th><th>Expected (LKR)</th><th>Actual (LKR)</th><th>Variance</th></tr></thead>
      <tbody>`;

  categories.forEach(cat => {
    const expected = (cat.pct / 100) * income;
    const actual   = actualByCategory[cat.id] || 0;
    const variance = expected - actual;
    printHtml += `<tr>
      <td>${cat.label}</td>
      <td>${cat.pct}%</td>
      <td>${formatCurrency(expected, 'LKR')}</td>
      <td>${formatCurrency(actual, 'LKR')}</td>
      <td style="color:${variance >= 0 ? '#0a7a4b' : '#b91c1c'}">${variance >= 0 ? '+' : ''}${formatCurrency(variance, 'LKR')}</td>
    </tr>`;
  });

  printHtml += `</tbody></table>
    <div class="footer-note">Copyright &copy; FinanceJar by Branavan Loganathan (UT011651) &nbsp;|&nbsp; Unicom TIC, Jaffna, Sri Lanka &nbsp;|&nbsp; 2026 &nbsp;|&nbsp; Generated: ${now.toLocaleString()}</div>
    </body></html>`;

  const win = window.open('', '_blank');
  win.document.write(printHtml);
  win.document.close();
  win.focus();
  setTimeout(() => win.print(), 500);
}

/* ─────────────────────────────────────────────
   13. RENDERER — SETTINGS
───────────────────────────────────────────── */
function renderSettings() {
  const data = dataManager.loadData();
  populateCurrencySelects();
  document.getElementById('settingDisplayName').value = authManager.currentUser.displayName || authManager.currentUser.username;
  document.getElementById('toggleDarkMode').checked   = (data.settings?.theme === 'dark');
  document.getElementById('settingLanguage').value    = data.settings?.language || 'en';
  document.getElementById('settingBaseCurrency').value = data.baseCurrency || 'LKR';
}

/* ─────────────────────────────────────────────
   14. LANGUAGE APPLIER
───────────────────────────────────────────── */
function applyLanguage(lang) {
  const dict = languageData[lang] || languageData.en;
  Object.entries(dict).forEach(([key, value]) => {
    const el = document.getElementById(key);
    if (el) {
      if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') {
        el.placeholder = value;
      } else {
        el.textContent = value;
      }
    }
  });
}

/* ─────────────────────────────────────────────
   15. SECTION NAVIGATION
───────────────────────────────────────────── */
const sectionTitles = {
  dashboard: 'Dashboard',
  income: 'Income',
  expenses: 'Expenses',
  reports: 'Reports',
  settings: 'Settings',
  about: 'About',
};

function switchSection(sectionName) {
  document.querySelectorAll('.content-section').forEach(s => s.classList.remove('active'));
  document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));

  const targetSection = document.getElementById('section' + capitalize(sectionName));
  if (targetSection) targetSection.classList.add('active');

  const navItem = document.querySelector(`[data-section="${sectionName}"]`);
  if (navItem) navItem.classList.add('active');

  document.getElementById('topbarTitle').textContent = sectionTitles[sectionName] || sectionName;

  if (sectionName === 'dashboard') renderDashboard();
  if (sectionName === 'income')    renderIncome();
  if (sectionName === 'expenses')  renderExpenses();
  if (sectionName === 'settings')  renderSettings();
}

function capitalize(str) {
  return str.charAt(0).toUpperCase() + str.slice(1);
}

/* ─────────────────────────────────────────────
   15B. AUTO-LOGOUT / SESSION TIMEOUT ENGINE
───────────────────────────────────────────── */
const sessionTimeout = {
  timeoutDuration: 5 * 60 * 1000, // 15 minutes in milliseconds
  warningDuration:  2 * 60 * 1000, // show warning 2 minutes before logout
  timeoutTimer:  null,
  warningTimer:  null,
  warningShown:  false,

  start() {
    this.reset();
    const activityEvents = ['mousemove', 'mousedown', 'keydown', 'touchstart', 'scroll', 'click'];
    activityEvents.forEach(evt => {
      document.addEventListener(evt, () => this.reset(), { passive: true });
    });
  },

  reset() {
    clearTimeout(this.timeoutTimer);
    clearTimeout(this.warningTimer);
    this.hideWarning();

    // Start warning countdown
    this.warningTimer = setTimeout(() => {
      this.showWarning();
    }, this.timeoutDuration - this.warningDuration);

    // Start logout countdown
    this.timeoutTimer = setTimeout(() => {
      this.logout();
    }, this.timeoutDuration);
  },

  stop() {
    clearTimeout(this.timeoutTimer);
    clearTimeout(this.warningTimer);
    this.hideWarning();
  },

  logout() {
    this.stop();
    authManager.logout();
    showAuth();
    this.showTimeoutMessage();
  },

  showWarning() {
    let warningEl = document.getElementById('sessionWarningBanner');
    if (!warningEl) {
      warningEl = document.createElement('div');
      warningEl.id = 'sessionWarningBanner';
      warningEl.style.cssText = `
        position: fixed;
        bottom: 24px;
        right: 24px;
        background: #b45309;
        color: #fff;
        padding: 14px 20px;
        border-radius: 10px;
        font-size: 13px;
        font-weight: 600;
        box-shadow: 0 6px 20px rgba(0,0,0,0.25);
        z-index: 9999;
        display: flex;
        align-items: center;
        gap: 14px;
        max-width: 340px;
      `;
      warningEl.innerHTML = `
        <span>⚠ Session expiring in 2 minutes due to inactivity.</span>
        <button onclick="sessionTimeout.reset()" style="
          background:#fff;
          color:#b45309;
          border:none;
          border-radius:6px;
          padding:5px 12px;
          font-size:12px;
          font-weight:700;
          cursor:pointer;
          white-space:nowrap;
        ">Stay Logged In</button>
      `;
      document.body.appendChild(warningEl);
    }
    warningEl.style.display = 'flex';
  },

  hideWarning() {
    const warningEl = document.getElementById('sessionWarningBanner');
    if (warningEl) warningEl.style.display = 'none';
  },

  showTimeoutMessage() {
    const errorEl = document.getElementById('loginError');
    if (errorEl) {
      errorEl.textContent = 'You were logged out due to inactivity.';
      errorEl.style.color = '#b45309';
    }
  }
};

/* ─────────────────────────────────────────────
   16. DATETIME CLOCK
───────────────────────────────────────────── */
function startClock() {
  const el = document.getElementById('topbarDatetime');
  function tick() {
    const now = new Date();
    const date = now.toLocaleDateString('en-US', { weekday: 'short', year: 'numeric', month: 'short', day: 'numeric' });
    const time = now.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', second: '2-digit' });
    if (el) el.innerHTML = date + '<br>' + time;
  }
  tick();
  setInterval(tick, 1000);
}

/* ─────────────────────────────────────────────
   17. APP INIT & EVENT WIRING
───────────────────────────────────────────── */
function showApp() {
  const user = authManager.currentUser;
  document.getElementById('authScreen').classList.add('hidden');
  document.getElementById('appShell').classList.remove('hidden');

  document.getElementById('topbarUsername').textContent = user.displayName || user.username;
  document.getElementById('userAvatar').textContent     = (user.displayName || user.username).charAt(0).toUpperCase();
  document.getElementById('topbarUserType').textContent = capitalize(user.userType);

  /* Load settings */
  const data = dataManager.loadData();
  const lang  = data.settings?.language || 'en';
  const theme = data.settings?.theme || 'light';
  document.documentElement.setAttribute('data-theme', theme);
  applyLanguage(lang);

  startClock();
  switchSection('dashboard');
  sessionTimeout.start();
}

function showAuth() {
  // Clear login form
  document.getElementById('loginUsername').value = '';
  document.getElementById('loginPassword').value = '';
  document.getElementById('loginError').textContent = '';
  document.getElementById('loginError').style.color = '';

  // Clear register form
  document.getElementById('regUsername').value = '';
  document.getElementById('regPassword').value = '';
  document.getElementById('regUserType').value = 'individual';
  document.getElementById('registerError').textContent = '';

  // Always return to the login panel, never the register panel
  document.getElementById('loginPanel').classList.remove('hidden');
  document.getElementById('registerPanel').classList.add('hidden');

  // Show auth screen, hide app
  document.getElementById('authScreen').classList.remove('hidden');
  document.getElementById('appShell').classList.add('hidden');
}

document.addEventListener('DOMContentLoaded', () => {

  /* ── Auth Check ── */
  if (authManager.init()) {
    showApp();
  } else {
    showAuth();
  }

  /* ── Auth Switching ── */
  document.getElementById('switchToRegister').addEventListener('click', () => {
    document.getElementById('loginPanel').classList.add('hidden');
    document.getElementById('registerPanel').classList.remove('hidden');
  });
  document.getElementById('switchToLogin').addEventListener('click', () => {
    document.getElementById('registerPanel').classList.add('hidden');
    document.getElementById('loginPanel').classList.remove('hidden');
  });

  /* ── Login ── */
  document.getElementById('btnLogin').addEventListener('click', () => {
    const username = document.getElementById('loginUsername').value.trim().toLowerCase();
    const password = document.getElementById('loginPassword').value;
    if (!username || !password) {
    document.getElementById('loginError').textContent = 'Please enter both username and password.';
    return;
    }
    const result = authManager.login(username, password);
    if (result.ok) {
      showApp();
      } else {
      document.getElementById('loginError').textContent = result.msg;
      }
  });;

  /* ── Register ── */
  document.getElementById('btnRegister').addEventListener('click', () => {
    const username = document.getElementById('regUsername').value.trim();
    const password = document.getElementById('regPassword').value;
    const userType = document.getElementById('regUserType').value;
    const result   = authManager.register(username, password, userType);
    if (result.ok) {
      showApp();
    } else {
      document.getElementById('registerError').textContent = result.msg;
    }
  });

  /* ── Login on Enter ── */
  ['loginUsername', 'loginPassword'].forEach(id => {
    document.getElementById(id).addEventListener('keydown', e => { if (e.key === 'Enter') document.getElementById('btnLogin').click(); });
  });
  ['regUsername', 'regPassword'].forEach(id => {
    document.getElementById(id).addEventListener('keydown', e => { if (e.key === 'Enter') document.getElementById('btnRegister').click(); });
  });

  /* ── Logout ── */
  document.getElementById('btnLogout').addEventListener('click', () => {
    sessionTimeout.stop();
    authManager.logout();
    showAuth();
  });

  /* ── Sidebar Navigation ── */
  document.querySelectorAll('.nav-item').forEach(btn => {
    btn.addEventListener('click', () => switchSection(btn.dataset.section));
  });

  /* ── Sidebar Toggle ── */
  document.getElementById('sidebarToggle').addEventListener('click', () => {
    const sidebar = document.getElementById('sidebar');
    if (window.innerWidth <= 768) {
      sidebar.classList.toggle('mobile-open');
    } else {
      sidebar.classList.toggle('collapsed');
    }
  });

  /* ── Income Save ── */
  document.getElementById('btnSaveIncome').addEventListener('click', () => {
    const amount = parseFloat(document.getElementById('incomeAmount').value);
    if (isNaN(amount) || amount < 0) { alert('Please enter a valid income amount.'); return; }
    const data = dataManager.loadData();
    data.income = amount;
    data.altCurrency1 = document.getElementById('altCurrency1').value;
    data.altCurrency2 = document.getElementById('altCurrency2').value;
    dataManager.saveData(data);
    renderIncome();
    renderDashboard();
    alert('Income saved successfully.');
  });

  /* ── Expense Modal ── */
  document.getElementById('modalCategory').addEventListener('change', e => populateSubItems(e.target.value));
  document.getElementById('modalSubItem').addEventListener('change', toggleCustomSubItem);
  document.getElementById('btnModalSave').addEventListener('click', saveExpenseModal);
  document.getElementById('btnModalCancel').addEventListener('click', closeModal);
  document.getElementById('modalClose').addEventListener('click', closeModal);
  document.getElementById('modalBackdrop').addEventListener('click', closeModal);

  /* ── Reports ── */
  document.getElementById('btnGenerateReport').addEventListener('click', generateReport);
  document.getElementById('btnExportReport').addEventListener('click', exportReportPDF);

  /* ── Settings: Profile ── */
  document.getElementById('btnSaveProfile').addEventListener('click', () => {
    const name = document.getElementById('settingDisplayName').value.trim();
    if (!name) return;
    const accounts = storageManager.getUserAccounts();
    accounts[authManager.currentUser.username].displayName = name;
    storageManager.saveUserAccounts(accounts);
    authManager.currentUser.displayName = name;
    document.getElementById('topbarUsername').textContent = name;
    document.getElementById('userAvatar').textContent = name.charAt(0).toUpperCase();
  });

  /* ── Settings: Theme ── */
  document.getElementById('toggleDarkMode').addEventListener('change', e => {
    const theme = e.target.checked ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', theme);
    const data = dataManager.loadData();
    data.settings = data.settings || {};
    data.settings.theme = theme;
    dataManager.saveData(data);
  });

  /* ── Settings: Language ── */
  document.getElementById('btnSaveLanguage').addEventListener('click', () => {
    const lang = document.getElementById('settingLanguage').value;
    const data = dataManager.loadData();
    data.settings = data.settings || {};
    data.settings.language = lang;
    dataManager.saveData(data);
    applyLanguage(lang);
  });

  /* ── Settings: Currency ── */
  document.getElementById('btnSaveCurrency').addEventListener('click', () => {
    const currency = document.getElementById('settingBaseCurrency').value;
    const data = dataManager.loadData();
    data.baseCurrency = currency;
    dataManager.saveData(data);
    alert('Base currency updated to ' + currency);
  });

  /* ── Settings: Password ── */
  document.getElementById('btnChangePassword').addEventListener('click', () => {
    const newPass = document.getElementById('settingNewPassword').value;
    if (!newPass || newPass.length < 4) { alert('Password must be at least 4 characters.'); return; }
    const accounts = storageManager.getUserAccounts();
    accounts[authManager.currentUser.username].password = newPass;
    storageManager.saveUserAccounts(accounts);
    document.getElementById('settingNewPassword').value = '';
    const msgEl = document.getElementById('securityMsg');
    msgEl.textContent = 'Password updated successfully.';
    msgEl.classList.remove('hidden');
    setTimeout(() => msgEl.classList.add('hidden'), 3000);
  });

  /* ── Category Filter in Expenses ── */
  document.getElementById('expCategoryFilter').addEventListener('change', () => {
    const filterVal = document.getElementById('expCategoryFilter').value;
    document.querySelectorAll('.expense-cat-card').forEach(card => {
      const catId = card.id.replace('catCard_', '');
      card.style.display = (filterVal === 'all' || catId === filterVal) ? '' : 'none';
    });
  });

});
/* ═════════════════ END OF SCRIPT ═════════════════ */

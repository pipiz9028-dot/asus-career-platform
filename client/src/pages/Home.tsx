import React, { useState, useEffect, useRef } from 'react';
import { 
  Sun, Moon, Globe, ArrowRight, Play, Pause, Check, X, Menu, 
  Cpu, Code, Palette, Zap, Users, Send, ChevronDown, ChevronUp,
  Brain, Award, Target, Briefcase, Smile, Star, MousePointer2,
  Package, TrendingUp, Monitor, Database, AlertCircle,
  BookOpen, Clock, TrendingDown, ShieldAlert, GraduationCap,
  RefreshCw, Plus, Upload, Volume2, VolumeX, Youtube, HelpCircle,
  Sparkles, MessageSquare
} from 'lucide-react';

const ROLES = {
  SA11425: 'SA11425',
  SA10023: 'SA10023',
  SA10125: 'SA10125',
  AD11903: 'AD11903'
};

// Transcript Data Structure
const TRANSCRIPT_DATA = [
  { start: 0, end: 10, speaker: 'Sinclair', zh: '大家早安。歡迎來到今天華碩產品經理職位的面試環節。謝謝大家的參與。我們從自我介紹開始吧。', en: 'Good morning, everyone. Welcome to today\'s interview session for the Product Manager position at ASUS. Thank you all for being here. Let\'s begin with introductions.' },
  { start: 10, end: 21, speaker: 'Olivia', zh: '早安，我是 Olivia。我有行銷和產品規劃的經驗，並且熱衷於開發能解決使用者真實問題的產品。', en: 'Good morning. I\'m Olivia. I have experience in marketing and product planning, and I\'m passionate about developing products that solve real user problems.' },
  { start: 21, end: 31, speaker: 'Tina', zh: '我是 Tina。我的背景是商業開發，專注於了解市場趨勢、客戶需求，以及如何將其轉化為產品策略。', en: 'I\'m Tina. My background is in business development, and I focus on understanding market trends, customer needs, and how to turn them into product strategies.' },
  { start: 31, end: 40, speaker: 'Kai', zh: '我是 Kai。我有工程背景，專長是將技術解決方案與使用者體驗做連結。', en: 'And I\'m Kai. I come from an engineering background, and I specialize in connecting technical solutions with user experience.' },
  
  { start: 40, end: 49, speaker: 'Sinclair', zh: '謝謝各位的介紹。先從一個簡單的問題開始：為什麼想在華碩擔任產品經理？', en: 'Thank you for the introductions. Let\'s start with a simple question: Why do you want to work as a Product Manager at ASUS?' },
  { start: 49, end: 64, speaker: 'Olivia', zh: '我欽佩華碩對創新的承諾。公司在硬體和設計上不斷推陳出新。我想透過創造具競爭力且對使用者有意義的產品來做出貢獻。', en: 'I admire ASUS\'s commitment to innovation. The company consistently pushes new ideas in both hardware and design. I want to contribute by helping create products that are both competitive and meaningful for users.' },
  { start: 64, end: 77, speaker: 'Tina', zh: '對我來說，華碩之所以突出，是因為在技術與以人為本的思維之間取得了平衡。我認為產品經理是市場需求與華碩技術能力之間的橋樑。', en: 'For me, ASUS stands out because of the balance between technology and user-centric thinking. I see the Product Manager role as the bridge between what the market needs and what ASUS can build.' },
  { start: 77, end: 90, speaker: 'Kai', zh: '從技術角度來看，華碩的工程品質一直令我印象深刻。我想協助將這些優勢轉化為能為不同類型使用者帶來明確價值的產品。', en: 'From a technical angle, ASUS has always impressed me with its engineering quality. I want to help translate those strengths into products that deliver clear value to different types of users.' },
  
  { start: 90, end: 99, speaker: 'Sinclair', zh: '很好。接下來，如果你是華碩筆電部門的產品經理，你的首要任務會是什麼？', en: 'Great. Now, let\'s move on. If you were the Product Manager for the ASUS laptop division, what would your first priority be?' },
  { start: 99, end: 112, speaker: 'Olivia', zh: '我的首要任務是識別關鍵使用者區隔。例如學生、專業人士和創作者都有不同需求。了解這些差異有助於定義有意義的功能和產品定位。', en: 'My first priority would be identifying the key user segments. For example, students, professionals, and creators all have different needs. Understanding these differences helps define meaningful features and product positioning.' },
  { start: 112, end: 123, speaker: 'Tina', zh: '我會專注於競品分析。筆電產業變化快速，了解華碩相較於競爭對手的定位，有助於引導產品方向。', en: 'I would focus on competitive analysis. The laptop industry moves quickly, so knowing where ASUS stands compared to rivals helps guide product direction.' },
  { start: 123, end: 136, speaker: 'Kai', zh: '我會與工程團隊密切合作，了解技術限制與可能性。這樣我們才能規劃出務實、高效且有價值的功能。', en: 'I would work closely with engineering teams to understand technical limitations and possibilities. That way, we can plan features that are realistic, efficient, and valuable.' },
  
  { start: 136, end: 146, speaker: 'Sinclair', zh: '回答得很好。下一個問題：華碩以 ZenBook 和 ROG 系列聞名。你會如何持續改進這些產品線？', en: 'Excellent answers. Next question: ASUS is known for the ZenBook and ROG series. How would you continue improving these product lines?' },
  { start: 146, end: 154, speaker: 'Olivia', zh: '對於 ZenBook，我會強調便攜性與便利性——更長的續航力、更輕薄的設計以及更聰明的軟體功能。', en: 'For ZenBook, I would emphasize portability and user convenience — longer battery life, lighter design, and smarter software features.' },
  { start: 154, end: 166, speaker: 'Tina', zh: '對於 ROG 系列，我認為機會在於強化電競生態系：更好的散熱、客製化功能，以及支援實況主和創作者的工具。', en: 'For the ROG series, I see opportunities in enhancing the gaming ecosystem: better cooling, customizable features, and tools that support streamers and creators.' },
  { start: 166, end: 175, speaker: 'Kai', zh: '我會推動整合 AI 功能，以增強效能最佳化、即時資源管理和使用者個人化體驗。', en: 'I would push for integrating AI features that enhance performance optimization, real-time resource management, and user personalization.' },
  
  { start: 175, end: 185, speaker: 'Sinclair', zh: '很棒的觀點。最後一個問題，請用一句話描述華碩作為一家科技公司的獨特之處。', en: 'Very good perspectives. Now, one last question. In one sentence, describe what makes ASUS unique as a technology company.' },
  { start: 185, end: 190, speaker: 'Olivia', zh: '華碩的獨特之處在於持續創新，同時保持強大的產品可靠性。', en: 'ASUS is unique because it consistently delivers innovation while maintaining strong product reliability.' },
  { start: 190, end: 197, speaker: 'Tina', zh: '華碩之所以突出，是因為能將先進技術與以使用者為中心的設計完美融合。', en: 'ASUS stands out for its ability to blend advanced technology with user-focused design.' },
  { start: 197, end: 207, speaker: 'Kai', zh: '華碩的特別之處在於提供強大的產品，同時服務日常使用者與高效能專業人士。', en: 'ASUS is special because it offers powerful products that serve both everyday users and high-performance professionals.' },
  
  { start: 207, end: 214, speaker: 'Sinclair', zh: '謝謝。今天的面試環節到此結束。各位的見解令人印象深刻，感謝你們對加入華碩的興趣。', en: 'Thank you. That concludes our interview session. Your insights were impressive, and we appreciate your interest in joining ASUS.' },
  { start: 214, end: 255, speaker: 'Sinclair', zh: '謝謝觀看，歡迎在我們的網頁上探索更多資訊。', en: 'Thank you for watching, and feel free to explore more on our webpage.' },
];

const TEXT = {
  zh: {
    nav: { next: '下一步', prev: '上一步', start: '開始旅程' },
    p1: {
      welcome: '歡迎來到',
      subtitle: '商管學生進入科技業的最佳起點',
      placeholder: '請輸入您的姓名',
      btn: '開啟職涯地圖'
    },
    p2: {
      title: '為何選擇華碩？',
      video_title: 'ASUS 創新願景',
      transcript_title: '影片逐字稿',
      transcript_desc: '點擊逐字稿可跳轉影片進度',
      video_placeholder: '請載入您的面試影片檔案',
      load_video_btn: '選擇影片檔 (.mp4)',
      features_title: '新鮮人優勢',
      f1: '商管首選', f1_desc: '產品導向，非工科也能懂',
      f2: '薪資透明', f2_desc: '3年達 52K，比肩代工大廠',
      f3: '升遷明確', f3_desc: 'PM → PMM → 經理路徑清晰',
      freshman_guide: {
        title: '新鮮人攻略 (6-12個月準備路徑)',
        step1: { title: 'Step 1', desc: '校內選修供應鏈/PM課\n(群組作業 OTD > 95%)' },
        step2: { title: 'Step 2', desc: '考取 PMP/SCOR 證照\n(加薪 10K 籌碼)' },
        step3: { title: 'Step 3', desc: 'Excel 進階 + Power BI\n(模擬 NPIMP 流程)' },
        step4: { title: 'Step 4', desc: '投遞實習/正職\n(強調追蹤延遲案例)' }
      }
    },
    pTerms: {
      title: '產業術語學習卡',
      subtitle: '點擊卡片翻轉查看解釋',
      hint: '點擊卡片以翻轉查看解釋'
    },
    p3: {
      title: '職位透視',
      subtitle: '選擇兩個職位進行詳細比較',
      select_1: '選擇第一個職位',
      select_2: '選擇第二個職位',
      headers: {
        code: '職缺代號',
        focus: '核心占比',
        resp: '工作日常 (Daily)',
        edu: '學歷/經驗',
        skill: '必備技能',
        trait: '人格特質',
        salary: '薪資與升遷'
      }
    },
    p4: {
      title: '菁英團隊',
      subtitle: '與最聰明的人一起工作'
    },
    p5: {
      title: '潛能測驗',
      subtitle: 'AI 分析你的供應鏈基因',
      question: '情境題',
      result_title: '分析完成',
      result_desc: '根據演算法，您最適合的角色是：',
      restart: '重新測驗',
      next_step: '前往挑戰',
      cheat_sheet: '術語白話文'
    },
    p6: {
      title: '加入我們',
      game_title: '模擬面試挑戰',
      game_desc: '回答正確可獲得優先面試權！(OTD > 97% 是你的目標)',
      form_title: '投遞履歷',
      name: '姓名',
      email: '電子郵件',
      msg: '給我們的話',
      submit: '確認送出',
      success: '發送成功！記得在履歷強調你的 OTD 達成率！',
      ai_coach: 'Gemini AI 面試教練',
      ai_coach_desc: '分析答案並提供專業建議',
      ai_analyzing: 'Gemini 正在分析你的面試表現...',
      ai_followup: '✨ AI 追問挑戰：'
    }
  },
  en: {
    nav: { next: 'Next', prev: 'Back', start: 'Start Journey' },
    p1: {
      welcome: 'Welcome to',
      subtitle: 'Best Starting Point for Business Grads',
      placeholder: 'Enter your name',
      btn: 'Start Career Map'
    },
    p2: {
      title: 'Why ASUS?',
      video_title: 'ASUS Vision',
      transcript_title: 'Transcript',
      transcript_desc: 'Click transcript to jump',
      video_placeholder: 'Please load your interview video file',
      load_video_btn: 'Select Video File (.mp4)',
      features_title: 'Grad Benefits',
      f1: 'Top Choice', f1_desc: 'Product-oriented, friendly to business majors',
      f2: 'Competitive Pay', f2_desc: 'Reach 52K in 3 years',
      f3: 'Clear Path', f3_desc: 'PM → PMM → Manager',
      freshman_guide: {
        title: 'Freshman Guide (6-12 Months Roadmap)',
        step1: { title: 'Step 1', desc: 'Take Supply Chain/PM courses\n(Group Project OTD > 95%)' },
        step2: { title: 'Step 2', desc: 'Get PMP/SCOR Certified\n(Salary Boost Leverage)' },
        step3: { title: 'Step 3', desc: 'Master Excel + Power BI\n(Simulate NPIMP Flow)' },
        step4: { title: 'Step 4', desc: 'Apply Internship/Job\n(Highlight Tracking Cases)' }
      }
    },
    pTerms: {
      title: 'Industry Term Cards',
      subtitle: 'Click card to flip for definition',
      hint: 'Click to Flip'
    },
    p3: {
      title: 'Role Insights',
      subtitle: 'Select two roles to compare in detail',
      select_1: 'Select First Role',
      select_2: 'Select Second Role',
      headers: {
        code: 'Job Code',
        focus: 'Core Mix',
        resp: 'Daily Routine',
        edu: 'Edu / Exp',
        skill: 'Key Skills',
        trait: 'Traits',
        salary: 'Salary & Path'
      }
    },
    p4: {
      title: 'Elite Team',
      subtitle: 'Work with the brightest minds'
    },
    p5: {
      title: 'Potential Test',
      subtitle: 'AI Analysis of your Supply Chain DNA',
      question: 'Scenario',
      result_title: 'Analysis Complete',
      result_desc: 'According to the algorithm, your best fit is:',
      restart: 'Restart',
      next_step: 'Go to Challenge',
      cheat_sheet: 'Term Decoder'
    },
    p6: {
      title: 'Join Us',
      game_title: 'Interview Challenge',
      game_desc: 'Answer correctly for priority review! (Target OTD > 97%)',
      form_title: 'Apply Now',
      name: 'Name',
      email: 'Email',
      msg: 'Message',
      submit: 'Submit',
      success: 'Sent successfully! Remember to highlight OTD rates in your resume!',
      ai_coach: 'Gemini AI Coach',
      ai_coach_desc: 'Analyzing answer & providing tips',
      ai_analyzing: 'Gemini is analyzing your performance...',
      ai_followup: '✨ AI Follow-up Question:'
    }
  }
};

const FLASHCARDS_DATA = [
  { term: 'User-centric thinking', def_en: 'Designing products or services with the user\'s needs and experience as the primary focus.', def_zh: '以用戶需求和體驗為首要考量來設計產品或服務。', category: 'Mindset' },
  { term: 'Gaming ecosystem', def_en: 'The interconnected network of games, platforms, players, and services that support gaming.', def_zh: '支持遊戲運作的遊戲、平台、玩家和服務的互聯網絡。', category: 'Market' },
  { term: 'Real-time resource management', def_en: 'Monitoring and adjusting resources immediately as needs or conditions change.', def_zh: '隨著需求或條件變化，立即監控並調整資源分配。', category: 'Operations' },
  { term: 'NPIMP Flow', def_en: 'A specific workflow or process framework (typically refers to planning or operational flow).', def_zh: '特定的工作流程或程序框架（通常指新產品導入量產規劃或營運流程）。', category: 'Process' },
  { term: 'Rolling Forecast', def_en: 'Continuously updated financial or operational forecasts, extending beyond fixed periods.', def_zh: '持續更新的財務或營運預測，範圍延伸至固定週期之外。', category: 'Finance/Ops' },
  { term: 'Dashboard Reporting', def_en: 'Visual displays of key metrics and data for quick insights and monitoring.', def_zh: '關鍵指標和數據的視覺化顯示，用於快速洞察和監控。', category: 'Tools' },
  { term: 'Power BI', def_en: 'Microsoft\'s business analytics tool for creating interactive reports and dashboards.', def_zh: '微軟的商業分析工具，用於建立互動式報表和儀表板。', category: 'Tools' },
  { term: 'User Story', def_en: 'A brief description of a software feature from an end-user perspective, used in Agile development.', def_zh: '敏捷開發中，從終端用戶角度對軟體功能的簡短描述。', category: 'Agile' },
  { term: 'Agile/Scrum', def_en: 'Agile: iterative approach; Scrum: structured framework within Agile for organizing work into sprints.', def_zh: '敏捷：迭代式專案管理方法；Scrum：敏捷中的結構化框架，將工作組織成衝刺 (Sprints)。', category: 'Agile' },
];

const QUIZ_QUESTIONS = [
  {
    id: 1,
    q_zh: '如果你是 PM，遇到「缺料」導致產線停擺，你第一時間會？',
    q_en: 'If material shortage stops the line, what do you do first?',
    options: [
      { text_zh: '召開異常應變會議，協調替代料 (RD/PUR)', text_en: 'Emergency meeting, find alternative (RD/PUR)', score: ROLES.SA11425 },
      { text_zh: '打開 Excel 撈庫存數據，確認影響範圍', text_en: 'Check Excel inventory data for impact', score: ROLES.SA10023 },
      { text_zh: '評估對市場新品上市 (NPI) 的衝擊', text_en: 'Assess impact on NPI launch', score: ROLES.SA10125 },
      { text_zh: '檢查系統參數是否設定錯誤', text_en: 'Check system parameters', score: ROLES.AD11903 },
    ]
  },
  {
    id: 2,
    q_zh: '你覺得自己最大的優勢是？(核心能力占比)',
    q_en: 'What is your biggest strength? (Core mix)',
    options: [
      { text_zh: '溝通協調 (60%) - 喜歡跟人喬事情', text_en: 'Communication (60%) - Negotiation', score: ROLES.SA11425 },
      { text_zh: '數據分析 (30%) - Excel/Pivot Table 是強項', text_en: 'Data Analysis (30%) - Excel Expert', score: ROLES.SA10023 },
      { text_zh: '市場洞察 - 喜歡研究競品與策略', text_en: 'Market Insight - Strategy & Trends', score: ROLES.SA10125 },
      { text_zh: '邏輯優化 - 喜歡改善流程與系統', text_en: 'Logic Optimization - Process Improvement', score: ROLES.AD11903 },
    ]
  },
  {
    id: 3,
    q_zh: '關於「工作日常」，你比較能接受哪種挑戰？',
    q_en: 'Which daily challenge fits you?',
    options: [
      { text_zh: '08:00 晨會確認產能，隨時應對突發狀況', text_en: '08:00 Morning meeting, handling emergencies', score: ROLES.SA11425 },
      { text_zh: '整天盯著 Dashboard，對數字極度敏感', text_en: 'Staring at Dashboard, sensitive to numbers', score: ROLES.SA10023 },
      { text_zh: '籌辦大型展覽，規劃產品 Roadmap', text_en: 'Organizing expos, planning Roadmap', score: ROLES.SA10125 },
      { text_zh: '將業務需求轉化為系統規格 (User Story)', text_en: 'Translating needs to User Stories', score: ROLES.AD11903 },
    ]
  },
  {
    id: 4,
    q_zh: '對於未來的「職涯路徑」，你期待的是？',
    q_en: 'What is your expected career path?',
    options: [
      { text_zh: '2-3年升 PMM，成為供應鏈經理', text_en: 'PMM in 2-3 yrs, SC Manager', score: ROLES.SA11425 },
      { text_zh: '成為數據營運專家，轉任 Sales PM', text_en: 'Data Ops Expert -> Sales PM', score: ROLES.SA10023 },
      { text_zh: '負責產品 P&L，掌握產品生殺大權', text_en: 'Own Product P&L', score: ROLES.SA10125 },
      { text_zh: '成為數位轉型顧問或 IT 主管', text_en: 'Digital Transformation Consultant', score: ROLES.AD11903 },
    ]
  }
];

const JOB_DATA = {
  [ROLES.SA11425]: {
    code: 'SA11425',
    icon: <Package size={40} />,
    title_zh: 'Fulfillment PM (機構/料件)', title_en: 'Fulfillment PM (Mech)',
    category_zh: '供應鏈管理', category_en: 'Supply Chain Mgmt',
    color: 'from-orange-400 to-red-500',
    focus_zh: '溝通 60% / 數據 30% / 邏輯 10%', focus_en: 'Comm 60% / Data 30% / Logic 10%',
    resp_zh: ['08:00 晨會產能確認', '10:00 Tooling 追蹤', '14:00 異常應變'],
    resp_en: ['08:00 Capacity Check', '10:00 Tooling Tracking', '14:00 Emergency Response'],
    edu_zh: '大學、碩士 (商管可)', edu_en: 'Bachelor/Master (Business ok)',
    skill_zh: ['Excel (Pivot/VBA)', '跨部門協調', 'NPIMP 流程'],
    skill_en: ['Excel (Pivot/VBA)', 'Cross-dept Comm', 'NPIMP Flow'],
    trait_zh: '抗壓性高 (9hr戰鬥)', trait_en: 'High Resilience',
    salary_zh: '月薪 30K-52K (2-3年升 PMM)', salary_en: '30K-52K/mo (PMM in 2-3yrs)',
  },
  [ROLES.SA10023]: {
    code: 'SA10023',
    icon: <TrendingUp size={40} />,
    title_zh: 'Fulfillment PM (主機板)', title_en: 'Fulfillment PM (MB)',
    category_zh: '產銷協調', category_en: 'Operation',
    color: 'from-blue-400 to-indigo-500',
    focus_zh: '數據 50% / 溝通 40% / 系統 10%', focus_en: 'Data 50% / Comm 40% / Sys 10%',
    resp_zh: ['滾動式預測 (Rolling Forecast)', 'Dashboard 報告', '庫存水位監控'],
    resp_en: ['Rolling Forecast', 'Dashboard Reporting', 'Inventory Monitoring'],
    edu_zh: '大學以上 (依能力敘薪)', edu_en: 'Bachelor+ (Based on ability)',
    skill_zh: ['Excel (高階樞紐)', '數據敏感度', 'Power BI'],
    skill_en: ['Excel (Adv Pivot)', 'Data Sensitivity', 'Power BI'],
    trait_zh: '對數字敏感、邏輯清晰', trait_en: 'Number Sensitive, Logical',
    salary_zh: '月薪 30K-52K (年終1-3個月)', salary_en: '30K-52K/mo (1-3mo Bonus)',
  },
  [ROLES.SA10125]: {
    code: 'SA10125',
    icon: <Monitor size={40} />,
    title_zh: 'Product Manager (Mini PC)', title_en: 'Product Manager (Mini PC)',
    category_zh: '產品市場策略', category_en: 'Product Strategy',
    color: 'from-purple-400 to-pink-500',
    focus_zh: '策略 50% / 行銷 30% / 溝通 20%', focus_en: 'Strat 50% / Mkt 30% / Comm 20%',
    resp_zh: ['產品定義 (Roadmap)', '行銷策略 (展覽)', '教育訓練'],
    resp_en: ['Product Roadmap', 'Marketing (Expo)', 'Training'],
    edu_zh: '碩士以上 (歡迎新鮮人)', edu_en: 'Master+ (Fresh grads welcome)',
    skill_zh: ['英文簡報 (Pitch)', '市場調研', 'SWOT分析'],
    skill_en: ['English Pitch', 'Market Research', 'SWOT'],
    trait_zh: '具備創意思維、獨立', trait_en: 'Creative, Independent',
    salary_zh: '月薪 30K起 (高績效獎金)', salary_en: '30K+ (High Bonus)',
  },
  [ROLES.AD11903]: {
    code: 'AD11903',
    icon: <Database size={40} />,
    title_zh: 'CMS/CRM Product Manager', title_en: 'CMS/CRM Product Manager',
    category_zh: '數位轉型/系統', category_en: 'Digital Transformation',
    color: 'from-green-400 to-teal-500',
    focus_zh: '系統 50% / 流程 30% / 溝通 20%', focus_en: 'Sys 50% / Process 30% / Comm 20%',
    resp_zh: ['系統規劃 (User Story)', '轉型推動', '跨部門協作'],
    resp_en: ['System Spec (User Story)', 'Transformation', 'Cross-dept'],
    edu_zh: '大學以上 (需跨國/客服經驗)', edu_en: 'Bachelor+ (Global/Service exp)',
    skill_zh: ['Spec 撰寫', '流程圖', 'Agile/Scrum'],
    skill_en: ['Spec Writing', 'Flowchart', 'Agile/Scrum'],
    trait_zh: '用戶導向 (User-Centric)', trait_en: 'User-Centric',
    salary_zh: '月薪 40K起 (面議)', salary_en: '40K+ (Negotiable)',
  }
};

const INTERVIEW_QA = [
  {
    q_zh: "解釋一下你理解的 OTD (On-Time Delivery) 是什麼？",
    q_en: "Explain OTD (On-Time Delivery).",
    a_zh: ["只要今天出貨就算準時", "準時交貨率，目標 > 97% (100單只能晚3單)", "老闆說幾點就幾點", "看心情決定"],
    a_en: ["Delivery today is fine", "On-time rate, Target > 97%", "Whatever boss says", "Depends on mood"],
    correct: 1
  },
  {
    q_zh: "什麼是 NPIMP？在供應鏈中代表什麼？",
    q_en: "What is NPIMP in supply chain?",
    a_zh: ["一種新的程式語言", "新產品量產導入 (New Product Intro to Mass Production)", "公司內部的社團名稱", "不重要，略過"],
    a_en: ["New Code", "New Product Intro to Mass Production", "Club Name", "Skip"],
    correct: 1
  },
  {
    q_zh: "如果「備料充足率」太低，會造成什麼後果？",
    q_en: "Consequence of low supply sufficiency rate?",
    a_zh: ["生產線停線 (Line Down)", "倉庫會很空，很開心", "可以提早下班", "沒什麼影響"],
    a_en: ["Line Down", "Empty warehouse, happy", "Leave early", "No impact"],
    correct: 0
  },
  {
    q_zh: "面試時主管問：「你如何追蹤延遲案例？」你該強調？",
    q_en: "How to track delay cases? Emphasize?",
    a_zh: ["我很會催人", "使用 Dashboard 監控異常並解決時效 < 48hr", "我都打電話罵廠商", "我都用記事本記下來"],
    a_en: ["I push people", "Dashboard & Resolve < 48hr", "Scold vendors", "Use notepad"],
    correct: 1
  },
  {
    q_zh: "什麼是「呆滯料」？目標應控制在多少？",
    q_en: "What is 'Dead Stock'? Target?",
    a_zh: ["發呆的員工", "賣不掉的舊庫存，目標 < 5%", "壞掉的機器", "越多越好"],
    a_en: ["Lazy staff", "Unsold inventory, Target < 5%", "Broken machine", "More is better"],
    correct: 1
  }
];

const TERMS = [
  { term: 'NPIMP', desc_zh: '新產品開始生產前，所有零件都準備好的確認清單 (確保新品不缺料)', desc_en: 'Checklist to ensure all parts are ready before mass production.' },
  { term: 'RDPUR', desc_zh: '模具/設備做好了，可以開始大量生產的通知', desc_en: 'Notification that tooling is ready for mass production.' },
  { term: 'OTD', desc_zh: '準時交貨率 (On-Time Delivery)，97% 就是 100 單只晚 3 單', desc_en: 'On-Time Delivery rate. Target > 97%.' },
  { term: 'SKU', desc_zh: '單一產品型號，像 iPhone 15 Pro 就是一個 SKU', desc_en: 'Stock Keeping Unit (e.g., iPhone 15 Pro is one SKU).' },
  { term: 'BOM', desc_zh: '產品零件清單 + 成本 (像樂高說明書)', desc_en: 'Bill of Materials (Recipe/Parts list + Cost).' },
  { term: 'EMS', desc_zh: '代工廠 (如鴻海)，幫你生產但不是你家的工廠', desc_en: 'Electronics Manufacturing Services (Contract Manufacturers).' },
];

const TEAM_MEMBERS = [
  { 
    name: '古凱升 Kai Kusuma', 
    role_zh: 'Team Lead (組長)', role_en: 'Team Lead',
    desc_zh: '國企系4年級 (111212037)。負責統籌、影片與腳本製作、分析、參與拍攝。', 
    desc_en: 'IBS4 (111212037). Coordination, Video & Script, Analysis, Filming.', 
    color: 'bg-orange-500' 
  },
  { 
    name: '林雨柔 Olivia Lin', 
    role_zh: 'Web Designer (網頁設計)', role_en: 'Web Designer',
    desc_zh: '電機系4年級 (111323079)。負責網頁設計與製作、參與拍攝。', 
    desc_en: 'EE4 (111323079). Web Design & Dev, Filming.', 
    color: 'bg-blue-500' 
  },
  { 
    name: '王怡婷 Tina Wang', 
    role_zh: 'Content Creator (內容製作)', role_en: 'Content Creator',
    desc_zh: '國企系3年級 (112212015)。負責影片與腳本製作、職務分析、參與拍攝。', 
    desc_en: 'IBS3 (112212015). Video & Script, Job Analysis, Filming.', 
    color: 'bg-purple-500' 
  },
  { 
    name: '張博凱 Sinclair Chang', 
    role_zh: 'Web Developer (網頁開發)', role_en: 'Web Developer',
    desc_zh: '財金系2年級 (113214066)。負責網頁設計與製作、參與拍攝。', 
    desc_en: 'FIN2 (113214066). Web Design & Dev, Filming.', 
    color: 'bg-green-500' 
  }
];

const callGeminiCoach = async (question: string, userAnswer: string, isCorrect: boolean) => {
  const apiKey = ""; // Provided at runtime
  const prompt = `
    你是一位專業的科技業面試教練，正在指導一位應徵華碩產品經理 (PM) 的新鮮人。
    
    情境：
    面試問題：${question}
    使用者的回答：${userAnswer}
    回答狀態：${isCorrect ? '正確' : '錯誤/不完全正確'}

    請提供簡短的指導 (約 50-80 字)：
    1. 為什麼這個回答是好/不好的？
    2. 在真實面試中，如何進一步闡述這個觀點來加分？
    3. 給出一個簡短的 "Follow-up Question" (追問) 讓使用者思考。

    請用鼓勵且專業的語氣，使用繁體中文回答。
  `;

  try {
    const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-preview-09-2025:generateContent?key=${apiKey}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        contents: [{ parts: [{ text: prompt }] }]
      })
    });
    
    if (!response.ok) throw new Error('API Error');
    const data = await response.json();
    return data.candidates?.[0]?.content?.parts?.[0]?.text || "AI 暫時無法回應，請稍後再試。";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "AI 連線異常，無法提供建議。";
  }
};

// Page Components
const Page1_Landing = ({ darkMode, t, isZh, userName, setUserName, nextPage }: any) => {
  const [localName, setLocalName] = useState(userName);
  const primaryBtn = `px-6 py-2 rounded-full font-bold transition-all duration-300 transform hover:scale-105 ${darkMode ? 'bg-gradient-to-r from-cyan-500 to-blue-500 text-white hover:shadow-cyan-500/50 shadow-lg' : 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white hover:shadow-blue-500/30 shadow-lg'}`;

  return (
    <div className="flex flex-col items-center justify-center min-h-[80vh] text-center p-6 relative overflow-hidden">
      <div className={`absolute top-20 left-10 w-64 h-64 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse ${darkMode ? 'bg-purple-500' : 'bg-blue-300'}`}></div>
      <div className={`absolute top-40 right-10 w-64 h-64 rounded-full mix-blend-multiply filter blur-3xl opacity-20 ${darkMode ? 'bg-cyan-500' : 'bg-pink-300'}`}></div>

      <h1 className="text-6xl md:text-8xl font-black mb-4 tracking-tighter bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600">
        ASUS Portal
      </h1>
      <p className={`text-xl md:text-2xl mb-12 ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
        {t.p1.subtitle}
      </p>

      <div className="w-full max-w-md space-y-6 z-10">
        <div className="relative group">
          <input 
            type="text" 
            value={localName}
            onChange={(e) => setLocalName(e.target.value)}
            placeholder={t.p1.placeholder}
            className={`w-full p-4 text-center text-lg rounded-2xl outline-none transition-all duration-300 border-2 ${darkMode ? 'bg-slate-800/50 border-slate-700 focus:border-cyan-400 text-white placeholder-slate-500' : 'bg-white border-gray-200 focus:border-blue-500 text-gray-800'}`}
          />
        </div>
        
        <button 
          onClick={() => {
            if (localName.trim()) {
              setUserName(localName);
              nextPage();
            } else {
              alert(isZh ? "請輸入姓名" : "Please enter your name");
            }
          }}
          className={`${primaryBtn} w-full text-lg flex items-center justify-center gap-2`}
        >
          {t.p1.btn} <ArrowRight size={20} />
        </button>
      </div>
    </div>
  );
};

const Page2_About = ({ darkMode, t, isZh, cardClass }: any) => {
  const [player, setPlayer] = useState(null);
  const [currentTime, setCurrentTime] = useState(0);
  const [apiLoaded, setApiLoaded] = useState(false);
  const transcriptRef = useRef(null);
  const videoId = "6Kf0C5FjTOk"; 

  useEffect(() => {
    if (document.querySelector('script[src="https://www.youtube.com/iframe_api"]')) {
      if ((window as any).YT && (window as any).YT.Player) {
        setApiLoaded(true);
      } else {
        (window as any).onYouTubeIframeAPIReady = () => setApiLoaded(true);
      }
      return;
    }

    const tag = document.createElement('script');
    tag.src = "https://www.youtube.com/iframe_api";
    const firstScriptTag = document.getElementsByTagName('script')[0];
    firstScriptTag.parentNode?.insertBefore(tag, firstScriptTag);
    
    (window as any).onYouTubeIframeAPIReady = () => {
      setApiLoaded(true);
    };
  }, []);

  useEffect(() => {
    const container = document.getElementById('youtube-player');
    if (apiLoaded && !player && container) {
      try {
        const newPlayer = new (window as any).YT.Player('youtube-player', {
          height: '100%',
          width: '100%',
          videoId: videoId,
          playerVars: {
            'playsinline': 1,
            'controls': 1
          }
        });
        setPlayer(newPlayer);
      } catch (error) {
        console.error("Error initializing YouTube player:", error);
      }
    }
  }, [apiLoaded, player]);

  useEffect(() => {
    const interval = setInterval(() => {
      if (player && (player as any).getCurrentTime && typeof (player as any).getCurrentTime === 'function') {
        try {
          setCurrentTime((player as any).getCurrentTime());
        } catch (error) {
          console.error("Error getting current time:", error);
        }
      }
    }, 500);
    return () => clearInterval(interval);
  }, [player]);

  const handleTranscriptClick = (startTime: number) => {
    if (player && typeof (player as any).seekTo === 'function') {
      (player as any).seekTo(startTime);
    }
  };

  return (
    <div className="space-y-8">
      <div className="text-center mb-8">
        <h2 className="text-4xl font-bold mb-2">{t.p2.title}</h2>
        <p className={`text-lg ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>{t.p2.video_title}</p>
      </div>

      <div className={`${cardClass} rounded-2xl overflow-hidden`}>
        <div id="youtube-player" className="w-full aspect-video"></div>
      </div>

      <div className={`${cardClass} rounded-2xl p-6`}>
        <h3 className="text-xl font-bold mb-4">{t.p2.transcript_title}</h3>
        <p className={`text-sm mb-4 ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>{t.p2.transcript_desc}</p>
        <div ref={transcriptRef} className="space-y-2 max-h-64 overflow-y-auto">
          {TRANSCRIPT_DATA.map((item, idx) => (
            <div
              key={idx}
              onClick={() => handleTranscriptClick(item.start)}
              className={`p-3 rounded-lg cursor-pointer transition-all ${
                currentTime >= item.start && currentTime < item.end
                  ? darkMode ? 'bg-cyan-500/20 border-l-4 border-cyan-500' : 'bg-blue-500/10 border-l-4 border-blue-500'
                  : darkMode ? 'hover:bg-slate-700/50' : 'hover:bg-gray-100'
              }`}
            >
              <p className="font-bold text-sm">{item.speaker}</p>
              <p className="text-sm">{isZh ? item.zh : item.en}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {[
          { title: t.p2.f1, desc: t.p2.f1_desc, icon: <Award size={32} /> },
          { title: t.p2.f2, desc: t.p2.f2_desc, icon: <TrendingUp size={32} /> },
          { title: t.p2.f3, desc: t.p2.f3_desc, icon: <Target size={32} /> },
        ].map((feature, idx) => (
          <div key={idx} className={`${cardClass} rounded-2xl p-6 text-center`}>
            <div className="flex justify-center mb-4 text-cyan-400">{feature.icon}</div>
            <h4 className="font-bold mb-2">{feature.title}</h4>
            <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>{feature.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

const Page2_5_Terms = ({ darkMode, t, isZh, cardClass }: any) => {
  const [flipped, setFlipped] = useState<{ [key: number]: boolean }>({});

  return (
    <div className="space-y-8">
      <div className="text-center mb-8">
        <h2 className="text-4xl font-bold mb-2">{t.pTerms.title}</h2>
        <p className={`text-lg ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>{t.pTerms.subtitle}</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {FLASHCARDS_DATA.map((card, idx) => (
          <div
            key={idx}
            onClick={() => setFlipped({ ...flipped, [idx]: !flipped[idx] })}
            className={`${cardClass} rounded-2xl p-8 h-48 flex items-center justify-center cursor-pointer transition-all transform hover:scale-105`}
          >
            <div className="text-center">
              {!flipped[idx] ? (
                <div>
                  <p className="text-2xl font-bold mb-2">{card.term}</p>
                  <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>{t.pTerms.hint}</p>
                </div>
              ) : (
                <div>
                  <p className="text-sm mb-4">{isZh ? card.def_zh : card.def_en}</p>
                  <p className={`text-xs ${darkMode ? 'text-gray-500' : 'text-gray-500'}`}>{card.category}</p>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

const Page3_Jobs = ({ darkMode, t, isZh, cardClass }: any) => {
  const [selected1, setSelected1] = useState(ROLES.SA11425);
  const [selected2, setSelected2] = useState(ROLES.SA10023);

  const job1 = JOB_DATA[selected1 as keyof typeof JOB_DATA];
  const job2 = JOB_DATA[selected2 as keyof typeof JOB_DATA];

  return (
    <div className="space-y-8">
      <div className="text-center mb-8">
        <h2 className="text-4xl font-bold mb-2">{t.p3.title}</h2>
        <p className={`text-lg ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>{t.p3.subtitle}</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block font-bold mb-2">{t.p3.select_1}</label>
          <select
            value={selected1}
            onChange={(e) => setSelected1(e.target.value)}
            className={`w-full p-3 rounded-lg border-2 ${darkMode ? 'bg-slate-800 border-slate-700' : 'bg-white border-gray-200'}`}
          >
            {Object.values(ROLES).map(role => (
              <option key={role} value={role}>{JOB_DATA[role as keyof typeof JOB_DATA].title_zh}</option>
            ))}
          </select>
        </div>

        <div>
          <label className="block font-bold mb-2">{t.p3.select_2}</label>
          <select
            value={selected2}
            onChange={(e) => setSelected2(e.target.value)}
            className={`w-full p-3 rounded-lg border-2 ${darkMode ? 'bg-slate-800 border-slate-700' : 'bg-white border-gray-200'}`}
          >
            {Object.values(ROLES).map(role => (
              <option key={role} value={role}>{JOB_DATA[role as keyof typeof JOB_DATA].title_zh}</option>
            ))}
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {[job1, job2].map((job, idx) => (
          <div key={idx} className={`${cardClass} rounded-2xl p-6`}>
            <div className="flex items-center gap-3 mb-4">
              <div className="text-cyan-400">{job.icon}</div>
              <div>
                <h3 className="font-bold">{isZh ? job.title_zh : job.title_en}</h3>
                <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>{isZh ? job.category_zh : job.category_en}</p>
              </div>
            </div>

            <div className="space-y-4 text-sm">
              <div>
                <p className="font-bold">{t.p3.headers.code}</p>
                <p>{job.code}</p>
              </div>
              <div>
                <p className="font-bold">{t.p3.headers.focus}</p>
                <p>{isZh ? job.focus_zh : job.focus_en}</p>
              </div>
              <div>
                <p className="font-bold">{t.p3.headers.resp}</p>
                <ul className="list-disc list-inside">{(isZh ? job.resp_zh : job.resp_en).map((r, i) => <li key={i}>{r}</li>)}</ul>
              </div>
              <div>
                <p className="font-bold">{t.p3.headers.salary}</p>
                <p>{isZh ? job.salary_zh : job.salary_en}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

const Page4_Team = ({ darkMode, t, isZh, cardClass }: any) => {
  return (
    <div className="space-y-8">
      <div className="text-center mb-8">
        <h2 className="text-4xl font-bold mb-2">{t.p4.title}</h2>
        <p className={`text-lg ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>{t.p4.subtitle}</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {TEAM_MEMBERS.map((member, idx) => (
          <div key={idx} className={`${cardClass} rounded-2xl p-6`}>
            <div className={`w-16 h-16 rounded-full ${member.color} mb-4 flex items-center justify-center text-white font-bold text-2xl`}>
              {member.name.charAt(0)}
            </div>
            <h3 className="font-bold text-lg mb-1">{member.name}</h3>
            <p className="text-sm font-bold text-cyan-400 mb-2">{isZh ? member.role_zh : member.role_en}</p>
            <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>{isZh ? member.desc_zh : member.desc_en}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

const Page5_Quiz = ({ darkMode, t, isZh, cardClass, quizStep, setQuizStep, quizScores, setQuizScores, quizResult, setQuizResult }: any) => {
  if (quizResult) {
    const topRole = Object.entries(quizScores).reduce((a, b) => quizScores[a[0] as keyof typeof quizScores] > quizScores[b[0] as keyof typeof quizScores] ? a : b)[0];
    const topJob = JOB_DATA[topRole as keyof typeof JOB_DATA];

    return (
      <div className="space-y-8 text-center">
        <h2 className="text-4xl font-bold">{t.p5.result_title}</h2>
        <div className={`${cardClass} rounded-2xl p-8`}>
          <p className="text-lg mb-4">{t.p5.result_desc}</p>
          <h3 className="text-3xl font-bold mb-2">{isZh ? topJob.title_zh : topJob.title_en}</h3>
          <p className={`text-lg mb-6 ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>{isZh ? topJob.category_zh : topJob.category_en}</p>
          <button
            onClick={() => {
              setQuizStep(0);
              setQuizResult(null);
              setQuizScores({ [ROLES.SA11425]: 0, [ROLES.SA10023]: 0, [ROLES.SA10125]: 0, [ROLES.AD11903]: 0 });
            }}
            className="px-6 py-2 rounded-full bg-cyan-500 text-white font-bold hover:bg-cyan-600"
          >
            {t.p5.restart}
          </button>
        </div>
      </div>
    );
  }

  const question = QUIZ_QUESTIONS[quizStep];

  return (
    <div className="space-y-8">
      <div className="text-center mb-8">
        <h2 className="text-4xl font-bold mb-2">{t.p5.title}</h2>
        <p className={`text-lg ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>{t.p5.subtitle}</p>
      </div>

      <div className={`${cardClass} rounded-2xl p-8`}>
        <p className="text-xl font-bold mb-6">{isZh ? question.q_zh : question.q_en}</p>
        <div className="space-y-3">
          {question.options.map((option, idx) => (
            <button
              key={idx}
              onClick={() => {
                setQuizScores({
                  ...quizScores,
                  [option.score]: quizScores[option.score as keyof typeof quizScores] + 1
                });
                if (quizStep < QUIZ_QUESTIONS.length - 1) {
                  setQuizStep(quizStep + 1);
                } else {
                  setQuizResult(true);
                }
              }}
              className={`w-full p-4 rounded-lg text-left transition-all ${darkMode ? 'bg-slate-800 hover:bg-slate-700' : 'bg-gray-100 hover:bg-gray-200'}`}
            >
              {isZh ? option.text_zh : option.text_en}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

const Page6_Join = ({ darkMode, t, isZh, cardClass }: any) => {
  const [formData, setFormData] = useState({ name: '', email: '', msg: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.name && formData.email) {
      setSubmitted(true);
      setTimeout(() => setSubmitted(false), 3000);
      setFormData({ name: '', email: '', msg: '' });
    }
  };

  return (
    <div className="space-y-8">
      <div className="text-center mb-8">
        <h2 className="text-4xl font-bold mb-2">{t.p6.title}</h2>
      </div>

      <div className={`${cardClass} rounded-2xl p-8`}>
        <h3 className="text-2xl font-bold mb-4">{t.p6.form_title}</h3>
        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="text"
            placeholder={t.p6.name}
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            className={`w-full p-3 rounded-lg border-2 ${darkMode ? 'bg-slate-800 border-slate-700' : 'bg-white border-gray-200'}`}
          />
          <input
            type="email"
            placeholder={t.p6.email}
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            className={`w-full p-3 rounded-lg border-2 ${darkMode ? 'bg-slate-800 border-slate-700' : 'bg-white border-gray-200'}`}
          />
          <textarea
            placeholder={t.p6.msg}
            value={formData.msg}
            onChange={(e) => setFormData({ ...formData, msg: e.target.value })}
            className={`w-full p-3 rounded-lg border-2 h-32 ${darkMode ? 'bg-slate-800 border-slate-700' : 'bg-white border-gray-200'}`}
          />
          <button
            type="submit"
            className="w-full px-6 py-3 rounded-full bg-gradient-to-r from-cyan-500 to-blue-500 text-white font-bold hover:shadow-lg"
          >
            {t.p6.submit}
          </button>
        </form>
        {submitted && <p className="text-center text-green-500 mt-4">{t.p6.success}</p>}
      </div>
    </div>
  );
};

export default function Home() {
  const [page, setPage] = useState(0);
  const [lang, setLang] = useState('zh');
  const [darkMode, setDarkMode] = useState(true);
  const [userName, setUserName] = useState('');
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [quizStep, setQuizStep] = useState(0);
  const [quizScores, setQuizScores] = useState({ [ROLES.SA11425]: 0, [ROLES.SA10023]: 0, [ROLES.SA10125]: 0, [ROLES.AD11903]: 0 });
  const [quizResult, setQuizResult] = useState(null);

  const t = TEXT[lang as keyof typeof TEXT];
  const isZh = lang === 'zh';
  const themeClass = darkMode ? 'bg-slate-950 text-white' : 'bg-gray-50 text-slate-900';
  const cardClass = darkMode 
    ? 'bg-slate-900/60 border border-slate-700 backdrop-blur-md shadow-lg shadow-cyan-500/10' 
    : 'bg-white/80 border border-gray-200 backdrop-blur-md shadow-xl shadow-blue-500/5';

  const menuItems = [
    { index: 0, label: isZh ? '首頁' : 'Home' },
    { index: 1, label: t.p2.title },
    { index: 2, label: t.pTerms.title },
    { index: 3, label: t.p3.title },
    { index: 4, label: t.p4.title },
    { index: 5, label: t.p5.title },
    { index: 6, label: t.p6.title },
  ];

  const nextPage = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setPage(p => p + 1);
  };

  const prevPage = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setPage(p => Math.max(0, p - 1));
  };

  return (
    <div className={`${themeClass} min-h-screen flex flex-col transition-colors duration-300`}>
      <nav className={`fixed top-0 left-0 w-full z-50 backdrop-blur-md border-b ${darkMode ? 'bg-slate-950/80 border-slate-800' : 'bg-gray-50/80 border-gray-200'}`}>
        <div className="max-w-7xl mx-auto px-4 md:px-8 py-4 flex justify-between items-center">
          <div className="relative">
            <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="p-2 rounded-full hover:bg-gray-500/10 transition-colors">
              <Menu size={24} />
            </button>
            {isMenuOpen && (
              <>
                <div className="fixed inset-0 z-[-1]" onClick={() => setIsMenuOpen(false)}></div>
                <div className={`absolute top-full left-0 mt-4 w-64 rounded-2xl shadow-2xl overflow-hidden border backdrop-blur-xl animate-fade-in-up origin-top-left p-2 flex flex-col gap-1
                  ${darkMode ? 'bg-slate-900/95 border-slate-700' : 'bg-white/95 border-gray-200'}
                `}>
                  <div className="px-4 py-2 text-xs font-bold opacity-40 uppercase tracking-widest border-b border-gray-500/20 mb-2">
                    {isZh ? '快速導航' : 'NAVIGATION'}
                  </div>
                  {menuItems.map((item) => (
                    <button
                      key={item.index}
                      onClick={() => {
                        setPage(item.index);
                        setIsMenuOpen(false);
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                      }}
                      className={`text-left px-4 py-3 rounded-xl transition-all font-bold text-sm flex items-center gap-3
                        ${page === item.index 
                          ? (darkMode ? 'bg-cyan-500/20 text-cyan-400' : 'bg-blue-500/10 text-blue-600')
                          : 'hover:bg-slate-500/10 opacity-70 hover:opacity-100'}
                      `}
                    >
                      <span className={`text-xs p-1 rounded-md w-6 h-6 flex items-center justify-center font-mono ${page === item.index ? 'bg-current text-black/50' : 'bg-slate-500/20'}`}>
                        {item.index}
                      </span>
                      {item.label}
                      {page === item.index && <Check size={14} className="ml-auto" />}
                    </button>
                  ))}
                </div>
              </>
            )}
          </div>
          <div className="flex items-center gap-2 font-black text-xl tracking-tighter cursor-pointer" onClick={() => setPage(0)}>
            <div className="w-8 h-8 bg-gradient-to-br from-cyan-400 to-blue-600 rounded-lg flex items-center justify-center text-white">A</div>
            <span className="hidden md:inline">ASUS Portal</span>
            <span className="md:hidden">ASUS</span>
          </div>
        
          <div className="flex items-center gap-3">
            {page > 0 && (
              <div className="hidden md:flex gap-1 mr-4">
                {[1,2,3,4,5,6].map(i => (
                  <div key={i} className={`w-2 h-2 rounded-full transition-all ${page === i ? 'bg-cyan-500 w-6' : 'bg-gray-400/50'}`}></div>
                ))}
              </div>
            )}
            <button onClick={() => setLang(l => l === 'zh' ? 'en' : 'zh')} className="p-2 rounded-full hover:bg-gray-500/10 transition-colors">
              <span className="font-bold text-xs">{lang === 'zh' ? 'EN' : '中'}</span>
            </button>
            <button onClick={() => setDarkMode(!darkMode)} className="p-2 rounded-full hover:bg-gray-500/10 transition-colors">
              {darkMode ? <Sun size={20} /> : <Moon size={20} />}
            </button>
          </div>
        </div>
      </nav>

      <main className="flex-1 w-full max-w-7xl mx-auto pt-20 px-4 md:px-8 relative z-0">
        <div className="w-full relative">
          {page === 0 && <Page1_Landing darkMode={darkMode} t={t} isZh={isZh} userName={userName} setUserName={setUserName} nextPage={nextPage} />}
          {page === 1 && <Page2_About darkMode={darkMode} t={t} isZh={isZh} cardClass={cardClass} />}
          {page === 2 && <Page2_5_Terms darkMode={darkMode} t={t} isZh={isZh} cardClass={cardClass} />}
          {page === 3 && <Page3_Jobs darkMode={darkMode} t={t} isZh={isZh} cardClass={cardClass} />}
          {page === 4 && <Page4_Team darkMode={darkMode} t={t} isZh={isZh} cardClass={cardClass} />}
          {page === 5 && <Page5_Quiz darkMode={darkMode} t={t} isZh={isZh} cardClass={cardClass} quizStep={quizStep} setQuizStep={setQuizStep} quizScores={quizScores} setQuizScores={setQuizScores} quizResult={quizResult} setQuizResult={setQuizResult} />}
          {page === 6 && <Page6_Join darkMode={darkMode} t={t} isZh={isZh} cardClass={cardClass} />}
        </div>
      </main>

      {page > 0 && (
        <div className={`fixed bottom-0 left-0 w-full p-4 backdrop-blur-md border-t z-50 flex justify-between items-center ${darkMode ? 'bg-slate-900/80 border-slate-800' : 'bg-white/80 border-gray-200'}`}>
          <button 
            onClick={prevPage}
            className="flex items-center gap-2 px-4 py-2 rounded-xl hover:bg-gray-500/10 transition disabled:opacity-30"
            disabled={page === 1}
          >
            <ChevronDown className="rotate-90" /> {t.nav.prev}
          </button>
          <span className="text-sm font-bold opacity-40">
            PAGE 0{page} / 06
          </span>
          <button 
            onClick={nextPage}
            className={`flex items-center gap-2 px-6 py-2 rounded-full font-bold text-white transition-all shadow-lg hover:scale-105 disabled:opacity-50 disabled:grayscale
              bg-gradient-to-r from-cyan-500 to-blue-600
            `}
            disabled={page === 6}
          >
             {t.nav.next} <ArrowRight size={18} />
          </button>
        </div>
      )}
    </div>
  );
}

export const profileData = {
  name: 'Avinash Kumar',
  firstName: 'Avinash',
  initials: 'AK',
  availability: 'CSE Student • Open to Internships & Tech Roles',
  locationTag: 'UTTAR PRADESH, INDIA • REMOTE READY',
  heroStatus: 'OPEN TO INTERNSHIPS & ENTRY ROLES',
  // To display your real portrait: place your image at public/images/avinash-portrait.jpg
  // and set portraitImage: '/images/avinash-portrait.jpg'
  portraitImage: null,
  // Optional custom PDF: place resume.pdf inside public/resume.pdf and set '/resume.pdf'
  resumePdfUrl: null,
  // Replace with your active Gmail before deploying live
  email: 'mravinash2706@gmail.com',
  // Optional: add your phone number here if you want it public on your resume/card
  phone: '8423072439',
  splitFlapRoles: [
    'Software Engineer',
    'Web Developer',
    'Full-Stack Dev',
    'Tech Creator',
    'Problem Solver',
    'Fresher',
  ],
  bioShort:
    "I'm a 2nd-year (3rd Semester) Diploma in Computer Science & Engineering student at Government Polytechnic, Mahasi, Bahraich (BTEUP). I'm currently mastering Java from basic to advance alongside modern web development, and sharing AI tutorials & tech explainers on YouTube.",
  storyParagraphs: [
    'My tech journey began after completing my 10th from UP Board, when I chose Computer Science & Engineering at Government Polytechnic, Mahasi, Bahraich under BTEUP Lucknow.',
    'Right now in my 2nd year (3rd semester), I am building a rock-solid engineering foundation—starting with Core & Advanced Java, Object-Oriented Programming, and DSA, while crafting responsive interfaces with HTML, CSS, JavaScript, React, and Tailwind CSS.',
    'Outside coursework, I run a tech YouTube channel and Instagram page focused on practical AI tutorials and developer workflows. Explaining tech clearly to others sharpens my own problem-solving and communication skills for real-world IT & MNC engineering teams.',
  ],
  storyHighlights: [
    {
      label: 'Current Track',
      value: 'Java (Basic → Advance) + Web Engineering',
    },
    {
      label: 'Academic Standing',
      value: '2nd Year • 3rd Semester Diploma CSE',
    },
    {
      label: 'Creator Focus',
      value: 'AI Tutorials & Student Tech Explainers',
    },
  ],
  socials: {
    github: {
      label: 'GitHub',
      handle: '@Eravinash84',
      url: 'https://github.com/Eravinash84',
      desc: 'Source code, Java practice & learning builds',
    },
    linkedin: {
      label: 'LinkedIn',
      handle: 'avinash-kumar',
      url: 'https://www.linkedin.com/in/avinash-kumar-a6159637a',
      desc: 'Education, certifications & tech network',
    },
    youtube: {
      label: 'YouTube',
      handle: 'AI & Tech Tutorials',
      url: 'https://www.youtube.com/channel/UC_u8jD7Xs7RENDQ-uKtLyOQ',
      desc: 'Practical AI tools, tutorials & tech explainers',
    },
    instagram: {
      label: 'Instagram',
      handle: '@pvt.avinash__x',
      url: 'https://www.instagram.com/pvt.avinash__x',
      desc: 'Daily tech snippets, creator updates & reels',
    },
  },
  education: [
    {
      degree: 'Diploma in Computer Science & Engineering (CSE)',
      institution: 'Government Polytechnic, Mahasi, Bahraich (PPP Mode)',
      board: 'Board of Technical Education, Uttar Pradesh (BTEUP), Lucknow',
      duration: '2025 – 2028 (Currently 2nd Year, 3rd Semester)',
      highlights: [
        'Branch Code 355 — Focusing on Programming in Java, Web Technologies, Data Structures & DBMS',
        'Active self-learner bridging polytechnic coursework with industry-ready frontend & Java skills',
      ],
    },
    {
      degree: 'High School (Class 10th)',
      institution: 'Uttar Pradesh Board of High School & Intermediate Education',
      board: 'UP Board',
      duration: 'Completed',
      highlights: [
        'Built strong mathematics and analytical foundations leading directly into CSE Polytechnic admission',
      ],
    },
  ],
  skills: [
    {
      group: 'Programming & Core Java',
      items: [
        'Java (Basic to Advance)',
        'Object-Oriented Programming (OOPs)',
        'Java Collections & Exception Handling',
        'JavaScript (ES6+)',
        'HTML5 & Semantic Markup',
        'CSS3',
      ],
    },
    {
      group: 'Frontend & UI Engineering',
      items: [
        'React.js',
        'Tailwind CSS',
        'Framer Motion',
        'Responsive Web Design',
        'Component Architecture',
      ],
    },
    {
      group: 'CS Foundations & Learning Path',
      items: [
        'Data Structures & Algorithms (Learning)',
        'Problem Solving & Logic Building',
        'DBMS & SQL Basics',
        'REST API Concepts',
      ],
    },
    {
      group: 'Tools & Creator Workflow',
      items: [
        'Git & GitHub',
        'VS Code',
        'AI Tools & Prompt Engineering',
        'Technical Tutorial Creation',
      ],
    },
  ],
  doors: [
    {
      id: 'java-backend',
      plaque: 'JAVA & BACKEND',
      title: 'Java & Backend',
      eyebrow: 'BASIC TO ADVANCE • CORE ENGINEERING',
      color: '#182B49',
      accent: '#294775',
      intro:
        'Mastering Java from core syntax and OOPs principles to collections, exception handling, and structured backend logic for IT and MNC engineering interviews.',
      bullets: [
        'Core Java syntax, control flow & modular methods',
        'Object-Oriented Programming (Abstraction, Inheritance, Polymorphism)',
        'Collections Framework & clean exception handling',
        'Algorithmic thinking & logic building exercises',
        'Roadmap toward JDBC, Spring Boot & REST APIs',
      ],
      projects: [
        {
          id: 'java-vault',
          eyebrow: 'CORE JAVA • GITHUB REPO',
          title: 'Java OOPs & Abstraction Practice Vault',
          subtitle: 'Structured basic-to-advance Java codebase',
          status: 'Active Learning Repo',
          description:
            'A growing repository of clean Java exercises covering classes, abstraction, interfaces, collections, and structured problem solving as part of my 2nd-year CSE mastery track.',
          tags: ['Java', 'OOPs', 'Collections', 'GitHub'],
          caption: 'Code practice & clean architecture',
          linkLabel: 'View on GitHub',
          linkUrl: 'https://github.com/Eravinash84',
          mockupType: 'terminal',
          mockupData: {
            filename: 'AbstractionDemo.java',
            lines: [
              'abstract class PaymentGateway {',
              '  abstract void process(double amount);',
              '}',
              'public class UpiGateway extends PaymentGateway {',
              '  @Override',
              '  void process(double amount) {',
              '    System.out.println("Verified INR " + amount);',
              '  }',
              '}',
            ],
          },
        },
        {
          id: 'student-manager-upcoming',
          eyebrow: 'JAVA SYSTEM • UPCOMING BUILD',
          title: 'Campus & Expense Management System',
          subtitle: 'Planned Java + Database academic project',
          status: 'Upcoming Build',
          description:
            'Upcoming semester project designed to apply Core Java OOPs, CRUD operations, and persistent storage to organize student records and daily budgets cleanly.',
          tags: ['Java', 'OOPs', 'SQL / JDBC', 'System Design'],
          caption: 'Planned for upcoming semester milestone',
          linkLabel: 'Follow on GitHub',
          linkUrl: 'https://github.com/Eravinash84',
          mockupType: 'laptop',
          mockupData: {
            url: 'localhost:8080/campus-ledger',
            heading: 'Campus Ledger & Expense API',
            metric: 'Planned Semester Build • Java + SQL',
            cards: ['Student Records', 'Fee & Budget Tracker', 'Export Reports'],
          },
        },
      ],
    },
    {
      id: 'web-dev',
      plaque: 'WEB DEVELOPMENT',
      title: 'Web Development',
      eyebrow: 'RESPONSIVE INTERFACES • CLEAN CODE',
      color: '#45243A',
      accent: '#693758',
      intro:
        'Crafting fast, responsive, and accessible web experiences with React, Tailwind CSS, and smooth GPU-accelerated Framer Motion interactions.',
      bullets: [
        'Semantic HTML5 & responsive Flexbox/Grid layouts',
        'Modular Tailwind CSS design systems',
        'Interactive JavaScript & React state management',
        '60fps Framer Motion transitions & micro-interactions',
        'Mobile-first polish across 375px to desktop screens',
      ],
      projects: [
        {
          id: 'door-portfolio',
          eyebrow: 'REACT + FRAMER MOTION • LIVE BUILD',
          title: 'Interactive 3D Door Portfolio',
          subtitle: 'Split-flap roles, 3D hinged doors & interactive CV',
          status: 'Live Build',
          description:
            'Designed and engineered a custom recruiter-ready portfolio featuring a mechanical split-flap role board, 4 3D hinged discipline doors, sticky stacked cards, and a printable ATS-friendly resume viewer.',
          tags: ['React.js', 'Tailwind CSS', 'Framer Motion', 'Responsive UI'],
          caption: 'Interactive SPA with 60fps transitions',
          linkLabel: 'View GitHub Profile',
          linkUrl: 'https://github.com/Eravinash84',
          mockupType: 'laptop',
          mockupData: {
            url: 'avinashkumar.dev',
            heading: 'Magic happens behind the doors',
            metric: '60fps Framer Motion • 3D Doors • Split-Flap',
            cards: ['Java & Backend', 'Web Dev', 'AI & YouTube'],
          },
        },
        {
          id: 'polytechnic-web',
          eyebrow: 'WEB PROTOTYPE • ACADEMIC PRACTICE',
          title: 'Government Polytechnic Web Portal Concept',
          subtitle: 'Clean college information & notice interface',
          status: 'Practice Build',
          description:
            'A responsive web layout practice inspired by my polytechnic campus, focusing on clear navigation, student notice structure, and mobile readability.',
          tags: ['HTML5', 'CSS3', 'JavaScript', 'Responsive'],
          caption: 'Mobile & desktop web layout exercise',
          linkLabel: 'Explore Code on GitHub',
          linkUrl: 'https://github.com/Eravinash84',
          mockupType: 'phone',
          mockupData: {
            appTitle: 'Campus Portal UI',
            subtitle: 'GP Mahasi • CSE Dept',
            rows: [
              { title: '3rd Sem Time Table', tag: 'Updated' },
              { title: 'Java Lab Syllabus', tag: 'CSE 355' },
              { title: 'BTEUP Exam Circular', tag: 'Notice' },
            ],
          },
        },
      ],
    },
    {
      id: 'cs-projects',
      plaque: 'CS & PROJECTS',
      title: 'CS & Projects Lab',
      eyebrow: 'BUILDING IN PUBLIC • GITHUB',
      color: '#70826C',
      accent: '#879B82',
      intro:
        'A transparent look at my hands-on CSE journey—combining foundational web utilities, clean Git workflows, and upcoming full-stack builds.',
      bullets: [
        'Structured CSE fundamentals from 3rd semester onward',
        'Clean Git commits & GitHub documentation habits',
        'Logic-first mini tools and interactive utilities',
        'Step-by-step transition from static apps to full-stack',
        'Easy-to-update modular project architecture',
      ],
      projects: [
        {
          id: 'utility-calculator',
          eyebrow: 'LOGIC BUILD • JAVASCRIPT',
          title: 'Interactive Utility Calculator',
          subtitle: 'Clean UI + keyboard-friendly arithmetic engine',
          status: 'Practice Build',
          description:
            'Built a crisp, responsive calculator focusing on clean state logic, edge-case handling for chained operations, and modern minimalist button feedback.',
          tags: ['JavaScript', 'DOM Logic', 'CSS Grid', 'UI Polish'],
          caption: 'Foundational front-end state & logic exercise',
          linkLabel: 'Visit GitHub',
          linkUrl: 'https://github.com/Eravinash84',
          mockupType: 'phone',
          mockupData: {
            appTitle: 'Clean Calc',
            subtitle: 'Precision Utility UI',
            rows: [
              { title: '128 × 16', tag: '2,048' },
              { title: 'Keyboard Support', tag: 'Active' },
              { title: 'Zero Layout Shift', tag: 'Responsive' },
            ],
          },
        },
        {
          id: 'fullstack-roadmap',
          eyebrow: 'ROADMAP 2026–2028 • UPCOMING',
          title: 'Full-Stack CSE Capstone Pipeline',
          subtitle: 'Upcoming Java + React real-world applications',
          status: 'Upcoming Build',
          description:
            'As I progress from 3rd semester through graduation in 2028, this space will house my full-stack Java + React projects, REST APIs, and live deployments for recruiter review.',
          tags: ['Java', 'React', 'SQL', 'Cloud Deploy'],
          caption: 'Continuously updated in portfolioData.js',
          linkLabel: 'Track Progress on GitHub',
          linkUrl: 'https://github.com/Eravinash84',
          mockupType: 'laptop',
          mockupData: {
            url: 'github.com/Eravinash84',
            heading: '2026–2028 Engineering Roadmap',
            metric: 'Core Java → DSA → Spring Boot + React',
            cards: ['Sem 3: Java & UI', 'Sem 4: DSA & SQL', 'Sem 5–6: Full-Stack'],
          },
        },
      ],
    },
    {
      id: 'ai-youtube',
      plaque: 'AI & YOUTUBE',
      title: 'AI & Tech Creator',
      eyebrow: 'TEACHING WHAT I LEARN',
      color: '#B55427',
      accent: '#D16A39',
      intro:
        'Creating accessible AI tutorials and tech explainers on YouTube and Instagram—demonstrating clear technical communication alongside coding.',
      bullets: [
        'Step-by-step AI tool tutorials for students & learners',
        'Breaking down complex tech workflows simply',
        'Hands-on productivity & coding helper guides',
        'Consistent creator presence across YouTube & Instagram',
        'Strong verbal clarity & presentation skills for teams',
      ],
      projects: [
        {
          id: 'youtube-channel',
          eyebrow: 'YOUTUBE • AI TUTORIALS & TECH',
          title: 'AI & Tech Tutorial Channel',
          subtitle: 'Practical guides on AI tools, workflows & tech',
          status: 'Ongoing Channel',
          description:
            'I publish tutorials explaining AI tools, modern tech workflows, and practical tips for students and aspiring developers—turning what I explore into easy-to-follow videos.',
          tags: ['AI Tutorials', 'Tech Explainers', 'YouTube', 'Communication'],
          caption: 'Live creator channel • Watch tutorials',
          linkLabel: 'Visit YouTube Channel',
          linkUrl: 'https://www.youtube.com/channel/UC_u8jD7Xs7RENDQ-uKtLyOQ',
          mockupType: 'youtube',
          mockupData: {
            channelName: 'Avinash Kumar • AI & Tech',
            badge: 'YouTube Creator',
            videos: [
              'AI Tools Every CSE Student Should Know',
              'Smart Workflows for Faster Coding & Study',
              'Tech Explained Simply for Beginners',
            ],
          },
        },
        {
          id: 'instagram-creator',
          eyebrow: 'INSTAGRAM • SHORT-FORM TECH',
          title: 'Daily Tech & Student Dev Updates',
          subtitle: '@pvt.avinash__x — Reels & creator behind-the-scenes',
          status: 'Active Social',
          description:
            'Sharing quick tech insights, AI discoveries, and my engineering learning journey on Instagram to connect with fellow students and builders.',
          tags: ['Instagram', 'Short-Form Tech', 'AI Updates', 'Community'],
          caption: 'Connect on Instagram @pvt.avinash__x',
          linkLabel: 'Open Instagram',
          linkUrl: 'https://www.instagram.com/pvt.avinash__x',
          mockupType: 'phone',
          mockupData: {
            appTitle: '@pvt.avinash__x',
            subtitle: 'AI • Tech • CSE Journey',
            rows: [
              { title: 'AI Productivity Reels', tag: 'Creator' },
              { title: 'Polytechnic Dev Log', tag: 'CSE 2nd Yr' },
              { title: 'YouTube Announcements', tag: 'Live' },
            ],
          },
        },
      ],
    },
  ],
}

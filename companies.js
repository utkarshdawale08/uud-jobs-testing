const companiesData = [
  {
    id: "comp_google",
    name: "Google",
    logoBg: "linear-gradient(135deg, #EA4335, #4285F4)",
    eligibility: {
      cgpa: "6.5+ or No Bar (prioritizes skills)",
      backlogs: "No active backlogs",
      branches: "B.Tech/M.Tech (CSE, ECE, IT), MCA, MS in CS"
    },
    pattern: {
      duration: "45-60 mins per round",
      sections: "Online Assessment (2 complex coding problems) -> 3 to 4 Technical Coding rounds -> 1 Googlyness (Behavioral) round.",
      negativeMarking: "No negative marking",
      format: "Virtual whiteboard/Google Docs coding, code optimization, time complexity analysis (Big O)."
    },
    rounds: [
      { name: "Round 1: Online Assessment", desc: "2 algorithmic coding questions (Medium/Hard) on HackerEarth/custom platform (60-90 mins)." },
      { name: "Round 2: Technical Coding I", desc: "Deep dive into complex Data Structures (Graphs, Trees, DP). Heavy focus on clean code and alternative designs (45 mins)." },
      { name: "Round 3: Technical Coding II", desc: "Algorithmic scalability, concurrency issues, heap and memory optimization discussions (45 mins)." },
      { name: "Round 4: Technical & System Design", desc: "Focuses on building large-scale systems (like designing YouTube search or URL shorteners) and API designs (for experienced/senior hires)." },
      { name: "Round 5: Googlyness & Leadership", desc: "Behavioral interview checking team fit, cultural values, conflict resolution, and situational problem solving." }
    ],
    syllabus: [
      "Advanced DSA (Dynamic Programming, Segment Trees, Trie, Graph Algorithms, Heap)",
      "Time & Space Complexity optimization (Big O notation)",
      "System Design Concepts (Sharding, Load Balancers, Caching, Microservices)",
      "Operating Systems (Concurrency, Locks, Multithreading)"
    ],
    prepTips: "Focus heavily on graph traversals (DFS/BFS), recursion, and dynamic programming. Always explain your thought process out loud while coding. Google interviewers care deeply about how you approach a problem, receive hints, and trace edge cases, not just compiling the code immediately."
  },
  {
    id: "comp_amazon",
    name: "Amazon",
    logoBg: "linear-gradient(135deg, #FF9900, #232F3E)",
    eligibility: {
      cgpa: "7.0+ CGPA",
      backlogs: "No active backlogs allowed",
      branches: "B.Tech/M.Tech (CSE/ECE/EEE/IT), MCA, MS"
    },
    pattern: {
      duration: "70 mins (OA) + 45-60 mins (Interviews)",
      sections: "Online Assessment (2 coding questions + Work Style Simulation) -> 3 Technical Rounds + Bar Raiser.",
      negativeMarking: "No negative marking",
      format: "Solve problems, write clean code, and discuss how your decisions reflect Leadership Principles."
    },
    rounds: [
      { name: "Round 1: Online Assessment", desc: "Coding Section (2 questions) + Amazon Work Style Simulation (assesses behavioral choices based on Leadership Principles)." },
      { name: "Round 2: Technical Interview I", desc: "DSA Coding (Arrays, Linked Lists, Trees) + 20 mins discussion on Leadership Principles (STAR method)." },
      { name: "Round 3: Technical Interview II", desc: "Object-Oriented Design (OOD/LLD) like designing a parking lot, elevator system, or online bookstore." },
      { name: "Round 4: Bar Raiser Round", desc: "Conducted by an independent interviewer. Extremely heavy focus on cultural alignment, past failures, and deep diving into architectural choices." }
    ],
    syllabus: [
      "Trees (Binary Trees, BST, LCA, Traversals)",
      "Heaps and Hashing",
      "Dynamic Programming and Greedy Algorithms",
      "Object-Oriented Design (Class Diagrams, Design Patterns)",
      "Amazon's 16 Leadership Principles (Customer Obsession, Ownership, Bias for Action)"
    ],
    prepTips: "Amazon is unique: 50% of the interview score comes from 'Amazon Leadership Principles'. When answering any behavioral questions, structure them using the STAR framework and emphasize customer focus, ownership, and deep diving into technical data."
  },
  {
    id: "comp_microsoft",
    name: "Microsoft",
    logoBg: "linear-gradient(135deg, #F25022, #00A4EF)",
    eligibility: {
      cgpa: "7.0+ CGPA",
      backlogs: "No active backlogs",
      branches: "B.Tech/M.Tech/MCA/MS in CS, IT, ECE or related math streams"
    },
    pattern: {
      duration: "60 mins (OA) + 45 mins per interview",
      sections: "Online Assessment (2 Coding problems on Codility) -> 3-4 Technical Rounds.",
      negativeMarking: "None",
      format: "Algorithm coding, memory management, testing, and production-readiness checks."
    },
    rounds: [
      { name: "Round 1: Online Assessment", desc: "2 coding questions focusing on strings, bit manipulation, and arrays (60-90 mins)." },
      { name: "Round 2: Technical Coding I", desc: "Algorithm writing and complexity analysis. The interviewer may ask you to dry-run your code with custom edge cases." },
      { name: "Round 3: Technical Coding II", desc: "System structure, concurrency, garbage collection, and database integration questions." },
      { name: "Round 4: Technical & HR Fit", desc: "Discussion on past projects, technical failures, and alignment with Microsoft's growth mindset culture." }
    ],
    syllabus: [
      "String manipulation & Bitwise operators",
      "Linked Lists & Hashmaps (extremely popular here)",
      "Binary Trees & Graph Traversals",
      "Operating Systems & Memory layout",
      "System Design & Test-Driven Development concepts"
    ],
    prepTips: "Microsoft interviewers love string algorithms and linked lists (e.g. reverse linked list, detect loop, clone list with random pointer). Additionally, they appreciate when you write unit tests and edge cases for your code without being prompted."
  },
  {
    id: "comp_tcs",
    name: "TCS (Ninja & Digital)",
    logoBg: "linear-gradient(135deg, #1B365D, #00B2E2)",
    eligibility: {
      cgpa: "6.0+ CGPA (60% aggregate in 10th, 12th, and Degree)",
      backlogs: "Max 1 active backlog allowed at the time of exam",
      branches: "All Engineering Branches, MCA, M.Sc (CS/IT)"
    },
    pattern: {
      duration: "180 mins total (TCS NQT)",
      sections: "Part A (Cognitive: Quant, Logical, Verbal) -> Part B (Programming: MCQ + 2 Coding Problems).",
      negativeMarking: "No negative marking",
      format: "TCS iON platform, non-adaptive or adaptive format. Calculator allowed on-screen."
    },
    rounds: [
      { name: "Round 1: NQT National Qualifier Test", desc: "Combined test covering Numerical Ability, Verbal Ability, Reasoning Ability, Pseudo-code MCQs, and 2 Coding Tasks (1 easy, 1 medium)." },
      { name: "Round 2: Technical Interview", desc: "Basics of C/C++, Java, OOPs, SQL queries, and project walkthrough. You might be asked to write simple programs on paper." },
      { name: "Round 3: Managerial Interview", desc: "Real-time situational questions, project challenges, teamwork, and tech awareness (AI, Cloud, IoT)." },
      { name: "Round 4: HR Interview", desc: "Verification of documents, willingness to relocate, shift flexibility, and communication check." }
    ],
    syllabus: [
      "Quantitative Aptitude (Averages, Ratio, Time & Work, Speed, Geometry)",
      "Logical Reasoning (Syllogism, Blood Relations, Coding-Decoding)",
      "Verbal Ability (Grammar, Prepositions, Reading Comprehension)",
      "C/Java Basics (Data types, Loops, Storage classes, OOPs)",
      "SQL Core (DDL/DML commands, basic joins)"
    ],
    prepTips: "For TCS Ninja, focus heavily on numerical aptitude, logical series, and verbal grammar to clear the cognitive cutoff. For TCS Digital, ensure you solve at least one complete coding problem (basic arrays/strings, e.g., leap year, prime factors, array rotation) and have clear answers about OOPs and SQL."
  },
  {
    id: "comp_infosys",
    name: "Infosys (System Engineer & SP/DSE)",
    logoBg: "linear-gradient(135deg, #007CC3, #003366)",
    eligibility: {
      cgpa: "6.0+ CGPA (60% throughout education)",
      backlogs: "No active backlogs allowed",
      branches: "BE, B.Tech, ME, M.Tech, MCA, M.Sc (CS/IT)"
    },
    pattern: {
      duration: "100 mins (Infosys Certification / Exam)",
      sections: "Aptitude (Quant, Logical, Verbal) + Technical MCQs (DBMS, Pseudo-code) + Coding (3 Problems for Specialist programmer).",
      negativeMarking: "No negative marking",
      format: "Infosys InfyTQ platform or HackerEarth test."
    },
    rounds: [
      { name: "Round 1: Online Assessment", desc: "Highly structured exam assessing mathematical logic, reading speed, DBMS logic, and programming loops." },
      { name: "Round 2: Technical Interview", desc: "Questions on basic OOPs, database normalization, system architecture of your project, and fundamental programming concepts." },
      { name: "Round 3: HR Interview", desc: "General communication, career aspiration, work-shift alignment, and background check." }
    ],
    syllabus: [
      "Quantitative Aptitude (Permutations, Probability, Percentage, SI/CI)",
      "Data Structures (Arrays, Strings, Stacks, Queues)",
      "DBMS (Normalization, SQL Joins, Keys, Transactions)",
      "OOPs concepts in Python or Java"
    ],
    prepTips: "Infosys is extremely strict about academic criteria (60% aggregate in 10th and 12th). For technical rounds, be prepared to explain DBMS normalization (1NF to 3NF) with a real-life example and thoroughly write out the differences between abstract classes and interfaces."
  },
  {
    id: "comp_wipro",
    name: "Wipro (Elite & Turbo)",
    logoBg: "linear-gradient(135deg, #3E2F84, #8E2B88)",
    eligibility: {
      cgpa: "6.0+ CGPA or 60% aggregate",
      backlogs: "Max 1 active backlog",
      branches: "B.Tech/M.Tech (All branches), MCA"
    },
    pattern: {
      duration: "128 minutes",
      sections: "Aptitude (Quant, Logical, Verbal) -> Written Communication (Essay writing) -> Programming (2 coding questions).",
      negativeMarking: "None",
      format: "CoCubes/AMCAT platform assessment."
    },
    rounds: [
      { name: "Round 1: Elite National Talent Hunt", desc: "Online assessment testing Quantitative capability, Logical reasoning, English grammar, a 20-min Essay writing test, and 2 coding tasks." },
      { name: "Round 2: Technical Interview", desc: "Focuses on your final year project, basic coding algorithms, basic database tables, and key computer science theories." },
      { name: "Round 3: HR Interview", desc: "Checking communication clarity, documents verification, willingness to work in night shifts/relocate." }
    ],
    syllabus: [
      "Aptitude (Time & Distance, Profit & Loss, Percentages, Syllogisms)",
      "English Essay Writing (analyzed for grammar, sentence variety, spelling)",
      "Basic Coding (Arrays, Loops, String operations, e.g., anagrams, palindrome)",
      "Database schema definitions"
    ],
    prepTips: "Wipro's online test includes a unique AI-evaluated Essay Writing section. Make sure to write cleanly, avoid spelling errors, use transition words (Furthermore, However, Consequently), and write at least 150-200 words. For coding, solve the basics of arrays and strings."
  }
];

if (typeof module !== 'undefined' && module.exports) {
  module.exports = companiesData;
}

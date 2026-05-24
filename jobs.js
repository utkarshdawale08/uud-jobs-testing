const jobsData = [
  {
    id: "job_1",
    title: "Associate Software Engineer",
    company: "Google",
    companyLogoBg: "linear-gradient(135deg, #4285F4, #34A853)",
    location: "Bangalore, India (Hybrid)",
    type: "Full-time",
    experience: "0-2 yrs",
    salary: "₹18 - ₹24 LPA",
    category: "Development",
    posted: "1 day ago",
    description: "Google's software engineers develop the next-generation technologies that change how billions of users connect, explore, and interact with information and one another. In this role, you will work on scaling databases, designing beautiful responsive interfaces, and writing highly performant algorithms.",
    requirements: [
      "Bachelor's degree in Computer Science, a related technical field, or equivalent practical experience.",
      "Proficiency in JavaScript, Python, C++, or Java.",
      "Solid understanding of data structures, algorithms, and object-oriented software design principles.",
      "Good communication skills and interest in solving complex, large-scale problems."
    ],
    benefits: [
      "Top-tier health, dental, and vision insurance.",
      "Free gourmet meals, snacks, and micro-kitchens.",
      "Generous retirement matching and stock equity options.",
      "Dedicated learning and development budgets with mentorship programs."
    ],
    skills: ["DSA", "Java/Python", "System Design", "Cloud Computing"]
  },
  {
    id: "job_2",
    title: "Frontend Developer (UI/UX Focused)",
    company: "Canva",
    companyLogoBg: "linear-gradient(135deg, #8B5CF6, #EC4899)",
    location: "Sydney, Australia (Remote Friendly)",
    type: "Full-time",
    experience: "1-3 yrs",
    salary: "₹14 - ₹20 LPA",
    category: "Development",
    posted: "2 days ago",
    description: "Canva is on a mission to empower everyone in the world to design. As a Frontend Developer, you will build highly interactive features, fluid drag-and-drop mechanics, and micro-interactions that make designing effortless. You will work closely with design leaders to craft premium CSS systems and optimized rendering components.",
    requirements: [
      "Strong proficiency in modern JavaScript (ES6+), HTML5, and advanced CSS (animations, grid, variables).",
      "Experience with reactive frameworks like React, Vue, or SolidJS.",
      "Passion for visual aesthetics, animation, and responsive layouts.",
      "Experience in performance tuning and profiling web pages for 60fps rendering."
    ],
    benefits: [
      "Flexible working arrangements and remote work options.",
      "Home office setup allowance and high-end hardware.",
      "Inclusive parental leave policy.",
      "Annual fitness and wellness reimbursement."
    ],
    skills: ["HTML5", "CSS3", "JavaScript", "React", "Web Animations"]
  },
  {
    id: "job_3",
    title: "Software Engineer Intern",
    company: "Stripe",
    companyLogoBg: "linear-gradient(135deg, #6366F1, #4F46E5)",
    location: "Remote (India)",
    type: "Internship",
    experience: "Student / Fresher",
    salary: "₹60,000 / month",
    category: "Development",
    posted: "3 days ago",
    description: "Stripe builds economic infrastructure for the internet. Interns at Stripe are treated like full-time engineers and have the opportunity to work on core payment gateways, risk assessment tools, or merchant dashboard development. You will ship code to production in your first few weeks.",
    requirements: [
      "Currently pursuing a BS, MS, or PhD in Computer Science or related fields.",
      "Strong coding skills in Ruby, Python, JS, or Go.",
      "Knowledge of database schemas, SQL queries, and basic HTTP networking.",
      "Eager to learn, collaborate, and receive actionable code-review feedback."
    ],
    benefits: [
      "Competitive monthly stipend and housing allowance.",
      "Full access to company-wide learning resources and books.",
      "Direct mentoring from senior engineers.",
      "High possibility of receiving a Full-Time Offer (PPO)."
    ],
    skills: ["Python/Go", "REST APIs", "SQL", "Git"]
  },
  {
    id: "job_4",
    title: "Junior Data Analyst",
    company: "Amazon",
    companyLogoBg: "linear-gradient(135deg, #FF9900, #146EB4)",
    location: "Hyderabad, India",
    type: "Full-time",
    experience: "0-2 yrs",
    salary: "₹10 - ₹15 LPA",
    category: "Data",
    posted: "5 days ago",
    description: "Amazon is looking for a data-driven mind to join our retail optimization teams. As a Junior Data Analyst, you will build pipelines, automate dashboards, and mine massive customer interaction datasets to identify supply chain bottlenecks and improve customer experience metrics.",
    requirements: [
      "Degree in Statistics, Mathematics, Computer Science, Economics, or engineering disciplines.",
      "Outstanding knowledge of SQL queries, joins, and database optimizations.",
      "Experience with Python libraries (Pandas, Numpy) and data viz tools (Tableau, PowerBI).",
      "Analytical mindset with high attention to statistical details."
    ],
    benefits: [
      "Comprehensive medical insurance for self and family.",
      "Amazon employee discount coupons.",
      "Excellent career growth roadmap.",
      "Generous leaves and transport allowance."
    ],
    skills: ["SQL", "Python", "Pandas", "Tableau", "Data Analysis"]
  },
  {
    id: "job_5",
    title: "Associate Product Manager",
    company: "Razorpay",
    companyLogoBg: "linear-gradient(135deg, #0052FF, #00D2FF)",
    location: "Bangalore, India",
    type: "Full-time",
    experience: "1-3 yrs",
    salary: "₹16 - ₹22 LPA",
    category: "Product",
    posted: "Just now",
    description: "Razorpay is India's leading fintech platform. In this APM role, you will own the lifecycle of payment checkout products. You will sit at the intersection of business, design, and engineering, leading discovery sessions, writing detailed PRDs, and measuring product success through rigorous telemetry and user feedback.",
    requirements: [
      "Graduation from a premium institute or equivalent experience in technical product environments.",
      "Demonstrated ability to think logically, structure problems, and write thorough specifications.",
      "Basic tech awareness (APIs, system flows, databases).",
      "Exceptional communication skills and customer empathy."
    ],
    benefits: [
      "Fully covered medical and personal accident insurance.",
      "Mental wellness support programs.",
      "Catered office lunch and gaming rooms.",
      "Encouraged attendance at premium product conferences."
    ],
    skills: ["PRD Writing", "Wireframing", "Product Telemetry", "User Research"]
  },
  {
    id: "job_6",
    title: "UI/UX Designer",
    company: "Cred",
    companyLogoBg: "linear-gradient(135deg, #111827, #374151)",
    location: "Bangalore, India",
    type: "Full-time",
    experience: "1-3 yrs",
    salary: "₹12 - ₹18 LPA",
    category: "Design",
    posted: "1 week ago",
    description: "Cred is famous for its clean, dark, award-winning interface. We are looking for a UI/UX designer who is obsessed with alignment, typography, shadows, and smooth motion curves. You will design product flows that make payment processes feel satisfying and premium.",
    requirements: [
      "Strong portfolio demonstrating beautiful, user-centric interfaces and responsive mobile/web screens.",
      "Expert skills in Figma, Adobe XD, or similar vector editors.",
      "Solid comprehension of grids, visual hierarchy, color systems, and modern CSS capabilities.",
      "Ability to create high-fidelity interactive prototypes."
    ],
    benefits: [
      "Competitive pay with rewarding annual equity grants.",
      "Work with a world-class team of designers.",
      "Flexible leaves and focus on work-life balance.",
      "Fully loaded gym and fitness facilities at the office."
    ],
    skills: ["Figma", "Visual Hierarchy", "Prototyping", "Design Systems"]
  }
];

// If node environment is detected, export it (allows easy testing or imports)
if (typeof module !== 'undefined' && module.exports) {
  module.exports = jobsData;
}

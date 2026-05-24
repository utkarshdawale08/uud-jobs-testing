const prepData = {
  aptitude: {
    quant: [
      {
        id: "q_quant_1",
        question: "A train running at the speed of 60 km/hr crosses a pole in 9 seconds. What is the length of the train?",
        options: ["120 meters", "150 meters", "324 meters", "180 meters"],
        answer: 1, // index of "150 meters"
        explanation: "First, convert the speed from km/hr to m/s:\nSpeed = 60 * (5/18) m/s = 50/3 m/s.\nDistance = Speed * Time.\nLength of the train = (50/3) * 9 = 150 meters."
      },
      {
        id: "q_quant_2",
        question: "A and B together can complete a work in 15 days. If B alone can complete the same work in 20 days, in how many days can A alone complete it?",
        options: ["30 days", "40 days", "60 days", "45 days"],
        answer: 2, // index of "60 days"
        explanation: "Let the total work be 60 units (LCM of 15 and 20).\nCombined efficiency of A + B = 60 / 15 = 4 units/day.\nEfficiency of B alone = 60 / 20 = 3 units/day.\nSo, efficiency of A = 4 - 3 = 1 unit/day.\nTime taken by A alone = Total Work / Efficiency of A = 60 / 1 = 60 days."
      },
      {
        id: "q_quant_3",
        question: "In a class of 40 students, 60% are boys. If the average score of girls in a math test is 80 and the average score of boys is 70, what is the average score of the entire class?",
        options: ["74", "76", "72", "75"],
        answer: 0, // index of "74"
        explanation: "Total boys = 60% of 40 = 24. Total girls = 40% of 40 = 16.\nSum of scores of boys = 24 * 70 = 1680.\nSum of scores of girls = 16 * 80 = 1280.\nTotal score = 1680 + 1280 = 2960.\nAverage score of class = 2960 / 40 = 74."
      }
    ],
    logical: [
      {
        id: "q_log_1",
        question: "Look at this series: 2, 1, (1/2), (1/4), ... What number should come next?",
        options: ["(1/3)", "1/8", "2/8", "1/16"],
        answer: 1, // index of "1/8"
        explanation: "This is a simple division series; each number is one-half of the previous number.\n2 / 2 = 1\n1 / 2 = 1/2\n(1/2) / 2 = 1/4\n(1/4) / 2 = 1/8."
      },
      {
        id: "q_log_2",
        question: "Pointing to a photograph of a boy, Suresh said, 'He is the son of the only son of my mother.' How is Suresh related to that boy?",
        options: ["Brother", "Uncle", "Cousin", "Father"],
        answer: 3, // index of "Father"
        explanation: " Suresh's mother has only one son, which is Suresh himself.\nTherefore Suresh's mother's only son = Suresh.\nThe boy is the son of Suresh. Suresh is the boy's father."
      },
      {
        id: "q_log_3",
        question: "If in a certain code language, COLD is written as DPME, how is HOT written in that code?",
        options: ["IPU", "IQU", "GNS", "GPU"],
        answer: 0, // index of "IPU"
        explanation: "The logic is to shift each letter forward by one alphabetical position (+1):\nC -> D, O -> P, L -> M, D -> E.\nApplying same logic to HOT:\nH + 1 = I\nO + 1 = P\nT + 1 = U.\nSo HOT becomes IPU."
      }
    ],
    verbal: [
      {
        id: "q_verb_1",
        question: "Choose the word which is closest in meaning (synonym) to: 'CANDID'",
        options: ["Secretive", "Dishonest", "Frank/Truthful", "Shy"],
        answer: 2, // index of "Frank/Truthful"
        explanation: "Candid means truthful, straightforward, and frank. The closest synonym is 'Frank/Truthful'."
      },
      {
        id: "q_verb_2",
        question: "Fill in the blank: The project was completed on time ______ the heavy monsoon disruptions.",
        options: ["because of", "in spite of", "due to", "in addition to"],
        answer: 1, // index of "in spite of"
        explanation: "The sentence shows contrast between the timely completion of the project and the disruptions caused by the monsoon. 'In spite of' is used to show contrast or concession."
      }
    ]
  },
  technical: {
    notes: [
      {
        topic: "Operating Systems (OS)",
        color: "#4F46E5",
        concepts: [
          {
            title: "Process vs Thread",
            desc: "A process is an active, executing program that has its own isolated memory space (stack, heap, static data). A thread is the smallest unit of execution inside a process. Threads of the same process share code, global memory (heap), and resources, but maintain separate stacks and registers."
          },
          {
            title: "Virtual Memory & Paging",
            desc: "Virtual memory maps physical RAM to disk space, allowing processes to run even if they exceed RAM size. Paging breaks virtual memory into fixed-size blocks (pages) and physical RAM into blocks (frames). Page Table maps pages to frames, triggering a 'Page Fault' interrupt if the required page is not in RAM, causing the OS to fetch it from disk."
          },
          {
            title: "Deadlocks",
            desc: "A state where a set of processes are blocked because each is holding a resource and waiting for another resource held by someone else. The four necessary conditions (Coffman conditions) are: Mutual Exclusion, Hold and Wait, No Preemption, and Circular Wait."
          }
        ]
      },
      {
        topic: "Database Management Systems (DBMS)",
        color: "#10B981",
        concepts: [
          {
            title: "ACID Properties",
            desc: "Ensures database transaction reliability:\n• Atomicity: All or nothing execution.\n• Consistency: Database moves from one valid state to another.\n• Isolation: Transactions execute concurrently without interfering.\n• Durability: Saved updates are permanent and survive crashes."
          },
          {
            title: "Normalizations (1NF, 2NF, 3NF)",
            desc: "A systematic design methodology to minimize data redundancy:\n• 1NF: Atomic values only (no lists or groups).\n• 2NF: In 1NF + no partial dependency (every non-prime attribute depends fully on the primary key).\n• 3NF: In 2NF + no transitive dependency (non-prime attributes cannot depend on other non-prime attributes)."
          },
          {
            title: "SQL Joins",
            desc: "• Inner Join: Matches rows in both tables.\n• Left Join: All from left table, matching from right (or NULL).\n• Right Join: All from right table, matching from left (or NULL).\n• Full Outer Join: All records from both tables, filling blanks with NULLs."
          }
        ]
      },
      {
        topic: "Computer Networks (CN)",
        color: "#EC4899",
        concepts: [
          {
            title: "TCP vs UDP",
            desc: "TCP (Transmission Control Protocol) is connection-oriented, reliable, guarantees packet ordering, utilizes congestion control (handshake), and is used for HTTP, Email, and FTP. UDP (User Datagram Protocol) is connectionless, fast, lightweight, does not guarantee delivery/order, and is preferred for video streaming, online gaming, and DNS."
          },
          {
            title: "OSI Model Layers",
            desc: "Seven layers: Physical (bits), Data Link (frames), Network (packets/routing), Transport (segments/TCP), Session (dialogue control), Presentation (encryption/compression), and Application (HTTP, SMTP)."
          }
        ]
      }
    ],
    flashcards: [
      {
        question: "What is polymorphism in OOPs?",
        answer: "Polymorphism means 'many forms'. It allows an entity (like a function or object) to take multiple forms. Examples include: \n1. Compile-time Polymorphism (Method Overloading): Same function name, different parameter signature.\n2. Runtime Polymorphism (Method Overriding): Derived class implements a method already defined in base class, called dynamically via pointers."
      },
      {
        question: "Explain the difference between primary key, foreign key, and unique key.",
        answer: "• Primary Key: Uniquely identifies a row. Cannot be NULL, only one per table.\n• Foreign Key: Establishes relationships; references a primary key in another table.\n• Unique Key: Uniquely identifies a row, but allows ONE NULL value, and you can have multiple unique keys on a table."
      },
      {
        question: "What is a semaphore?",
        answer: "A semaphore is an integer variable used in OS to manage process synchronization and avoid race conditions. It is accessed via two atomic operations:\n1. wait() (P operation) - decrements value, blocks if negative.\n2. signal() (V operation) - increments value, wakes up waiting process."
      },
      {
        question: "What happens when you type a URL into a browser?",
        answer: "1. Browser parses URL and checks local/DNS cache.\n2. DNS queries find the IP address of host.\n3. TCP connection established via a 3-way handshake.\n4. Browser sends an HTTP GET request.\n5. Server processes request and responds (HTML/CSS/JS).\n6. Browser renders visual page and loads secondary resources."
      }
    ]
  },
  hr: {
    questions: [
      {
        id: "hr_q1",
        question: "Tell me about yourself.",
        tips: "Use the Present-Past-Future framework:\n- Present: Mention your current role/studies, a notable accomplishment, or strong skills.\n- Past: Talk about your educational background or past projects that led you here.\n- Future: Share why you are excited for this specific position and how it matches your goals.",
        sampleAnswer: "I'm currently a final year Computer Science student passionate about building performant, visually outstanding web platforms. Recently, I developed an interactive dashboard that optimized data loading by 40% using custom React hooks. Previously, I built several responsive web projects, diving deep into layout systems and visual psychology. In the future, I want to bring my software skills to an innovative engineering team, which is why I am incredibly excited about the Software Engineer opportunity at your company."
      },
      {
        id: "hr_q2",
        question: "Why should we hire you?",
        tips: "Align your skills directly to the job requirements. Use the STAR method to briefly highlight a concrete achievement that proves you deliver results, and showcase your enthusiasm.",
        sampleAnswer: "You should hire me because I not only bring strong programming skills in JavaScript and algorithmic logic but also a developer-owner mindset. I don't just write code; I ensure it's clean, well-tested, and highly responsive. For instance, in my last project, I completed a feature 3 days ahead of schedule, allowing extra time for rigorous automated testing. I am eager to apply this work ethic and technical agility to help your team hit its sprint goals."
      },
      {
        id: "hr_q3",
        question: "Tell me about a time you faced a technical challenge and how you overcame it.",
        tips: "This is a direct trigger for the STAR method:\n- Situation: Describe the context clearly.\n- Task: Define what goal/challenge needed solving.\n- Action: Detail the specific logical/technical actions YOU took.\n- Result: State the concrete, quantifiable result.",
        sampleAnswer: "Situation: During a hackathon, our group database was experiencing 3-second query delays, stalling our live frontend demo.\nTask: I needed to diagnose the slowdown and optimize query times in under 2 hours.\nAction: I ran EXPLAIN on the SQL queries, identified that we lacked indexes on our foreign keys, and created missing indexes. I also cached static responses in local storage.\nResult: This dropped query latency from 3000ms to 24ms, and our team successfully secured the first prize in the showcase."
      }
    ],
    evaluatorCriteria: {
      intro: "This sandbox checks your response structure based on three critical parameters:",
      points: [
        "**Word Count & Structure**: Ensure your answer is robust but concise (between 50 and 250 words).",
        "**Action Verbs**: Verbs like 'engineered', 'led', 'designed', 'optimized', 'solved', or 'built' signal active contribution.",
        "**STAR Keywords**: Using vocabulary like 'Situation', 'Task', 'Action', 'Result', 'goal', 'resolved' shows structural thinking."
      ]
    }
  }
};

if (typeof module !== 'undefined' && module.exports) {
  module.exports = prepData;
}

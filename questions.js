// ============================================================
// QUESTION BANK — MSc DS&AI Selection Test Practice
// ============================================================
// TO CHANGE QUESTIONS: edit this file directly on GitHub
// (open questions.js in your repo → pencil icon → edit → commit).
// The site updates automatically within a minute.
//
// Question format:
//   type: "mcq"   → options: [...], answer: index of correct option (0-based)
//   type: "text"  → accepted: ["ans1", "ans2"] (case-insensitive match)
//   topic: used for the live per-topic score breakdown
//   explain: shown after answering (practice mode) or after submit (exam mode)
// ============================================================

const QUESTIONS = [
  // ---------- Analytical / Aptitude ----------
  {
    topic: "Aptitude",
    type: "text",
    q: "What comes next in the series: 2, 6, 12, 20, 30, ___?",
    accepted: ["42"],
    explain: "Differences increase by 2 each time: 4, 6, 8, 10, 12 → 30 + 12 = 42."
  },
  {
    topic: "Aptitude",
    type: "text",
    q: "In a class of 40 students, 25 study Python, 18 study Java, and 8 study both. How many study neither?",
    accepted: ["5"],
    explain: "25 + 18 − 8 = 35 study at least one; 40 − 35 = 5."
  },
  {
    topic: "Aptitude",
    type: "mcq",
    q: "If all Glorks are Snarps, and some Snarps are Trins, which must be true?",
    options: ["All Glorks are Trins", "Some Glorks are Trins", "No Glorks are Trins", "None of the above"],
    answer: 3,
    explain: "Nothing must follow — the Snarps that are Trins may not include any Glorks."
  },

  // ---------- Programming ----------
  {
    topic: "Programming",
    type: "mcq",
    q: "What is the output?\n\ndef f(x, lst=[]):\n    lst.append(x)\n    return lst\n\nprint(f(1))\nprint(f(2))",
    options: ["[1] then [2]", "[1] then [1, 2]", "[1, 2] then [1, 2]", "Error"],
    answer: 1,
    explain: "The classic mutable default argument trap — the same list object persists between calls."
  },
  {
    topic: "Programming",
    type: "text",
    q: "What does this print?\n\nx = [1, 2, 3]\ny = x\ny.append(4)\nprint(len(x))",
    accepted: ["4"],
    explain: "y = x copies the reference, not the list — both names point to the same object."
  },
  {
    topic: "Programming",
    type: "mcq",
    q: "Which of the following is true about Python?",
    options: ["It is statically typed", "Variables must be declared with types", "It is dynamically typed", "It doesn't support OOP"],
    answer: 2,
    explain: "Python is dynamically typed — types are checked at runtime."
  },

  // ---------- Data Structures & Algorithms ----------
  {
    topic: "DSA",
    type: "mcq",
    q: "What is the worst-case time complexity of quicksort?",
    options: ["O(n log n)", "O(n²)", "O(log n)", "O(n)"],
    answer: 1,
    explain: "O(n²) worst case (e.g. sorted input with a poor pivot); O(n log n) on average."
  },
  {
    topic: "DSA",
    type: "mcq",
    q: "Which data structure is most suitable for implementing undo functionality in a text editor?",
    options: ["Queue", "Stack", "Heap", "Linked list"],
    answer: 1,
    explain: "Last-in-first-out matches undo order."
  },
  {
    topic: "DSA",
    type: "mcq",
    q: "The in-order traversal of a binary search tree produces elements in ___ order.",
    options: ["Random", "Insertion", "Sorted ascending", "Reverse sorted"],
    answer: 2,
    explain: "In-order traversal of a BST visits nodes in sorted (ascending) order."
  },
  {
    topic: "DSA",
    type: "mcq",
    q: "What is the time complexity of searching in a balanced binary search tree with n nodes?",
    options: ["O(1)", "O(log n)", "O(n)", "O(n log n)"],
    answer: 1,
    explain: "Each comparison halves the search space in a balanced tree."
  },

  // ---------- Databases ----------
  {
    topic: "Databases",
    type: "mcq",
    q: "Employee(id, name, dept_id) and Department(dept_id, dept_name). Which query counts employees per department INCLUDING departments with zero employees?",
    options: [
      "SELECT dept_name, COUNT(e.id) FROM Department d INNER JOIN Employee e ON d.dept_id = e.dept_id GROUP BY dept_name",
      "SELECT dept_name, COUNT(e.id) FROM Department d LEFT JOIN Employee e ON d.dept_id = e.dept_id GROUP BY dept_name",
      "SELECT dept_name, COUNT(*) FROM Employee GROUP BY dept_id",
      "SELECT dept_name, SUM(e.id) FROM Department d LEFT JOIN Employee e ON d.dept_id = e.dept_id GROUP BY dept_name"
    ],
    answer: 1,
    explain: "LEFT JOIN keeps departments with no matching employees; COUNT(e.id) counts 0 for them. INNER JOIN would drop empty departments."
  },
  {
    topic: "Databases",
    type: "mcq",
    q: "A relation is in 2NF but has a transitive dependency. Which normal form does it violate?",
    options: ["1NF", "2NF", "3NF", "BCNF"],
    answer: 2,
    explain: "3NF requires no transitive dependencies of non-key attributes on the key."
  },
  {
    topic: "Databases",
    type: "text",
    q: "Which ACID property ensures that a transaction is all-or-nothing?",
    accepted: ["atomicity", "atomic"],
    explain: "Atomicity — either every operation in the transaction commits, or none do."
  },

  // ---------- AI & Data Science ----------
  {
    topic: "AI / DS",
    type: "text",
    q: "A model performs very well on training data but poorly on unseen data. This problem is called ___.",
    accepted: ["overfitting", "over fitting", "over-fitting"],
    explain: "Overfitting. Remedies: regularization, more data, cross-validation, simpler models, dropout."
  },
  {
    topic: "AI / DS",
    type: "mcq",
    q: "Which of these is an unsupervised learning algorithm?",
    options: ["Logistic regression", "k-means clustering", "Decision tree classification", "Linear regression"],
    answer: 1,
    explain: "k-means finds clusters without labelled outputs; the others learn from labelled data."
  },
  {
    topic: "AI / DS",
    type: "mcq",
    q: "A classifier for a rare disease (1% of population) predicts 'no disease' for everyone and gets 99% accuracy. Which metric best reveals its weakness?",
    options: ["Accuracy", "Recall", "Training time", "Number of features"],
    answer: 1,
    explain: "Recall for the disease class is 0% — it catches none of the actual cases."
  },
  {
    topic: "AI / DS",
    type: "mcq",
    q: "A spam filter flags 80 of 100 actual spam emails; of the 120 emails it flagged, 80 were actually spam. Precision and recall are:",
    options: ["P = 80%, R = 66.7%", "P = 66.7%, R = 80%", "P = 80%, R = 80%", "P = 66.7%, R = 66.7%"],
    answer: 1,
    explain: "Precision = 80/120 ≈ 66.7% (of flagged, how many were spam). Recall = 80/100 = 80% (of actual spam, how many were caught)."
  },
  {
    topic: "AI / DS",
    type: "mcq",
    q: "In A* search, f(n) = g(n) + h(n). What are g(n) and h(n)?",
    options: [
      "g = heuristic to goal, h = cost from start",
      "g = cost from start to n, h = heuristic estimate from n to goal",
      "Both are heuristic estimates",
      "g = depth, h = branching factor"
    ],
    answer: 1,
    explain: "g(n) is the actual path cost so far; h(n) estimates the remaining cost to the goal."
  },
  {
    topic: "AI / DS",
    type: "mcq",
    q: "A disease test is 95% accurate (sensitivity and specificity). The disease affects 1 in 1000 people. If a person tests positive, the probability they have the disease is closest to:",
    options: ["95%", "50%", "2%", "20%"],
    answer: 2,
    explain: "Out of 1000 people: ~1 true positive vs ~50 false positives (5% of 999). ≈ 1/51 ≈ 2%. Classic base-rate question."
  },

  // ---------- Statistics ----------
  {
    topic: "Statistics",
    type: "mcq",
    q: "For the dataset {2, 4, 4, 4, 5, 5, 7, 9}, the mean, median and mode are:",
    options: [
      "Mean 5, Median 4.5, Mode 4",
      "Mean 4.5, Median 5, Mode 4",
      "Mean 5, Median 4, Mode 4.5",
      "Mean 4, Median 4.5, Mode 5"
    ],
    answer: 0,
    explain: "Sum 40 / 8 = 5; middle two values are 4 and 5 → median 4.5; 4 appears most often."
  },
  {
    topic: "Statistics",
    type: "mcq",
    q: "A correlation coefficient of r = −0.9 between two variables indicates:",
    options: ["Weak positive relationship", "Strong negative relationship", "No relationship", "Causation"],
    answer: 1,
    explain: "Magnitude near 1 = strong; negative sign = inverse relationship. Correlation never proves causation."
  },

  // ---------- Operating Systems ----------
  {
    topic: "OS",
    type: "mcq",
    q: "Which is NOT one of the four necessary conditions for deadlock?",
    options: ["Mutual exclusion", "Hold and wait", "Preemption", "Circular wait"],
    answer: 2,
    explain: "The condition is NO preemption — resources cannot be forcibly taken. The four: mutual exclusion, hold and wait, no preemption, circular wait."
  },
  {
    topic: "OS",
    type: "mcq",
    q: "The main difference between a process and a thread is:",
    options: [
      "Threads share memory space; processes don't",
      "Processes are always faster",
      "Threads can't run in parallel",
      "Processes share memory space"
    ],
    answer: 0,
    explain: "Threads within a process share the address space; processes are isolated."
  },

  // ---------- Networking ----------
  {
    topic: "Networking",
    type: "mcq",
    q: "Which protocol is connection-oriented?",
    options: ["UDP", "TCP", "IP", "ICMP"],
    answer: 1,
    explain: "TCP establishes a connection (three-way handshake) and guarantees ordered delivery."
  },
  {
    topic: "Networking",
    type: "mcq",
    q: "At which OSI layer does a router primarily operate?",
    options: ["Layer 2 (Data link)", "Layer 3 (Network)", "Layer 4 (Transport)", "Layer 7 (Application)"],
    answer: 1,
    explain: "Routers forward packets based on IP addresses — the network layer."
  },

  // ---------- Theory of Computing ----------
  {
    topic: "Theory",
    type: "mcq",
    q: "Which of the following languages can be recognized by a finite automaton?",
    options: ["aⁿbⁿ (equal a's and b's)", "Strings ending in \"01\"", "Balanced parentheses", "Palindromes"],
    answer: 1,
    explain: "The others all require counting/memory beyond a finite number of states."
  },
  {
    topic: "Theory",
    type: "mcq",
    q: "True or false: every regular language is also context-free.",
    options: ["True", "False"],
    answer: 0,
    explain: "Regular ⊂ context-free — every DFA can be simulated by a pushdown automaton."
  },

  // ---------- Software Engineering & Systems ----------
  {
    topic: "SE / Systems",
    type: "text",
    q: "In agile development, work is delivered in short iterations called ___.",
    accepted: ["sprints", "sprint", "iterations", "iteration"],
    explain: "Sprints (Scrum terminology) or iterations."
  },
  {
    topic: "SE / Systems",
    type: "text",
    q: "Convert the binary number 10110 to decimal.",
    accepted: ["22"],
    explain: "16 + 4 + 2 = 22."
  },
  {
    topic: "SE / Systems",
    type: "text",
    q: "What is the two's complement representation of −5 in 8 bits?",
    accepted: ["11111011"],
    explain: "5 = 00000101 → invert → 11111010 → add 1 → 11111011."
  }
];

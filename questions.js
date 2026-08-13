// ============================================================
// QUESTION BANK — MSc DS&AI Selection Test Practice
// 3 papers × 40 questions
// ============================================================
// TO CHANGE QUESTIONS: edit this file on GitHub (pencil icon → commit).
// The live site updates automatically within a minute.
//
// Structure:  PAPERS = [ { name, questions: [ ... ] }, ... ]
// Question format:
//   type: "mcq"  → options: [...], answer: index of correct option (0-based)
//   type: "text" → accepted: ["ans1","ans2"] (case-insensitive match)
//   topic: used for the live per-topic breakdown
//   explain: shown after marking
// ============================================================

const PAPERS = [
{
name: "Paper 1",
questions: [
{ topic:"Aptitude", type:"text", q:"What comes next in the series: 2, 6, 12, 20, 30, ___?", accepted:["42"], explain:"Differences increase by 2: 4, 6, 8, 10, 12 → 30 + 12 = 42." },
{ topic:"Aptitude", type:"text", q:"In a class of 40 students, 25 study Python, 18 study Java, and 8 study both. How many study neither?", accepted:["5"], explain:"25 + 18 − 8 = 35 study at least one; 40 − 35 = 5." },
{ topic:"Aptitude", type:"mcq", q:"If all Glorks are Snarps, and some Snarps are Trins, which must be true?", options:["All Glorks are Trins","Some Glorks are Trins","No Glorks are Trins","None of the above"], answer:3, explain:"Nothing must follow — the Snarps that are Trins may not include any Glorks." },
{ topic:"Aptitude", type:"mcq", q:"At 3:15, the angle between the hour and minute hands of a clock is:", options:["0°","7.5°","30°","37.5°"], answer:1, explain:"Minute hand at 90°; hour hand at 90° + 15/60 × 30° = 97.5°. Difference = 7.5°." },
{ topic:"Programming", type:"mcq", q:"What is the output?\n\ndef f(x, lst=[]):\n    lst.append(x)\n    return lst\n\nprint(f(1))\nprint(f(2))", options:["[1] then [2]","[1] then [1, 2]","[1, 2] then [1, 2]","Error"], answer:1, explain:"Mutable default argument trap — the same list persists between calls." },
{ topic:"Programming", type:"text", q:"What does this print?\n\nx = [1, 2, 3]\ny = x\ny.append(4)\nprint(len(x))", accepted:["4"], explain:"y = x copies the reference — both names point to the same list." },
{ topic:"Programming", type:"mcq", q:"Which of the following is true about Python?", options:["It is statically typed","Variables must be declared with types","It is dynamically typed","It doesn't support OOP"], answer:2, explain:"Python checks types at runtime — dynamic typing." },
{ topic:"Programming", type:"text", q:"What does print(2 ** 3 ** 2) output in Python?", accepted:["512"], explain:"** is right-associative: 2 ** (3 ** 2) = 2⁹ = 512." },
{ topic:"DSA", type:"mcq", q:"What is the worst-case time complexity of quicksort?", options:["O(n log n)","O(n²)","O(log n)","O(n)"], answer:1, explain:"O(n²) with poor pivots (e.g. sorted input); O(n log n) average." },
{ topic:"DSA", type:"mcq", q:"Which data structure is most suitable for implementing undo functionality?", options:["Queue","Stack","Heap","Linked list"], answer:1, explain:"Last-in-first-out matches undo order." },
{ topic:"DSA", type:"mcq", q:"In-order traversal of a binary search tree produces elements in ___ order.", options:["Random","Insertion","Sorted ascending","Reverse sorted"], answer:2, explain:"Left–root–right visits BST nodes in ascending order." },
{ topic:"DSA", type:"mcq", q:"Average-case time complexity of search in a hash table is:", options:["O(1)","O(log n)","O(n)","O(n log n)"], answer:0, explain:"Direct bucket access via the hash function — constant on average." },
{ topic:"Databases", type:"mcq", q:"Employee(id, name, dept_id), Department(dept_id, dept_name). Which query counts employees per department INCLUDING empty departments?", options:["INNER JOIN then GROUP BY","LEFT JOIN from Department then GROUP BY","GROUP BY on Employee only","CROSS JOIN then GROUP BY"], answer:1, explain:"LEFT JOIN from Department keeps departments with no employees; COUNT(e.id) gives 0 for them." },
{ topic:"Databases", type:"mcq", q:"A relation in 2NF with a transitive dependency violates:", options:["1NF","2NF","3NF","BCNF"], answer:2, explain:"3NF forbids transitive dependencies of non-key attributes on the key." },
{ topic:"Databases", type:"text", q:"Which ACID property ensures a transaction is all-or-nothing?", accepted:["atomicity","atomic"], explain:"Atomicity — every operation commits or none do." },
{ topic:"Databases", type:"mcq", q:"Which index structure best supports range queries (e.g. BETWEEN)?", options:["Hash index","B-tree index","Bitmap only","No index helps"], answer:1, explain:"B-trees keep keys ordered, so ranges scan sequentially; hash indexes only support equality." },
{ topic:"AI / DS", type:"text", q:"A model performs very well on training data but poorly on unseen data. This problem is called ___.", accepted:["overfitting","over fitting","over-fitting"], explain:"Overfitting — remedies: regularization, more data, cross-validation, dropout." },
{ topic:"AI / DS", type:"mcq", q:"Which of these is an unsupervised learning algorithm?", options:["Logistic regression","k-means clustering","Decision tree classification","Linear regression"], answer:1, explain:"k-means needs no labels; the others learn from labelled data." },
{ topic:"AI / DS", type:"mcq", q:"A classifier for a rare disease (1%) predicts 'no disease' for everyone: 99% accuracy. Which metric reveals the weakness?", options:["Accuracy","Recall","Training time","Number of features"], answer:1, explain:"Recall for the disease class is 0% — no actual cases are caught." },
{ topic:"AI / DS", type:"mcq", q:"A spam filter flags 80 of 100 actual spam; of 120 flagged, 80 were spam. Precision and recall:", options:["P = 80%, R = 66.7%","P = 66.7%, R = 80%","P = 80%, R = 80%","P = 66.7%, R = 66.7%"], answer:1, explain:"Precision = 80/120 ≈ 66.7%; Recall = 80/100 = 80%." },
{ topic:"AI / DS", type:"mcq", q:"In A* search, f(n) = g(n) + h(n). g and h are:", options:["g = heuristic, h = cost so far","g = cost from start, h = heuristic to goal","Both heuristics","g = depth, h = branching factor"], answer:1, explain:"g(n) is the actual cost so far; h(n) estimates remaining cost." },
{ topic:"AI / DS", type:"mcq", q:"The main purpose of k-fold cross-validation is to:", options:["Speed up training","Estimate how the model generalizes to unseen data","Increase dataset size","Tune the GPU"], answer:1, explain:"Rotating validation folds gives a more reliable estimate of generalization performance." },
{ topic:"Statistics", type:"mcq", q:"For {2, 4, 4, 4, 5, 5, 7, 9}, mean, median and mode are:", options:["Mean 5, Median 4.5, Mode 4","Mean 4.5, Median 5, Mode 4","Mean 5, Median 4, Mode 4.5","Mean 4, Median 4.5, Mode 5"], answer:0, explain:"Sum 40/8 = 5; middle values 4,5 → 4.5; 4 appears most." },
{ topic:"Statistics", type:"mcq", q:"A correlation of r = −0.9 indicates:", options:["Weak positive relationship","Strong negative relationship","No relationship","Causation"], answer:1, explain:"Magnitude near 1 = strong; negative = inverse. Correlation ≠ causation." },
{ topic:"Statistics", type:"mcq", q:"A test is 95% accurate; a disease affects 1 in 1000. Given a positive test, probability of actually having it is closest to:", options:["95%","50%","2%","20%"], answer:2, explain:"~1 true positive vs ~50 false positives per 1000 → ≈ 2%. Base-rate effect." },
{ topic:"Statistics", type:"text", q:"What is the standard deviation of the dataset {2, 2, 2, 2}?", accepted:["0","zero"], explain:"No spread around the mean → standard deviation is 0." },
{ topic:"OS", type:"mcq", q:"Which is NOT one of the four necessary deadlock conditions?", options:["Mutual exclusion","Hold and wait","Preemption","Circular wait"], answer:2, explain:"The condition is NO preemption. The four: mutual exclusion, hold and wait, no preemption, circular wait." },
{ topic:"OS", type:"mcq", q:"The main difference between a process and a thread:", options:["Threads share memory space; processes don't","Processes are always faster","Threads can't run in parallel","Processes share memory space"], answer:0, explain:"Threads share their process's address space; processes are isolated." },
{ topic:"OS", type:"text", q:"The memory-management technique that divides memory into fixed-size blocks swapped between RAM and disk is called ___.", accepted:["paging"], explain:"Paging — fixed-size pages/frames; segmentation uses variable sizes." },
{ topic:"OS", type:"mcq", q:"Round-robin scheduling allocates the CPU using:", options:["Priority levels","A fixed time quantum per process","Shortest job first","Random selection"], answer:1, explain:"Each ready process gets a fixed time slice in turn." },
{ topic:"Networking", type:"mcq", q:"Which protocol is connection-oriented?", options:["UDP","TCP","IP","ICMP"], answer:1, explain:"TCP uses a three-way handshake and guarantees ordered delivery." },
{ topic:"Networking", type:"mcq", q:"At which OSI layer does a router primarily operate?", options:["Layer 2 (Data link)","Layer 3 (Network)","Layer 4 (Transport)","Layer 7 (Application)"], answer:1, explain:"Routers forward packets by IP address — the network layer." },
{ topic:"Networking", type:"mcq", q:"DNS translates domain names into:", options:["MAC addresses","IP addresses","Port numbers","URLs"], answer:1, explain:"DNS resolves human-readable names to IP addresses." },
{ topic:"Theory", type:"mcq", q:"Which language can a finite automaton recognize?", options:["aⁿbⁿ (equal a's and b's)","Strings ending in \"01\"","Balanced parentheses","Palindromes"], answer:1, explain:"The others need counting/memory beyond finite states." },
{ topic:"Theory", type:"mcq", q:"Every regular language is also context-free.", options:["True","False"], answer:0, explain:"Regular ⊂ context-free." },
{ topic:"Theory", type:"mcq", q:"The halting problem is:", options:["Decidable","Undecidable","NP-complete","Solvable with more memory"], answer:1, explain:"Turing proved no algorithm can decide halting for all program–input pairs." },
{ topic:"SE / Systems", type:"text", q:"In agile development, work is delivered in short iterations called ___.", accepted:["sprints","sprint","iterations","iteration"], explain:"Sprints (Scrum) or iterations." },
{ topic:"SE / Systems", type:"text", q:"Convert the binary number 10110 to decimal.", accepted:["22"], explain:"16 + 4 + 2 = 22." },
{ topic:"SE / Systems", type:"text", q:"What is the two's complement representation of −5 in 8 bits?", accepted:["11111011"], explain:"5 = 00000101 → invert → 11111010 → +1 → 11111011." },
{ topic:"SE / Systems", type:"mcq", q:"A software license that lets you modify and redistribute code but requires derivatives to use the same license is:", options:["MIT","GPL (copyleft)","Proprietary","Public domain"], answer:1, explain:"GPL's copyleft clause requires derived works to remain GPL; MIT has no such requirement." }
]
},
{
name: "Paper 2",
questions: [
{ topic:"Aptitude", type:"text", q:"What comes next: 1, 1, 2, 3, 5, 8, ___?", accepted:["13"], explain:"Fibonacci — each term is the sum of the previous two." },
{ topic:"Aptitude", type:"mcq", q:"If 5 machines make 5 widgets in 5 minutes, how long do 100 machines take to make 100 widgets?", options:["100 minutes","5 minutes","20 minutes","1 minute"], answer:1, explain:"Each machine makes 1 widget in 5 minutes — 100 machines make 100 widgets in the same 5 minutes." },
{ topic:"Aptitude", type:"mcq", q:"Which number is the odd one out: 2, 3, 5, 7, 9, 11?", options:["3","5","9","11"], answer:2, explain:"All others are prime; 9 = 3 × 3." },
{ topic:"Aptitude", type:"mcq", q:"A is taller than B; B is taller than C. Which must be true?", options:["A is the shortest","C is the shortest of the three","B is the tallest","Nothing can be concluded"], answer:1, explain:"Transitivity: A > B > C, so C is shortest among the three." },
{ topic:"Programming", type:"text", q:"What does print(len(\"hello\"[1:4])) output in Python?", accepted:["3"], explain:"\"hello\"[1:4] = \"ell\" — slice end index is exclusive → length 3." },
{ topic:"Programming", type:"text", q:"In Java, which keyword prevents a class from being inherited?", accepted:["final"], explain:"final on a class forbids subclassing." },
{ topic:"Programming", type:"mcq", q:"What is [x*x for x in range(3)] in Python?", options:["[1, 4, 9]","[0, 1, 4]","[0, 1, 2]","[1, 2, 3]"], answer:1, explain:"range(3) = 0,1,2 → squares 0, 1, 4." },
{ topic:"Programming", type:"mcq", q:"What is printed?\n\nx = 10\ndef f():\n    x = 5\nf()\nprint(x)", options:["5","10","Error","None"], answer:1, explain:"x = 5 creates a new local variable inside f; the global x is untouched." },
{ topic:"Programming", type:"mcq", q:"Defining several methods with the same name but different parameter lists is called:", options:["Overriding","Overloading","Inheritance","Encapsulation"], answer:1, explain:"Overloading = same name, different signatures. Overriding = subclass redefines a parent method." },
{ topic:"DSA", type:"mcq", q:"Binary search requires the input to be:", options:["A linked list","Sorted","Unique values only","Balanced"], answer:1, explain:"Halving the search space only works on ordered data." },
{ topic:"DSA", type:"mcq", q:"Time complexity of inserting at the head of a singly linked list:", options:["O(1)","O(log n)","O(n)","O(n²)"], answer:0, explain:"Just repoint the head — constant time." },
{ topic:"DSA", type:"mcq", q:"Which sorting algorithm is stable?", options:["Quicksort (typical)","Heapsort","Merge sort","Selection sort"], answer:2, explain:"Merge sort preserves the relative order of equal elements." },
{ topic:"DSA", type:"mcq", q:"Breadth-first search (BFS) uses which data structure?", options:["Stack","Queue","Heap","Hash table"], answer:1, explain:"BFS explores level by level using a FIFO queue; DFS uses a stack." },
{ topic:"DSA", type:"mcq", q:"Maximum number of nodes in a binary tree of height h (root at height 0):", options:["2h","2^h","2^(h+1) − 1","h²"], answer:2, explain:"Full binary tree: 1 + 2 + 4 + … + 2^h = 2^(h+1) − 1." },
{ topic:"Databases", type:"text", q:"Which SQL keyword removes duplicate rows from a SELECT result?", accepted:["distinct","select distinct"], explain:"SELECT DISTINCT returns unique rows." },
{ topic:"Databases", type:"mcq", q:"A primary key must be:", options:["Numeric","Unique and NOT NULL","Indexed by hash","A single column"], answer:1, explain:"It uniquely identifies each row, so no duplicates and no NULLs; it can span multiple columns." },
{ topic:"Databases", type:"mcq", q:"The difference between WHERE and HAVING is:", options:["No difference","WHERE filters rows before grouping; HAVING filters groups after aggregation","HAVING is faster","WHERE works only with JOINs"], answer:1, explain:"HAVING applies conditions to aggregated groups (e.g. COUNT(*) > 5)." },
{ topic:"Databases", type:"mcq", q:"A transaction reading data written by another uncommitted transaction is called a:", options:["Phantom read","Dirty read","Lost update","Deadlock"], answer:1, explain:"Dirty read — prevented at READ COMMITTED isolation and above." },
{ topic:"AI / DS", type:"mcq", q:"If the learning rate in gradient descent is too large, training typically:", options:["Converges faster and better","Overshoots and may diverge","Has no effect","Underfits guaranteed"], answer:1, explain:"Steps jump past the minimum; loss oscillates or explodes." },
{ topic:"AI / DS", type:"mcq", q:"Precision is defined as:", options:["TP / (TP + FN)","TP / (TP + FP)","TN / (TN + FP)","(TP + TN) / total"], answer:1, explain:"Of everything predicted positive, how many really were. TP/(TP+FN) is recall." },
{ topic:"AI / DS", type:"mcq", q:"Which activation function outputs values between 0 and 1?", options:["ReLU","Sigmoid","Tanh","Linear"], answer:1, explain:"Sigmoid squashes to (0,1); tanh gives (−1,1); ReLU gives [0,∞)." },
{ topic:"AI / DS", type:"mcq", q:"In k-nearest neighbours, choosing k too small tends to cause:", options:["Underfitting","Overfitting / sensitivity to noise","Faster training","Lower variance"], answer:1, explain:"Tiny k lets single noisy points decide the prediction — high variance." },
{ topic:"AI / DS", type:"mcq", q:"Training accuracy 95%, test accuracy 60%. The model is most likely:", options:["Underfitting","Overfitting","Well-fitted","Untrainable"], answer:1, explain:"A large train–test gap is the signature of overfitting." },
{ topic:"AI / DS", type:"mcq", q:"The minimax algorithm is used in:", options:["Clustering","Two-player adversarial games","Regression","Dimensionality reduction"], answer:1, explain:"It picks moves assuming the opponent plays optimally against you." },
{ topic:"Statistics", type:"mcq", q:"Probability of getting two heads in two fair coin tosses:", options:["1/2","1/3","1/4","3/4"], answer:2, explain:"1/2 × 1/2 = 1/4." },
{ topic:"Statistics", type:"mcq", q:"Which measure of central tendency is most resistant to outliers?", options:["Mean","Median","Range","Sum"], answer:1, explain:"The median depends only on rank order, not extreme values." },
{ topic:"Statistics", type:"mcq", q:"Variance is the square of the:", options:["Mean","Median","Standard deviation","Range"], answer:2, explain:"σ² = variance; σ = standard deviation." },
{ topic:"Statistics", type:"mcq", q:"P(A) = 0.5 and P(B) = 0.5, with A and B independent. P(A and B) =", options:["1.0","0.5","0.25","0"], answer:2, explain:"Independence: P(A∩B) = P(A) × P(B) = 0.25." },
{ topic:"OS", type:"text", q:"Round-robin scheduling gives each process a fixed slice of CPU time called a time ___.", accepted:["quantum","slice","time quantum","time slice"], explain:"The time quantum (or time slice)." },
{ topic:"OS", type:"mcq", q:"Thrashing occurs when a system:", options:["Runs out of disk","Spends most time paging instead of executing","Has too few processes","Overheats"], answer:1, explain:"Excessive page faults — memory is over-committed, so the CPU mostly waits on swapping." },
{ topic:"OS", type:"mcq", q:"How many threads can hold a mutex at the same time?", options:["1","2","Any number","0"], answer:0, explain:"A mutex grants exclusive ownership to exactly one holder; counting semaphores can allow more." },
{ topic:"OS", type:"mcq", q:"The fork() system call in Unix creates:", options:["A new thread","A new child process","A new file","A pipe"], answer:1, explain:"fork() duplicates the calling process into a child." },
{ topic:"Networking", type:"text", q:"What is the default port number for HTTP?", accepted:["80"], explain:"HTTP: 80; HTTPS: 443." },
{ topic:"Networking", type:"mcq", q:"TCP operates at which OSI layer?", options:["Network","Transport","Session","Data link"], answer:1, explain:"TCP and UDP are transport-layer (layer 4) protocols." },
{ topic:"Networking", type:"mcq", q:"Subnet mask 255.255.255.0 in CIDR notation is:", options:["/8","/16","/24","/32"], answer:2, explain:"Three full octets = 24 network bits." },
{ topic:"Networking", type:"mcq", q:"HTTPS secures traffic using:", options:["Plain text with a password","TLS/SSL encryption","Compression","VPN tunnelling"], answer:1, explain:"HTTPS = HTTP over TLS (formerly SSL)." },
{ topic:"Theory", type:"mcq", q:"Regular expressions are equivalent in power to:", options:["Turing machines","Pushdown automata","Finite automata","Context-sensitive grammars"], answer:2, explain:"Kleene's theorem: regex and finite automata describe exactly the regular languages." },
{ topic:"Theory", type:"mcq", q:"Context-free languages are recognized by:", options:["Finite automata","Pushdown automata","Linear-bounded automata only","Nothing — they're undecidable"], answer:1, explain:"A PDA's stack provides the memory that context-free languages need." },
{ topic:"SE / Systems", type:"text", q:"Convert hexadecimal FF to decimal.", accepted:["255"], explain:"F = 15 → 15 × 16 + 15 = 255." },
{ topic:"SE / Systems", type:"mcq", q:"Good software design aims for coupling that is ___ and cohesion that is ___:", options:["high, high","high, low","low, high","low, low"], answer:2, explain:"Modules should depend little on each other (low coupling) and each do one focused job well (high cohesion)." }
]
},
{
name: "Paper 3",
questions: [
{ topic:"Aptitude", type:"text", q:"What comes next: 3, 6, 11, 18, 27, ___?", accepted:["38"], explain:"Differences: +3, +5, +7, +9, +11 → 27 + 11 = 38." },
{ topic:"Aptitude", type:"text", q:"If letters map to positions (A=1 … Z=26) and CAT = 3+1+20 = 24, what is DOG?", accepted:["26"], explain:"D=4, O=15, G=7 → 26." },
{ topic:"Aptitude", type:"text", q:"What is 40% of 250?", accepted:["100"], explain:"0.4 × 250 = 100." },
{ topic:"Aptitude", type:"mcq", q:"All roses are flowers. Some flowers fade quickly. Therefore:", options:["All roses fade quickly","Some roses fade quickly","No roses fade quickly","None of these must follow"], answer:3, explain:"The quickly-fading flowers may or may not include roses — nothing is forced." },
{ topic:"Programming", type:"mcq", q:"In Python, bool([]) evaluates to:", options:["True","False","Error","None"], answer:1, explain:"Empty containers are falsy in Python." },
{ topic:"Programming", type:"text", q:"Which exception does Python raise for 1 / 0 (integer division by zero)?", accepted:["zerodivisionerror","zero division error"], explain:"ZeroDivisionError." },
{ topic:"Programming", type:"text", q:"In Java, what does JVM stand for?", accepted:["java virtual machine"], explain:"The Java Virtual Machine executes compiled bytecode." },
{ topic:"Programming", type:"mcq", q:"What does print(\"abc\" * 2) output in Python?", options:["abcabc","abc2","Error","abc abc"], answer:0, explain:"String repetition: \"abc\" * 2 = \"abcabc\"." },
{ topic:"Programming", type:"text", q:"Every recursive function must have a ___ case to stop the recursion.", accepted:["base","base case","terminating","termination"], explain:"Without a base case, recursion never terminates (stack overflow)." },
{ topic:"DSA", type:"mcq", q:"Evaluating a postfix (reverse Polish) expression uses which data structure?", options:["Queue","Stack","Tree","Graph"], answer:1, explain:"Push operands; on an operator, pop two, apply, push the result." },
{ topic:"DSA", type:"mcq", q:"Worst-case time complexity of bubble sort:", options:["O(n)","O(n log n)","O(n²)","O(log n)"], answer:2, explain:"Nested passes over the array — quadratic." },
{ topic:"DSA", type:"mcq", q:"A priority queue is most efficiently implemented with a:", options:["Sorted array","Heap","Stack","Hash table"], answer:1, explain:"A binary heap gives O(log n) insert and extract-min/max." },
{ topic:"DSA", type:"mcq", q:"Depth-first search (DFS) naturally uses:", options:["A queue","A stack (or recursion)","A heap","A hash map"], answer:1, explain:"DFS goes deep first — LIFO order, usually via the call stack." },
{ topic:"DSA", type:"mcq", q:"An adjacency matrix for a graph with n vertices requires space:", options:["O(n)","O(n log n)","O(n²)","O(2ⁿ)"], answer:2, explain:"An n × n matrix regardless of how many edges exist." },
{ topic:"Databases", type:"mcq", q:"A foreign key enforces:", options:["Uniqueness","Referential integrity","Faster queries","Encryption"], answer:1, explain:"It guarantees the referenced row exists in the parent table." },
{ topic:"Databases", type:"text", q:"Which SQL command adds a new row to a table?", accepted:["insert","insert into"], explain:"INSERT INTO table (...) VALUES (...)." },
{ topic:"Databases", type:"mcq", q:"The main goal of database normalization is to:", options:["Speed up all queries","Reduce redundancy and update anomalies","Encrypt data","Add more tables for their own sake"], answer:1, explain:"Each fact stored once — avoiding insert/update/delete anomalies." },
{ topic:"Databases", type:"mcq", q:"COUNT(*) differs from COUNT(column) because COUNT(*):", options:["Ignores NULLs","Counts all rows including those with NULLs","Is deprecated","Counts distinct values"], answer:1, explain:"COUNT(column) skips rows where that column is NULL; COUNT(*) counts every row." },
{ topic:"AI / DS", type:"mcq", q:"Which unsupervised technique is used for dimensionality reduction?", options:["Linear regression","PCA (Principal Component Analysis)","Decision trees","Naive Bayes"], answer:1, explain:"PCA projects data onto the directions of highest variance." },
{ topic:"AI / DS", type:"mcq", q:"Recall is defined as:", options:["TP / (TP + FP)","TP / (TP + FN)","TN / (TN + FN)","FP / (FP + TN)"], answer:1, explain:"Of all actual positives, how many were found. TP/(TP+FP) is precision." },
{ topic:"AI / DS", type:"mcq", q:"The ReLU activation outputs what for a negative input?", options:["The input unchanged","0","1","−1"], answer:1, explain:"ReLU(x) = max(0, x)." },
{ topic:"AI / DS", type:"mcq", q:"Which technique specifically helps prevent overfitting in neural networks?", options:["Increasing learning rate","Dropout","More layers always","Removing the test set"], answer:1, explain:"Randomly disabling units during training stops co-adaptation; regularization and early stopping also help." },
{ topic:"AI / DS", type:"mcq", q:"In a confusion matrix, the main diagonal represents:", options:["All errors","Correct predictions","False positives only","Class imbalance"], answer:1, explain:"Diagonal cells are cases where predicted class = actual class." },
{ topic:"AI / DS", type:"mcq", q:"The Turing test evaluates:", options:["Processor speed","Whether a machine's conversation is indistinguishable from a human's","Sorting correctness","Network latency"], answer:1, explain:"An interrogator tries to tell machine from human through conversation." },
{ topic:"Statistics", type:"mcq", q:"Rolling one fair die, the probability of getting a number greater than 4 is:", options:["1/6","1/3","1/2","2/3"], answer:1, explain:"{5, 6} → 2/6 = 1/3." },
{ topic:"Statistics", type:"text", q:"What is the mean of the first five positive integers (1–5)?", accepted:["3"], explain:"15 / 5 = 3." },
{ topic:"Statistics", type:"mcq", q:"In a right-skewed distribution, typically:", options:["Mean < median","Mean > median","Mean = median","Median is undefined"], answer:1, explain:"The long right tail pulls the mean above the median." },
{ topic:"Statistics", type:"mcq", q:"Bayes' theorem states P(A|B) =", options:["P(B|A) P(A) / P(B)","P(A) P(B)","P(B|A) / P(A)","P(A|B) P(B)"], answer:0, explain:"Posterior = likelihood × prior / evidence." },
{ topic:"OS", type:"mcq", q:"The long-term scheduler controls:", options:["Which thread runs next","The degree of multiprogramming (which jobs enter memory)","Disk speed","Interrupt priority"], answer:1, explain:"It admits jobs into the system; the short-term scheduler picks the next process to run." },
{ topic:"OS", type:"mcq", q:"A page fault occurs when:", options:["A page is corrupted","The referenced page is not in main memory","The CPU overheats","Two processes deadlock"], answer:1, explain:"The OS must fetch the page from disk into RAM." },
{ topic:"OS", type:"mcq", q:"During a context switch, the OS saves the process state in the:", options:["Page table","Process Control Block (PCB)","Stack pointer only","Cache"], answer:1, explain:"Registers, program counter, etc. are stored in the PCB for later resumption." },
{ topic:"OS", type:"mcq", q:"Which scheduling algorithm is non-preemptive?", options:["Round robin","First-Come-First-Served (FCFS)","Preemptive SJF","Preemptive priority"], answer:1, explain:"FCFS runs each process to completion (or block) before the next starts." },
{ topic:"Networking", type:"text", q:"How many bits does an IPv4 address have?", accepted:["32"], explain:"Four octets × 8 bits = 32 (IPv6 has 128)." },
{ topic:"Networking", type:"mcq", q:"Which device operates primarily at OSI layer 2?", options:["Router","Switch","Firewall (L7)","Repeater"], answer:1, explain:"Switches forward frames by MAC address — the data-link layer." },
{ topic:"Networking", type:"mcq", q:"The correct order of TCP's three-way handshake is:", options:["ACK, SYN, SYN-ACK","SYN, SYN-ACK, ACK","SYN, ACK, FIN","SYN-ACK, SYN, ACK"], answer:1, explain:"Client SYN → server SYN-ACK → client ACK." },
{ topic:"Networking", type:"mcq", q:"UDP is preferred over TCP for:", options:["File transfer","Live video streaming","Email delivery","Banking transactions"], answer:1, explain:"Low latency matters more than perfect delivery — a lost frame is better skipped than re-sent late." },
{ topic:"Theory", type:"mcq", q:"The pumping lemma for regular languages is mainly used to:", options:["Build DFAs","Prove a language is NOT regular","Minimize states","Convert NFA to DFA"], answer:1, explain:"If a language can't be 'pumped', it can't be regular — a proof by contradiction tool." },
{ topic:"Theory", type:"mcq", q:"A Turing machine is strictly more powerful than a pushdown automaton.", options:["True","False"], answer:0, explain:"TMs recognize all context-free languages and more (e.g. aⁿbⁿcⁿ)." },
{ topic:"SE / Systems", type:"text", q:"What is 1010 AND 0110 (bitwise), in binary?", accepted:["0010","10"], explain:"Bit-by-bit AND: 1010 & 0110 = 0010 (decimal 2)." },
{ topic:"SE / Systems", type:"mcq", q:"A key drawback of the waterfall model is:", options:["Too much customer feedback","Requirements changes are hard to accommodate once phases complete","It has no documentation","It requires daily standups"], answer:1, explain:"Each phase must finish before the next; late-discovered issues are expensive to fix." }
]
}
];

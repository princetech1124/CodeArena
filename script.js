const questionBank = {
    C: {
        Easy: [
            {q:"Who developed C language?",o:["Dennis Ritchie","James Gosling","Guido van Rossum","Bjarne Stroustrup"],a:0},
            {q:"Which symbol ends a C statement?",o:[".",";",":",","],a:1},
            {q:"Which function prints output?",o:["scanf()","print()","printf()","input()"],a:2},
            {q:"Which header file is used for printf()?",o:["stdlib.h","stdio.h","string.h","math.h"],a:1},
            {q:"Which data type stores an integer?",o:["float","char","int","double"],a:2},
            {q:"Which operator is used for addition?",o:["-","+","*","/"],a:1},
            {q:"Which loop executes at least once?",o:["for","while","do-while","None"],a:2},
            {q:"What is the index of the first array element?",o:["1","0","-1","2"],a:1},
            {q:"Which function takes input?",o:["printf()","scanf()","strlen()","main()"],a:1},
            {q:"Which keyword returns a value from a function?",o:["break","continue","return","void"],a:2}
        ],

        Medium: [
            {q:"Which is the format specifier for integer?",o:["%f","%d","%c","%s"],a:1},
            {q:"What is the output of 10 % 3?",o:["3","1","0","2"],a:1},
            {q:"Which keyword is used for decision making?",o:["if","loop","int","void"],a:0},
            {q:"Which statement skips the current loop iteration?",o:["break","exit","continue","return"],a:2},
            {q:"Which operator checks equality?",o:["=","==","!=","<="],a:1},
            {q:"What does strlen() return?",o:["String length","Array size","Address","Character"],a:0},
            {q:"Which loop is commonly used when iterations are known?",o:["while","do-while","for","switch"],a:2},
            {q:"Which keyword declares a constant variable?",o:["static","const","auto","extern"],a:1},
            {q:"Which is a valid character declaration?",o:["char ch='A';","char ch=A;","character ch='A';","int ch='A';"],a:0},
            {q:"What is the output of sizeof(char)?",o:["2","4","1","8"],a:2}
        ],

        Hard: [
            {q:"What is a pointer?",o:["Variable storing address","Loop","Function","Operator"],a:0},
            {q:"Which operator gives the address of a variable?",o:["*","%","&","#"],a:2},
            {q:"Which operator accesses the value stored at a pointer?",o:["&","*","%","!"],a:1},
            {q:"What is a NULL pointer?",o:["Pointer to zero address/no object","Integer pointer","Function","Array"],a:0},
            {q:"Which function allocates dynamic memory?",o:["printf()","malloc()","strlen()","scanf()"],a:1},
            {q:"Which function releases dynamically allocated memory?",o:["delete()","remove()","free()","clear()"],a:2},
            {q:"What is recursion?",o:["Function calling itself","Loop termination","Array sorting","Pointer addition"],a:0},
            {q:"Which storage class preserves a local variable between function calls?",o:["auto","register","static","extern"],a:2},
            {q:"Which operator is used to access a structure member through a pointer?",o:[".","->","&","*"],a:1},
            {q:"Which function compares two strings?",o:["strcpy()","strcat()","strcmp()","strlen()"],a:2}
        ]
    },

    Python: {
        Easy: [
            {q:"Who created Python?",o:["Dennis Ritchie","Guido van Rossum","James Gosling","Mark Zuckerberg"],a:1},
            {q:"Which function displays output?",o:["echo()","printf()","print()","display()"],a:2},
            {q:"Which symbol is used for comments?",o:["//","#","/*","@"],a:1},
            {q:"Which extension is used for Python files?",o:[".java",".c",".py",".html"],a:2},
            {q:"Which data type stores whole numbers?",o:["str","int","float","list"],a:1},
            {q:"Which brackets create a list?",o:["{}","()","[]","<>"],a:2},
            {q:"Which keyword defines a function?",o:["function","fun","def","define"],a:2},
            {q:"Which operator performs multiplication?",o:["x","*","%","/"],a:1},
            {q:"How do you take user input?",o:["scanf()","input()","read()","get()"],a:1},
            {q:"Which value represents True?",o:["0","False","True","None"],a:2}
        ],

        Medium: [
            {q:"Which data type is immutable?",o:["List","Dictionary","Set","Tuple"],a:3},
            {q:"What is the output of 5 // 2?",o:["2.5","2","3","1"],a:1},
            {q:"Which keyword is used for a condition?",o:["if","for","def","import"],a:0},
            {q:"What does len() return?",o:["Memory","Length","Type","Address"],a:1},
            {q:"Which keyword is used to import a module?",o:["include","using","import","require"],a:2},
            {q:"What is the output of 2 ** 3?",o:["6","8","9","5"],a:1},
            {q:"Which method adds an item to a list?",o:["add()","insertEnd()","append()","push()"],a:2},
            {q:"Which loop iterates over a sequence?",o:["for","switch","do-while","goto"],a:0},
            {q:"Which data structure stores key-value pairs?",o:["List","Tuple","Dictionary","String"],a:2},
            {q:"What does range(5) generate?",o:["1 to 5","0 to 4","0 to 5","1 to 4"],a:1}
        ],

        Hard: [
            {q:"Which keyword handles exceptions?",o:["try","error","check","throw"],a:0},
            {q:"Which symbol is used for exponentiation?",o:["^","**","//","%"],a:1},
            {q:"What is a lambda function?",o:["Anonymous function","Loop","Class","Module"],a:0},
            {q:"Which keyword creates a class?",o:["object","class","struct","define"],a:1},
            {q:"What does __init__ represent?",o:["Destructor","Constructor/initializer","Loop","Module"],a:1},
            {q:"Which keyword is used to inherit a class?",o:["extends","inherits","Inheritance","Class name in parentheses"],a:3},
            {q:"What is the output of bool([])?",o:["True","False","None","Error"],a:1},
            {q:"Which method returns dictionary keys?",o:["values()","items()","keys()","get()"],a:2},
            {q:"What is a generator commonly created with?",o:["yield","return only","break","continue"],a:0},
            {q:"Which keyword is used to define a generator expression?",o:["generate","yield","No special keyword; parentheses are used","lambda"],a:2}
        ]
    },

    Java: {
        Easy: [
            {q:"Who developed Java?",o:["James Gosling","Dennis Ritchie","Guido van Rossum","Bill Gates"],a:0},
            {q:"Which keyword creates a class?",o:["function","class","define","struct"],a:1},
            {q:"Which method is the entry point of Java?",o:["start()","run()","main()","init()"],a:2},
            {q:"Which extension is used for Java source files?",o:[".class",".java",".js",".py"],a:1},
            {q:"Which keyword creates an object?",o:["new","this","static","void"],a:0},
            {q:"Which data type stores true or false?",o:["int","char","boolean","float"],a:2},
            {q:"Which symbol ends a Java statement?",o:[";",":",".",","],a:0},
            {q:"Which method prints output?",o:["System.out.println()","printf()","echo()","display()"],a:0},
            {q:"Which keyword is used for inheritance?",o:["implements","extends","inherits","superclass"],a:1},
            {q:"Which package is automatically imported?",o:["java.util","java.io","java.lang","java.net"],a:2}
        ],

        Medium: [
            {q:"Which keyword creates an object?",o:["class","new","this","static"],a:1},
            {q:"Which keyword prevents inheritance?",o:["static","final","private","void"],a:1},
            {q:"Which concept allows multiple forms?",o:["Encapsulation","Polymorphism","Abstraction","Inheritance"],a:1},
            {q:"Which keyword refers to the current object?",o:["super","this","static","final"],a:1},
            {q:"Which access modifier is most restrictive?",o:["public","protected","private","default"],a:2},
            {q:"Which keyword is used to implement an interface?",o:["extends","implements","interface","abstract"],a:1},
            {q:"Which block handles exceptions?",o:["try-catch","if-else","for-while","switch-case"],a:0},
            {q:"Which collection allows duplicates?",o:["HashSet","TreeSet","ArrayList","None"],a:2},
            {q:"Which keyword is used to inherit a parent constructor?",o:["this","super","extends","new"],a:1},
            {q:"Which keyword makes a method belong to the class?",o:["final","static","private","abstract"],a:1}
        ],

        Hard: [
            {q:"Which exception is checked?",o:["ArithmeticException","NullPointerException","IOException","ArrayIndexOutOfBoundsException"],a:2},
            {q:"Which collection does not allow duplicate elements?",o:["ArrayList","LinkedList","HashSet","Vector"],a:2},
            {q:"What is method overloading?",o:["Same name with different parameters","Same method in different files","Deleting methods","Changing class name"],a:0},
            {q:"Which keyword prevents method overriding?",o:["static","final","public","protected"],a:1},
            {q:"Which interface is the parent of all Java classes?",o:["Runnable","Serializable","Comparable","No interface; Object is the root class"],a:3},
            {q:"Which keyword is used to explicitly throw an exception?",o:["throws","throw","try","catch"],a:1},
            {q:"What is JVM?",o:["Java Variable Method","Java Virtual Machine","Java Visual Model","Java Verified Mode"],a:1},
            {q:"Which keyword declares an abstract class?",o:["virtual","abstract","interface","static"],a:1},
            {q:"Which method is used to start a thread?",o:["run()","execute()","start()","begin()"],a:2},
            {q:"Which keyword is used to access a parent class constructor?",o:["this","parent","super","base"],a:2}
        ]
    }
};
let playerName = "";

function startApp() {
    const name = document.getElementById("player-name").value.trim();

    if (name === "") {
        alert("Please enter your name!");
        return;
    }

    playerName = name;
    showScreen("home-screen");
}
let language = "";
let level = "";
let questions = [];
let currentQuestion = 0;
let answers = [];
let timeLeft = 600;
let timerInterval = null;
let submitted = false;

function showScreen(id) {
    document.querySelectorAll(".screen").forEach(screen => {
        screen.classList.add("hidden");
    });

    document.getElementById(id).classList.remove("hidden");
}

function selectLanguage(lang) {
    if (!playerName) {
        alert("Please enter your name first!");
        showScreen("name-screen");
        return;
    }

    language = lang;
    document.getElementById("selected-language").textContent =
        lang + " - Select Difficulty";
    showScreen("level-screen");
}

function goHome() {
    clearInterval(timerInterval);
    showScreen("home-screen");
}

function startQuiz(selectedLevel) {

    if (!playerName) {
        alert("Please enter your name first!");
        showScreen("name-screen");
        return;
    }

    if (!language) {
        alert("Please select a language first!");
        showScreen("language-screen");
        return;
    }

    level = selectedLevel;
    questions = questionBank[language][level];

    currentQuestion = 0;
    answers = new Array(questions.length).fill(null);
    timeLeft = 600;
    submitted = false;

    showScreen("quiz-screen");
    showQuestion();
    startTimer();
}

function showQuestion() {
    const q = questions[currentQuestion];

    document.getElementById("question-count").textContent =
        `Question ${currentQuestion + 1}/${questions.length}`;

    document.getElementById("question").textContent = q.q;

    document.getElementById("progress").style.width =
        ((currentQuestion + 1) / questions.length * 100) + "%";

    const optionsBox = document.getElementById("options");
    optionsBox.innerHTML = "";

    q.o.forEach((option, index) => {
        const button = document.createElement("button");

        button.className = "option";
        button.textContent =
            String.fromCharCode(65 + index) + ". " + option;

        if (answers[currentQuestion] === index) {
            button.classList.add("selected");
        }

        button.onclick = () => selectAnswer(index);

        optionsBox.appendChild(button);
    });

    document.getElementById("prev-btn").disabled =
        currentQuestion === 0;

    document.getElementById("next-btn").textContent =
        currentQuestion === questions.length - 1
            ? "Finish"
            : "Next";
}

function selectAnswer(index) {
    if (submitted) return;

    answers[currentQuestion] = index;
    showQuestion();
}

function nextQuestion() {
    if (currentQuestion < questions.length - 1) {
        currentQuestion++;
        showQuestion();
    } else {
        submitQuiz();
    }
}

function previousQuestion() {
    if (currentQuestion > 0) {
        currentQuestion--;
        showQuestion();
    }
}

function startTimer() {
    clearInterval(timerInterval);

    updateTimer();

    timerInterval = setInterval(() => {
        timeLeft--;
        updateTimer();

        if (timeLeft <= 0) {
            submitQuiz();
        }
    }, 1000);
}

function updateTimer() {
    const minutes = Math.floor(timeLeft / 60);
    const seconds = timeLeft % 60;

    document.getElementById("timer").textContent =
        `Time: ${minutes}:${String(seconds).padStart(2, "0")}`;
}
function submitQuiz() {
    if (submitted) return;

    submitted = true;
    clearInterval(timerInterval);

    let score = 0;
    let reviewHTML = "";

    questions.forEach((q, index) => {
        const selected = answers[index];
        const correct = q.a;

        if (selected === correct) {
            score++;
        }

        const selectedText = selected === null
            ? "Not answered"
            : q.o[selected];

        const isCorrect = selected === correct;

        reviewHTML += `
            <div class="review-item">
                <p><strong>Q${index + 1}. ${q.q}</strong></p>

                <p>Your Answer: ${selectedText}</p>

                <p class="correct">
                    Correct Answer: ${q.o[correct]}
                </p>

                <p class="${isCorrect ? "correct" : "wrong"}">
                    ${isCorrect ? "Correct Answer" : "Incorrect Answer"}
                </p>
            </div>
        `;
    });

    const percentage = Math.round(
        (score / questions.length) * 100
    );
    saveQuizResult(score);

    const wrong = questions.length - score;

    document.getElementById("result-name").textContent =
        "Congratulations, " + playerName + "!";

    document.getElementById("final-score").textContent =
        `${score}/${questions.length}`;

    document.getElementById("percentage").textContent =
        percentage + "%";

    document.getElementById("correct-count").textContent = score;

    document.getElementById("wrong-count").textContent = wrong;

    document.getElementById("total-count").textContent =
        questions.length;

    let message = "";

    if (percentage >= 90) {
        message = "Outstanding! You are a Coding Champion!";
    } else if (percentage >= 70) {
        message = "Excellent Work! Keep it up!";
    } else if (percentage >= 50) {
        message = "Good Effort! Keep Practicing!";
    } else {
        message = "Keep Learning! Practice makes you better!";
    }

    document.getElementById("result-message").textContent = message;

    document.getElementById("answer-review").innerHTML =
        reviewHTML;

    showScreen("result-screen");
}

function retakeQuiz() {
    startQuiz(level);
}
let quizHistory = JSON.parse(
    localStorage.getItem("codeArenaHistory") || "[]"
);

function saveQuizResult(score) {
    const percentage = Math.round(
        score / questions.length * 100
    );

    quizHistory.push({
        name: playerName,
        language: language,
        level: level,
        score: score,
        total: questions.length,
        percentage: percentage,
        date: new Date().toLocaleDateString()
    });

    localStorage.setItem(
        "codeArenaHistory",
        JSON.stringify(quizHistory)
    );
}

function showLeaderboard() {
    showScreen("leaderboard-screen");

    const sorted = [...quizHistory].sort(
        (a, b) => b.percentage - a.percentage
    );

    document.getElementById("leaderboard-list").innerHTML =
        sorted.length ? sorted.map((item, index) => `
            <div class="review-item">
                <strong>#${index + 1} ${item.name}</strong>
                <p>${item.language} - ${item.level}</p>
                <p>${item.score}/${item.total} (${item.percentage}%)</p>
            </div>
        `).join("") : "<p>No quiz records yet!</p>";
}

function showHistory() {
    showScreen("history-screen");

    document.getElementById("history-list").innerHTML =
        quizHistory.length ? [...quizHistory].reverse().map(item => `
            <div class="review-item">
                <strong>${item.name}</strong>
                <p>${item.language} - ${item.level}</p>
                <p>Score: ${item.score}/${item.total}</p>
                <p>Percentage: ${item.percentage}%</p>
                <p>Date: ${item.date}</p>
            </div>
        `).join("") : "<p>No quiz history available!</p>";
}
function toggleMenu() {
    document.getElementById("sidebar").classList.toggle("active");
}
function changeName() {
    showScreen("name-screen");
}
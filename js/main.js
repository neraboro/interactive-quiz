const bgMusic = new Audio('assets/minecraft.mp3');
bgMusic.loop = true;
bgMusic.volume = 0.4; 
const clickSound = new Audio('assets/click.mp3');
clickSound.volume = 0.5; 
let currentQuestionIndex = 0; 
let score = 0;
const QuizData = [
    {
        question: "Какой язык программирования чаще всего называют 'змеиным'?",
        a: "Java",
        b: "Python",
        c: "C++",
        correct: "1",
    },
    {
        question: "В каком году человек впервые высадился на Луну?",
        a: 1969,
        b: 1961,
        c: 1975,
        correct: "0",
    },
    {
        question: "Какая планета Солнечной системы самая большая?",
        a: "Марс",
        b: "Сатурн",
        c: "Юпитер",
        correct: "2",
    },
    {
        question: "Что означает аббревиатура HTML?",
        a: "HyperText Markup Language",
        b: "High Tech Modern Language",
        c: "Hyperlink Tool Multi Language",
        correct: "0",
    },
    {
        question: "Сколько бит в одном байте?",
        a: 4,
        b: 8,
        c: 16,
        correct: "1",
    },
    {
        question: "Кто написал 'Ромео и Джульетту'?",
        a: "Чарльз Диккенс",
        b: "Уильям Шекспир",
        c: "Марк Твен",
        correct: "1",
    },
    {
        question: "Какая валюта используется в Японии?",
        a: "Юань",
        b: "Вона",
        c: "Иена",
        correct: "2",
    },
    {
        question: "Как называется самая глубокая точка мирового океана?",
        a: "Бермудский треугольник",
        b: "Марианская впадина",
        c: "Кильская бухта",
        correct: "1"
    },
    {
        question: "Какой химический элемент обозначается символом 'O'?",
        a: "Золото",
        b: "Олово",
        c: "Кислород",
        correct: "2",
    },
    {
        question: "В какой игре нужно строить и выживать в мире из кубов?",
        a: "Terraria",
        b: "Minecraft",
        c: "Genshin Impact",
        correct: "1",
    },
];
function startQuiz(){
    clickSound.play();
    bgMusic.play();
    let current_display = document.getElementById("start");
    current_display.style.display = "none";
    document.querySelector(".body-quiz").style.display = "block";
    loadQuestion();
};
function loadQuestion() {
    const currentData = QuizData[currentQuestionIndex];
    document.getElementById("question").innerText = currentData.question;
    document.getElementById("label1").innerText = currentData.a;
    document.getElementById("label2").innerText = currentData.b;
    document.getElementById("label3").innerText = currentData.c;
    document.getElementById("label1").style.color = "";
    document.getElementById("label2").style.color = "";
    document.getElementById("label3").style.color = "";
    const answers = document.getElementsByName("quiz-ans");
    answers.forEach(input => input.checked = false);
    const progress = ((currentQuestionIndex) / QuizData.length) * 100;
    document.getElementById("progress-bar").style.width = progress + "%";
}
function sendAnswer() {
    clickSound.currentTime = 0;
    clickSound.play();
    
    const answers = document.getElementsByName("quiz-ans");
    let selectedAnswer = null;
    answers.forEach(input => {
        if (input.checked) {
            selectedAnswer = input.value; 
        }
    });
    
    if (selectedAnswer === null) {
        alert("Выберите вариант ответа!");
        return;
    }
    
    const correctAns = QuizData[currentQuestionIndex].correct;
    const labels = ["label1", "label2", "label3"]; 
    document.getElementById(labels[correctAns]).style.color = "green";
    if (selectedAnswer === correctAns) {
        score++; 
    } else {
        document.getElementById(labels[selectedAnswer]).style.color = "red";
    }

    setTimeout(() => {
        currentQuestionIndex++;
        if (currentQuestionIndex < QuizData.length) {
            loadQuestion();
        } else {
            document.getElementById("quiz").innerHTML = `
                <h2>Викторина окончена!</h2>
                <p>Вы прошли все вопросы под музыку Minecraft.</p>
                <p> Ваш результат: ${score}/10 </p>
                <button id="end" onclick="location.reload()"><img src="assets/кнопка начала.png"></button>
            `;
        }
    }, 1000);
}
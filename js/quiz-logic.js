let current = 0;
let userAnswers = new Array(questions.length).fill(null);
let timeLeft = 50 * 60;

function init() {
    document.getElementById('displayName').innerText = localStorage.getItem('studentName') || "طالب غير مسجل";
    document.getElementById('displaySection').innerText = localStorage.getItem('section') || "1";
    
    createBubbles();
    startTimer();
    render();
}

// دالة الفقاعات الملونة المحسنة
function createBubbles() {
    const box = document.getElementById('bubbleBox');
    const colors = ['#6366f1', '#ec4899', '#a5b4fc', '#f9a8d4'];
    
    for(let i=0; i<20; i++) {
        const b = document.createElement('div');
        b.className = 'bubble';
        let size = Math.random() * 60 + 20 + 'px';
        b.style.width = size;
        b.style.height = size;
        b.style.left = Math.random() * 100 + '%';
        b.style.animationDelay = Math.random() * 7 + 's';
        b.style.background = `radial-gradient(circle at 30% 30%, white, ${colors[Math.floor(Math.random()*colors.length)]}33)`;
        box.appendChild(b);
    }
}

function startTimer() {
    const t = setInterval(() => {
        let m = Math.floor(timeLeft / 60);
        let s = timeLeft % 60;
        document.getElementById('timer').innerText = `${m}:${s < 10 ? '0'+s : s}`;
        if(timeLeft <= 0) { clearInterval(t); finish(); }
        timeLeft--;
    }, 1000);
}

function render() {
    const q = questions[current];
    document.getElementById('qText').innerText = q.q;
    document.getElementById('qNumber').innerText = `${current + 1} / ${questions.length}`;
    document.getElementById('bar').style.width = ((current + 1) / questions.length * 100) + '%';
    
    const box = document.getElementById('optionsBox');
    box.innerHTML = '';
    document.getElementById('feedback').style.display = 'none';

    q.o.forEach((opt, i) => {
        const div = document.createElement('div');
        div.className = 'option';
        if(userAnswers[current] !== null) {
            if(i === q.c) div.classList.add('correct');
            else if(i === userAnswers[current]) div.classList.add('wrong');
        }
        div.innerText = opt;
        div.onclick = () => select(i, div);
        box.appendChild(div);
    });
}

function select(i, el) {
    if(userAnswers[current] !== null) return;
    userAnswers[current] = i;
    const isCorrect = (i === questions[current].c);
    
    if(isCorrect) el.classList.add('correct');
    else {
        el.classList.add('wrong');
        document.querySelectorAll('.option')[questions[current].c].classList.add('correct');
    }
    showFeedback(isCorrect);
}

function showFeedback(isCorrect) {
    const fb = document.getElementById('feedback');
    fb.style.display = 'block';
    fb.style.background = isCorrect ? '#dcfce7' : '#fee2e2';
    fb.style.color = isCorrect ? '#166534' : '#991b1b';
    fb.innerText = isCorrect ? "إجابة صحيحة! ✅" : "إجابة خاطئة ❌";
}

function next() {
    if(current < questions.length - 1) { current++; render(); }
    else { finish(); }
}

function prev() { if(current > 0) { current--; render(); } }

function finish() {
    let score = 0;
    userAnswers.forEach((ans, i) => { if(ans === questions[i].c) score++; });
    localStorage.setItem('score', score);
    localStorage.setItem('totalQ', questions.length);
    window.location.href = 'results.html';
}

window.onload = init;
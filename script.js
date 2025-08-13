const allWords = [
 {eng:"sounds good", th:["ฟังดูดี","โอเค","ดีนะ","น่าสนใจ","ฟังแล้วดี"], pron:["ซาว-กูด"]},
 {eng:"surprised", th:["ประหลาดใจ","ตกใจ","ตะลึง","งง","อึ้ง"], pron:["เซอ-ไพรด"]},
 {eng:"language", th:["ภาษา","ภาษาพูด","ภาษาต่างประเทศ","ถ้อยคำ"], pron:["แลง-กวิด"]},
 {eng:"get together", th:["รวมตัวกัน","เจอกัน","รวมกลุ่ม","พบปะ","มาเจอกัน","มาเจอเพื่อน"], pron:["เกด-ทู-เกด-เทอ"]},
 {eng:"tonight", th:["คืนนี้","เย็นนี้","ค่ำนี้"], pron:["ทู-ไน"]},
 {eng:"travel", th:["เดินทาง","ท่องเที่ยว","ไปเที่ยว"], pron:["แทร-เวล"]},
 {eng:"take the subway", th:["ขึ้นรถไฟใต้ดิน","นั่งรถไฟใต้ดิน"], pron:["เทค-เดอะ-ซับ-เว"]},
 {eng:"attend class", th:["เข้าเรียน","เข้าชั้นเรียน","เรียน"], pron:["แอ-เทน-คลาส"]},
 {eng:"excited", th:["ตื่นเต้น","ดีใจ","รู้สึกตื่นเต้น"], pron:["เอก-ไซ-ทิด"]},
 {eng:"unhealthy", th:["ไม่ดีต่อสุขภาพ","ไม่แข็งแรง"], pron:["อัน-เฮล-ที"]},
 {eng:"university", th:["มหาวิทยาลัย","วิทยาลัย"], pron:["ยู-นิ-เวอ-ซิ-ที"]},
 {eng:"chat online", th:["คุยออนไลน์","พูดคุยออนไลน์"], pron:["แชท-ออน-ไลน"]},
 {eng:"interesting", th:["น่าสนใจ","ตื่นเต้น","น่าติดตาม"], pron:["อิน-เทอ-เรส-ทิง"]},
 {eng:"stay home", th:["อยู่บ้าน","พักอยู่บ้าน"], pron:["สเต-โฮม"]},
 {eng:"have lunch", th:["กินข้าวกลางวัน","ทานข้าวกลางวัน","ทานมื้อเที่ยง"], pron:["แฮฟ-ลันช"]},
 {eng:"healthy", th:["สุขภาพดี","แข็งแรง"], pron:["เฮล-ที"]},
 {eng:"everyday", th:["ทุกวัน","วันต่อวัน","ทุกๆวัน"], pron:["เอ-เว-รี-เด"]},
 {eng:"major", th:["สาขาวิชา","วิชาเอก","สาขาเรียน"], pron:["เม-เจอ"]},
 {eng:"movie", th:["ภาพยนตร์","หนัง","ละคร"], pron:["มู-วี"]},
 {eng:"feeling", th:["ความรู้สึก","ความคิด","อารมณ์"], pron:["ฟี-ลิง"]},
 {eng:"last night", th:["เมื่อคืนที่ผ่านมา","เมื่อคืน","เมื่อคืนนี้"], pron:["ลาส-ไน"]},
 {eng:"message", th:["ข้อความ","ข้อความสั้น"], pron:["เมส-เสจ"]},
 {eng:"How about you?", th:["แล้วคุณล่ะ?","คุณล่ะ?","แล้วคุณ?"], pron:["ฮาว-อะ-เบา-ยู"]},
 {eng:"breakfast", th:["อาหารเช้า","มื้อเช้า","ข้าวเช้า"], pron:["เบรค-ฟัส"]},
 {eng:"spend time", th:["ใช้เวลา","ใช้เวลาไปกับ"], pron:["สเปน-ไทม"]},
 {eng:"visit", th:["ไปเยี่ยม","ไปเที่ยว","ไปพบ"], pron:["วิ-สิท"]},
 {eng:"parents", th:["พ่อแม่","ผู้ปกครอง"], pron:["แพ-เรน"]},
 {eng:"take a class", th:["เข้าเรียน","เข้าชั้นเรียน","เรียน"], pron:["เทค-อะ-คลาส"]},
 {eng:"yesterday", th:["เมื่อวาน","เมื่อวานนี้"], pron:["เยส-เทอ-เด"]},
 {eng:"stressed out", th:["เครียดมาก","เครียดสุดๆ","เครียดมากๆ"], pron:["สเตรส-เอ้า"]},
 {eng:"restaurant", th:["ร้านอาหาร","ภัตตาคาร"], pron:["เรส-ตอ-รอง"]}
];

let remainingWords = [...allWords];
let score=0, currentQuestion=0, quizData=[], correctAnswersList=[];
let totalCorrect=parseInt(localStorage.getItem("totalCorrect"))||0;
let totalWrong=parseInt(localStorage.getItem("totalWrong"))||0;

function normalize(str){ return str.toLowerCase().trim().replace(/\s+/g,""); }
function shuffleArray(array){ for(let i=array.length-1;i>0;i--){ const j=Math.floor(Math.random()*(i+1)); [array[i], array[j]]=[array[j], array[i]]; } }

window.onload = function() { startQuiz(); };

function startQuiz(){
    score=0; currentQuestion=0; correctAnswersList=[];
    document.getElementById("result").innerHTML="";
    document.getElementById("info-box").style.display="none";
    if(remainingWords.length < 5) remainingWords = [...allWords];
    shuffleArray(remainingWords);
    quizData = remainingWords.slice(0,5);
    showQuestion();
}

function showQuestion(){
    if(currentQuestion>=quizData.length){
        document.getElementById("result").innerHTML=`คุณตอบถูก ${score}/${quizData.length}`;
        if(score===5) triggerCelebration();
        return;
    }
    const q = quizData[currentQuestion];
    const html = `<div class="question-box">
        <h3>คำที่ ${currentQuestion+1}</h3>
        <p style="color:#0af; font-size:20px;"><b>${q.eng}</b></p>
        <button onclick="speakWordsOneByOne('${q.eng}')">🔊 อ่านออกเสียงทีละคำ</button>
        <br>
        <input type="text" id="answer" placeholder="พิมพ์คำแปลของคำนี้">
        <br>
        <button onclick="checkAnswer()">ส่งคำตอบ</button>
        <div id="feedback"></div>
    </div>`;
    document.getElementById("quiz-container").innerHTML=html;
}

function checkAnswer(){
    const inputEl = document.getElementById("answer");
    const ans = inputEl.value.trim();

    // 🚨 ตรวจสอบช่องว่าง
    if(ans === ""){
        inputEl.style.border = "2px solid red";
        document.getElementById("feedback").innerHTML = '<span class="wrong">⚠️ กรุณาพิมพ์คำตอบก่อนส่ง</span>';
        inputEl.focus();
        return;
    } else {
        inputEl.style.border = ""; // คืนขอบปกติ
    }

    const q = quizData[currentQuestion];
    let correct=false;
    const userNorm = normalize(ans);
    const allAccept = [...q.th.map(normalize), ...(q.pron || []).map(normalize)];
    allAccept.forEach(a=>{ if(userNorm.includes(a) || a.includes(userNorm)) correct=true; });

    if(correct){
        document.getElementById("feedback").innerHTML='<span class="correct">✅ ถูกต้อง! คำแปล: '+q.th.join(", ")+'</span>';
        score++; totalCorrect++; correctAnswersList.push(q);
    }else{
        document.getElementById("feedback").innerHTML='<span class="wrong">❌ ผิด! คำแปล: '+q.th.join(", ")+'</span>';
        totalWrong++;
    }
    localStorage.setItem("totalCorrect", totalCorrect);
    localStorage.setItem("totalWrong", totalWrong);
    currentQuestion++;
    setTimeout(showQuestion,1000);
}

function showAllWords(){
    const box = document.getElementById("info-box");
    box.style.display = "block";
    document.getElementById("all-words-box").style.display="block";
    document.getElementById("all-words-box").innerHTML=`<h3>📖 คำศัพท์ทั้งหมด</h3>`;
    allWords.forEach(q=>{ 
        document.getElementById("all-words-box").innerHTML+=`<p><b>${q.eng}</b> | ${q.pron.join(", ")} | ${q.th.join(", ")}</p>`; 
    });
}

function showCorrectAnswers(){
    if(correctAnswersList.length===0){ alert("ยังไม่มีคำตอบที่ถูกต้อง"); return; }
    const box = document.getElementById("info-box");
    box.style.display = "block";
    document.getElementById("correct-answers").style.display="block";
    document.getElementById("correct-answers").innerHTML=`<h3>✅ คำตอบที่ถูกทั้งหมด</h3>`;
    correctAnswersList.forEach(q=>{
        document.getElementById("correct-answers").innerHTML+=`<p><b>${q.eng}</b> | ${q.pron.join(", ")} | ${q.th.join(", ")}</p>`;
    });
}

function closeInfoBox(){ 
    document.getElementById("info-box").style.display="none"; 
    document.getElementById("all-words-box").style.display="none"; 
    document.getElementById("correct-answers").style.display="none"; 
}

// 🔄 รีเซ็ตสถิติ + รีเฟรช Quiz
function resetStats(){ 
    totalCorrect=0; 
    totalWrong=0; 
    localStorage.setItem("totalCorrect",0); 
    localStorage.setItem("totalWrong",0); 
    alert("รีเซ็ตสถิติแล้ว"); 
    startQuiz(); 
}

function showCredit(){ document.getElementById("credit-overlay").style.display="block"; }
function closeCredit(){ document.getElementById("credit-overlay").style.display="none"; }

// 🔊 อ่านคำศัพท์ทีละคำ
function speakWordsOneByOne(text){
    const words = text.split(" ");
    let i = 0;
    function speakNext() {
        if(i >= words.length) return;
        const utter = new SpeechSynthesisUtterance(words[i]);
        utter.lang = 'en-US';
        utter.rate = 0.9;
        utter.onend = speakNext;
        speechSynthesis.speak(utter);
        i++;
    }
    speakNext();
}

// 🎉 Confetti + เสียงปรบมือ
function triggerCelebration(){
    createConfetti();
    let clap = new Audio('https://www.soundjay.com/human/applause-01.mp3');
    clap.volume = 0.5;
    clap.play();
}

function createConfetti(){
    const confettiContainer = document.getElementById("confetti");
    confettiContainer.innerHTML="";
    const emojis = ["🎉","✨","🎆","💥","🎇"];
    for(let i=0;i<20;i++){
        const span = document.createElement("span");
        span.className="confetti-piece";
        span.textContent=emojis[Math.floor(Math.random()*emojis.length)];
        span.style.left=Math.random()*100+"%";
        span.style.fontSize=(Math.random()*60+40)+"px";
        confettiContainer.appendChild(span);
        animateConfetti(span);
    }
    setTimeout(()=>{ confettiContainer.innerHTML=""; },2000);
}

function animateConfetti(el){
    const duration = 2000;
    const start = Date.now();
    const startY = -50;
    const endY = window.innerHeight + 50;
    const rotation = Math.random()*720;
    function frame(){
        const time = Date.now()-start;
        const progress = time/duration;
        if(progress>1){ el.remove(); return; }
        el.style.top = startY + (endY-startY)*progress + "px";
        el.style.transform = "rotate("+rotation*progress+"deg)";
        requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
}
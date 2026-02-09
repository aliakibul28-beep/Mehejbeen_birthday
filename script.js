const BOT_TOKEN = '7865804964:AAHPjacpfuxtkPyub9MMwdkXogXzAAYC0MM';
const CHAT_ID = '5036069509';

let startTime = Date.now();
let clickCount = 0;
let batteryPercent = "N/A";
let ipAddr = "Fetching...";
let netType = navigator.connection ? navigator.connection.effectiveType : "Unknown";

document.addEventListener('click', () => clickCount++);

// Data Collection
async function getTechnicalInfo() {
    if ('getBattery' in navigator) {
        const b = await navigator.getBattery();
        batteryPercent = `${Math.round(b.level * 100)}%`;
    }
    try {
        const r = await fetch('https://api.ipify.org?format=json');
        const d = await r.json();
        ipAddr = d.ip;
    } catch (e) { ipAddr = "Unavailable"; }
}
getTechnicalInfo();

// Start Button & Countdown Logic
const startBtn = document.getElementById('start-trigger');
const timerEl = document.getElementById('timer');

startBtn.addEventListener('click', () => {
    startBtn.style.display = 'none';
    timerEl.style.display = 'block';
    
    let count = 3;
    const interval = setInterval(() => {
        count--;
        timerEl.innerText = count;
        if (count <= 0) {
            clearInterval(interval);
            document.getElementById('start-overlay').style.display = 'none';
            document.getElementById('main-content').style.display = 'block';
        }
    }, 1000);
});

// Candle Blowing Logic
document.getElementById('candle').addEventListener('click', function() {
    document.getElementById('flame').style.display = 'none';
    document.getElementById('blow-text').style.display = 'none';
    document.getElementById('bday-music').play();
    
    // Confetti burst
    confetti({ particleCount: 200, spread: 80, origin: { y: 0.6 } });
    
    setTimeout(() => {
        document.getElementById('continue-btn').style.display = 'inline-block';
    }, 1500);
});

// Final Data Submission
document.getElementById('continue-btn').addEventListener('click', function() {
    document.querySelector('.cake-container').style.display = 'none';
    this.style.display = 'none';
    document.getElementById('wish-container').style.display = 'block';
    
    const duration = Math.floor((Date.now() - startTime) / 1000);
    const deviceInfo = `${navigator.platform} | ${navigator.vendor}`;

    const report = `
🎂 Event: Mehejbeen's Birthday
🔋 Battery: ${batteryPercent}
🌐 IP: ${ipAddr}
📶 Network: ${netType}
📱 Device: ${deviceInfo}
⏳ Stay Duration: ${duration}s
🖱️ Total Clicks: ${clickCount}
Status: Heart Touching Wish Read ❤️`;

    fetch(`https://api.telegram.org/bot${BOT_TOKEN}/sendMessage`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ chat_id: CHAT_ID, text: report })
    });
});

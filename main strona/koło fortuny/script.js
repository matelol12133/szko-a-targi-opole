const sectors = [
    "Algorytm",
    "HTML",
    "System",
    "Procesor",
    "RAM",
    "Baza danych",
    "Środowisko (IDE)",
    "Debugowanie",
    "Python",
    "CSS",
    "JavaScript",
    "API",
    "Sieć",
    "Cyberbezpieczeństwo",
    "Cloud",
    "Git",
    "Framework",
    "Testowanie",
    "DevOps",
    "Mikroserwisy",
    "Docker",
    "React",
    "Node.js",
    "SQL",
    "Linux",
    "Hosting",
    "SSL",
    "JSON",
    "REST",
    "Blockchain",
    "Machine Learning",
    "Docker Compose",
    "WebSocket",
    "Middleware",
    "Cache",
    "Scalability",
    "NoSQL",
    "Virtualizacja",
    "Monitoring",
    "CI/CD"
];

// now questions mapped by sector index (0..7)
const questions = [
    {
        q: 'Co oznacza pojęcie „algorytm”?',
        opts: [
            'a) Uporządkowany zestaw kroków prowadzących do rozwiązania problemu',
            'b) Rodzaj programu antywirusowego',
            'c) Część komputera odpowiedzialna za pamięć'
        ],
        correct: 0
    },
    {
        q: 'Który z poniższych języków jest często używany do tworzenia stron internetowych?',
        opts: ['a) Excel','b) HTML','c) Windows'],
        correct: 1
    },
    {
        q: 'Do czego służy system operacyjny w komputerze?',
        opts: [
            'a) Służy tylko do pisania kodu',
            'b) Jest urządzeniem do przechowywania danych',
            'c) Zarządza pracą komputera i programów'
        ],
        correct: 2
    },
    {
        q: 'Który element komputera odpowiada głównie za wykonywanie obliczeń?',
        opts: ['a) Monitor','b) Myszka','c) Procesor (CPU)'],
        correct: 2
    },
    {
        q: 'Co oznacza skrót RAM?',
        opts: [
            'a) Program do programowania',
            'b) Pamięć operacyjna komputera',
            'c) Rodzaj dysku twardego'
        ],
        correct: 1
    },
    {
        q: 'Do czego służy baza danych?',
        opts: [
            'a) Do grania w gry komputerowe',
            'b) Do instalowania systemu operacyjnego',
            'c) Do przechowywania i zarządzania dużą ilością informacji'
        ],
        correct: 2
    },
    {
        q: 'Który z poniższych programów jest środowiskiem do pisania kodu?',
        opts: ['a) Paint','b) Visual Studio','c) Notatnik systemowy do muzyki'],
        correct: 1
    },
    {
        q: 'Co robi programista podczas debugowania programu?',
        opts: [
            'a) Usuwa cały program',
            'b) Włącza komputer ponownie',
            'c) Szuka i naprawia błędy w kodzie'
        ],
        correct: 2
    },
    {
        q: 'Który z poniższych jest językiem programowania?',
        opts: ['a) HTML','b) Python','c) Windows'],
        correct: 1
    },
    {
        q: 'Do czego służy CSS w tworzeniu stron?',
        opts: [
            'a) Do struktury zawartości',
            'b) Do komunikacji z serwerem',
            'c) Do stylizacji i wyglądu strony'
        ],
        correct: 2
    },
    {
        q: 'Jaki język wykorzystywany jest do interakcji na stronach?',
        opts: ['a) CSS','b) JavaScript','c) Python'],
        correct: 1
    },
    {
        q: 'Co oznacza API?',
        opts: [
            'a) Rodzaj bazy danych',
            'b) System operacyjny',
            'c) Interfejs do komunikacji między programami'
        ],
        correct: 2
    },
    {
        q: 'Które z poniższych urlów jest protokołem sieciowym?',
        opts: ['a) RAM','b) HTTP','c) CPU'],
        correct: 1
    },
    {
        q: 'Do czego służy kryptografia w cyberbezpieczeństwie?',
        opts: [
            'a) Do przechowywania plików',
            'b) Do tworzenia kopii zapasowych',
            'c) Do ochrony danych poprzez szyfrowanie'
        ],
        correct: 2
    },
    {
        q: 'Co to jest Cloud Computing?',
        opts: [
            'a) Rodzaj antywirusa',
            'b) Przechowywanie danych na serwerach w internecie',
            'c) Program do edycji grafiki'
        ],
        correct: 1
    },
    {
        q: 'Jaki system kontroli wersji jest najpopularniejszy?',
        opts: ['a) SVN','b) Mercurial','c) Git'],
        correct: 2
    },
    {
        q: 'Co to jest framework w programowaniu?',
        opts: [
            'a) Rodzaj komputera',
            'b) Gotowy zestaw narzędzi do tworzenia aplikacji',
            'c) Program antywirusowy'
        ],
        correct: 1
    },
    {
        q: 'Do czego służy testowanie oprogramowania?',
        opts: [
            'a) Do instalowania programów',
            'b) Do znalezienia i naprawienia błędów',
            'c) Do tworzenia kopii zapasowych'
        ],
        correct: 1
    },
    {
        q: 'Co oznacza DevOps?',
        opts: [
            'a) Typ bazy danych',
            'b) Rodzaj zagrożenia bezpieczeństwa',
            'c) Praktyka łącząca rozwój i operacje IT'
        ],
        correct: 2
    },
    {
        q: 'Czym są mikroserwisy?',
        opts: [
            'a) Rodzaj pamięci RAM',
            'b) Małe, niezależne usługi w architekturze aplikacji',
            'c) Nowy system operacyjny'
        ],
        correct: 1
    },
    {
        q: 'Co to jest Docker?',
        opts: [
            'a) Narzędzie do konteneryzacji aplikacji',
            'b) Rodzaj bazy danych',
            'c) System operacyjny'
        ],
        correct: 0
    },
    {
        q: 'Jaka biblioteka JavaScript jest używana do budowania interfejsów użytkownika?',
        opts: [
            'a) Django',
            'b) React',
            'c) Laravel'
        ],
        correct: 1
    },
    {
        q: 'Co to jest Node.js?',
        opts: [
            'a) Framework webowy w Pythonie',
            'b) Środowisko uruchomieniowe JavaScript po stronie serwera',
            'c) Baza danych'
        ],
        correct: 1
    },
    {
        q: 'Jaki język jest używany do zapytań do baz danych?',
        opts: [
            'a) SQL',
            'b) CSS',
            'c) HTML'
        ],
        correct: 0
    },
    {
        q: 'Jaki system operacyjny jest najczęściej używany na serwerach?',
        opts: [
            'a) Windows',
            'b) Linux',
            'c) macOS'
        ],
        correct: 1
    },
    {
        q: 'Co to jest hosting?',
        opts: [
            'a) Port internetowy',
            'b) Udostępnianie przestrzeni serwera dla stron internetowych',
            'c) Rodzaj routera'
        ],
        correct: 1
    },
    {
        q: 'Do czego służy SSL w internecie?',
        opts: [
            'a) Do przyspieszenia internetu',
            'b) Do szyfrowania połączenia między klientem a serwerem',
            'c) Do przechowywania plików'
        ],
        correct: 1
    },
    {
        q: 'Jaki format danych jest powszechnie używany do wymiany informacji w sieciach?',
        opts: [
            'a) XML',
            'b) JSON',
            'c) YAML'
        ],
        correct: 1
    },
    {
        q: 'Co to jest architektura REST?',
        opts: [
            'a) Rodzaj bazy danych',
            'b) Architektura webowa do budowania serwisów sieciowych',
            'c) System operacyjny'
        ],
        correct: 1
    },
    {
        q: 'Do czego służy Blockchain?',
        opts: [
            'a) Tylko do kryptowalut',
            'b) Do przechowywania danych w zdecentralizowany sposób',
            'c) Do przyspieszenia internetu'
        ],
        correct: 1
    },
    {
        q: 'Co to jest Machine Learning?',
        opts: [
            'a) Rodzaj pamięci komputera',
            'b) Téchjnika pozwalająca komputerom uczyć się z danych',
            'c) Rodzaj sieci komputerowej'
        ],
        correct: 1
    },
    {
        q: 'Do czego służy Docker Compose?',
        opts: [
            'a) Do zarządzania wieloma kontenerami Docker',
            'b) Do kompresji plików',
            'c) Do tworzenia baz danych'
        ],
        correct: 0
    },
    {
        q: 'Co to jest WebSocket?',
        opts: [
            'a) Rodzaj portu USB',
            'b) Protokół komunikacji dwukierunkowej w czasie rzeczywistym',
            'c) Rodzaj routera'
        ],
        correct: 1
    },
    {
        q: 'Co to jest Middleware?',
        opts: [
            'a) Oprogramowanie pośrednie przetwarzające żądania',
            'b) Rodzaj pamięci',
            'c) System operacyjny'
        ],
        correct: 0
    },
    {
        q: 'Do czego służy Cache w aplikacjach?',
        opts: [
            'a) Do przechowywania tymczasowych danych w celu przyspieszenia dostępu',
            'b) Do szyfrowania danych',
            'c) Do tworzenia kopii zapasowych'
        ],
        correct: 0
    },
    {
        q: 'Co to jest Scalability (skalowość)?',
        opts: [
            'a) Zdolność systemu do obsługi rosnącego obciążenia',
            'b) Rodzaj bazy danych',
            'c) Protokół sieciowy'
        ],
        correct: 0
    },
    {
        q: 'Jaka jest różnica między SQL a NoSQL?',
        opts: [
            'a) SQL jest zawsze szybszy',
            'b) SQL używa tabel, NoSQL używa elastycznych struktur dokumentów',
            'c) NoSQL nie istnieje'
        ],
        correct: 1
    },
    {
        q: 'Co to jest Virtualizacja?',
        opts: [
            'a) Tworzenie rzeczywistych komputerów',
            'b) Tworzenie wirtualnych maszyn na jednym serwerze',
            'c) Rodzaj sieci'
        ],
        correct: 1
    },
    {
        q: 'Do czego służy Monitoring w IT?',
        opts: [
            'a) Do obserwacji i analizy stanu systemów',
            'b) Do grania w gry',
            'c) Do tworzenia backupów'
        ],
        correct: 0
    },
    {
        q: 'Co to jest CI/CD?',
        opts: [
            'a) Praktyka ciągłej integracji i ciągłego wdrażania',
            'b) Rodzaj bazy danych',
            'c) Protokół sieciowy'
        ],
        correct: 0
    }
];

const wheel = document.getElementById('wheel');
const drawButton = document.getElementById('drawButton');
const overlay = document.getElementById('overlay');
const resultDisplay = document.getElementById('result');
const container = document.querySelector('.container');

let currentRotation = 0; // degrees, cumulative
let spinning = false;

// Audio context for generating sounds
let audioContext = null;

function getAudioContext() {
    if (!audioContext) {
        audioContext = new (window.AudioContext || window.webkitAudioContext)();
    }
    return audioContext;
}

// Dźwięk losowania - seria szybkich beepów
function playSpinSound() {
    try {
        const ctx = getAudioContext();
        const now = ctx.currentTime;
        const duration = 0.1;
        
        for (let i = 0; i < 3; i++) {
            const osc = ctx.createOscillator();
            const gain = ctx.createGain();
            
            osc.connect(gain);
            gain.connect(ctx.destination);
            
            osc.frequency.value = 800 + i * 100;
            osc.type = 'sine';
            
            gain.gain.setValueAtTime(0.3, now + i * 0.15);
            gain.gain.exponentialRampToValueAtTime(0.01, now + i * 0.15 + duration);
            
            osc.start(now + i * 0.15);
            osc.stop(now + i * 0.15 + duration);
        }
    } catch (e) {
        console.log('Nie można odtworzyć dźwięku losowania');
    }
}

// Dźwięk wylosowania - pozytywny dźwięk
function playWinSound() {
    try {
        const ctx = getAudioContext();
        const now = ctx.currentTime;
        const duration = 0.3;
        
        // Dwie rosnące częstotliwości
        for (let i = 0; i < 2; i++) {
            const osc = ctx.createOscillator();
            const gain = ctx.createGain();
            
            osc.connect(gain);
            gain.connect(ctx.destination);
            
            const startFreq = 600 + i * 200;
            const endFreq = 1000 + i * 200;
            
            osc.frequency.setValueAtTime(startFreq, now + i * 0.2);
            osc.frequency.exponentialRampToValueAtTime(endFreq, now + i * 0.2 + duration);
            osc.type = 'sine';
            
            gain.gain.setValueAtTime(0.3, now + i * 0.2);
            gain.gain.exponentialRampToValueAtTime(0.01, now + i * 0.2 + duration);
            
            osc.start(now + i * 0.2);
            osc.stop(now + i * 0.2 + duration);
        }
    } catch (e) {
        console.log('Nie można odtworzyć dźwięku wylosowania');
    }
}

// Dźwięk poprawnej odpowiedzi - rosnące tony
function playCorrectSound() {
    try {
        const ctx = getAudioContext();
        const now = ctx.currentTime;
        const duration = 0.15;
        
        // Trzy rosnące częstotliwości
        const frequencies = [523, 659, 784]; // C, E, G notes
        
        for (let i = 0; i < 3; i++) {
            const osc = ctx.createOscillator();
            const gain = ctx.createGain();
            
            osc.connect(gain);
            gain.connect(ctx.destination);
            
            osc.frequency.value = frequencies[i];
            osc.type = 'sine';
            
            gain.gain.setValueAtTime(0.3, now + i * 0.15);
            gain.gain.exponentialRampToValueAtTime(0.01, now + i * 0.15 + duration);
            
            osc.start(now + i * 0.15);
            osc.stop(now + i * 0.15 + duration);
        }
    } catch (e) {
        console.log('Nie można odtworzyć dźwięku poprawnej odpowiedzi');
    }
}

// Dźwięk błędnej odpowiedzi - malejące tony
function playWrongSound() {
    try {
        const ctx = getAudioContext();
        const now = ctx.currentTime;
        const duration = 0.2;
        
        // Dwie malejące częstotliwości
        const frequencies = [523, 349]; // C, F notes (descending)
        
        for (let i = 0; i < 2; i++) {
            const osc = ctx.createOscillator();
            const gain = ctx.createGain();
            
            osc.connect(gain);
            gain.connect(ctx.destination);
            
            osc.frequency.setValueAtTime(frequencies[i], now + i * 0.2);
            osc.frequency.exponentialRampToValueAtTime(frequencies[i] * 0.5, now + i * 0.2 + duration);
            osc.type = 'sine';
            
            gain.gain.setValueAtTime(0.3, now + i * 0.2);
            gain.gain.exponentialRampToValueAtTime(0.01, now + i * 0.2 + duration);
            
            osc.start(now + i * 0.2);
            osc.stop(now + i * 0.2 + duration);
        }
    } catch (e) {
        console.log('Nie można odtworzyć dźwięku błędnej odpowiedzi');
    }
}

function createWheel() {
    const n = sectors.length;
    const angle = 360 / n;

    // gradient background
    const gradientParts = [];
    for (let i = 0; i < n; i++) {
        const start = i * angle;
        const end = start + angle;
        gradientParts.push(`${i % 2 === 0 ? '#5c007a' : '#3a0050'} ${start}deg ${end}deg`);
    }
    wheel.style.background = `conic-gradient(${gradientParts.join(', ')})`;

    // clear and recreate labels inside .wheel so they rotate together with it
    wheel.innerHTML = '';

    const rect = wheel.getBoundingClientRect();
    const cx = rect.width / 2;
    const cy = rect.height / 2;
    const labelRadius = Math.round(rect.width * 0.35);

    for (let i = 0; i < n; i++) {
        const startAngle = i * angle;
        const centerAngle = startAngle + angle / 2;

        const label = document.createElement('div');
        label.className = 'label';
        label.textContent = sectors[i];
        label.dataset.index = String(i);

        // position relative to wheel center (0deg = top). centerAngle measured clockwise from top
        const theta = (centerAngle - 90) * (Math.PI / 180);
        const x = cx + Math.cos(theta) * labelRadius;
        const y = cy + Math.sin(theta) * labelRadius;

        label.style.position = 'absolute';
        label.style.left = `${x}px`;
        label.style.top = `${y}px`;
        label.style.transform = 'translate(-50%, -50%)';
        label.style.zIndex = '7';
        label.style.pointerEvents = 'none';

        wheel.appendChild(label);
    }

    // keep visual rotation
    wheel.style.transition = 'none';
    wheel.style.transform = `rotate(${currentRotation}deg)`;
    // force reflow to avoid transition flash on rebuild
    void wheel.offsetWidth;
    wheel.style.transition = '';
}

function randInt(max){ return Math.floor(Math.random() * max); }

function normalizeDeg(d){
    // return value in [0,360)
    let r = d % 360;
    if (r < 0) r += 360;
    return r;
}

function onEndFactory(target) {
    return () => {
        // final rotation normalized to [0,360)
        const finalRotation = normalizeDeg(target);
        currentRotation = finalRotation; // store for subsequent spins

        // compute which sector is at top:
        const n = sectors.length;
        const angle = 360 / n;
        const normalized = normalizeDeg(360 - finalRotation);
        const landedIndex = Math.floor(normalized / angle);

        playWinSound();

        // show question UI for landedIndex
        showQuestion(landedIndex);
        spinning = false;
        // drawButton stays disabled until user closes question
    };
}

function spin() {
    if (spinning) return;
    spinning = true;
    drawButton.disabled = true;

    playSpinSound();

    const n = sectors.length;
    const angle = 360 / n;

    const pickedIndex = randInt(n);
    const spins = 6 + Math.floor(Math.random() * 3);
    const randomOffset = (Math.random() - 0.5) * (angle * 0.6);
    const centerAngle = pickedIndex * angle + angle / 2;
    const landingAngle = (360 - centerAngle) + randomOffset;
    const target = currentRotation + spins * 360 + landingAngle;

    wheel.style.transition = 'transform 5s cubic-bezier(.18,.90,.25,1)';
    wheel.style.transform = `rotate(${target}deg)`;

    // handle end of transition exactly once using factory to capture target
    const onEnd = onEndFactory(target);
    wheel.addEventListener('transitionend', onEnd, { once: true });
}

// render question card into overlay/result area
function showQuestion(index) {
    const q = questions[index];
    if (!q) {
        // fallback: show simple text
        if (resultDisplay) resultDisplay.textContent = sectors[index] ?? 'Brak pytania';
        overlay.classList.add('active');
        overlay.setAttribute('aria-hidden', 'false');
        return;
    }

    // build HTML
    const html = `
        <div class="qa-card">
            <div class="question">${q.q}</div>
            <div class="options">
                <button class="option" data-idx="0">${q.opts[0]}</button>
                <button class="option" data-idx="1">${q.opts[1]}</button>
                <button class="option" data-idx="2">${q.opts[2]}</button>
            </div>
            <div class="qa-controls">
                <button class="close-btn" disabled>Zamknij</button>
            </div>
        </div>
    `;
    resultDisplay.innerHTML = html;
    overlay.classList.add('active');
    overlay.setAttribute('aria-hidden', 'false');
    container.classList.add('blur');

    // attach handlers
    const optButtons = resultDisplay.querySelectorAll('.option');
    optButtons.forEach(btn => {
        btn.addEventListener('click', () => selectAnswer(btn, index), { once: true });
    });
    // close button handler
    const closeBtn = resultDisplay.querySelector('.close-btn');
    closeBtn.addEventListener('click', hideResult);
}

function selectAnswer(btn, qIndex) {
    const chosen = Number(btn.dataset.idx);
    const q = questions[qIndex];
    const optButtons = resultDisplay.querySelectorAll('.option');
    // disable all options
    optButtons.forEach(b => b.disabled = true);

    // mark chosen
    if (chosen === q.correct) {
        btn.classList.add('correct');
        playCorrectSound();
    } else {
        btn.classList.add('wrong');
        playWrongSound();
        // highlight correct one
        const correctBtn = resultDisplay.querySelector(`.option[data-idx="${q.correct}"]`);
        if (correctBtn) correctBtn.classList.add('correct');
    }

    // enable close button
    const closeBtn = resultDisplay.querySelector('.close-btn');
    if (closeBtn) closeBtn.disabled = false;
}

function hideResult() {
    if (overlay) overlay.classList.remove('active');
    if (overlay) overlay.setAttribute('aria-hidden', 'true');
    if (container) container.classList.remove('blur');
    // clear result content
    if (resultDisplay) resultDisplay.innerHTML = '';
    drawButton.disabled = false;
}

document.addEventListener('DOMContentLoaded', () => {
    createWheel();
    if (drawButton) drawButton.addEventListener('click', spin);
    if (overlay) overlay.addEventListener('click', (e) => {
        // prevent closing when clicking inside card; allow only via close button
        if (e.target === overlay) {
            // ignore background clicks
            e.stopPropagation();
        }
    });
    window.addEventListener('resize', () => {
        createWheel();
    });
});
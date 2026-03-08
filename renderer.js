// Wait for DOM to be fully loaded
document.addEventListener("DOMContentLoaded", () => {
   
    
    // Function to safely add event listeners
    function addClickListener(elementId, callback, description) {
        const element = document.getElementById(elementId);
        console.log(`Looking for ${description} with ID '${elementId}':`, element);
        
        if (element) {
            element.addEventListener('click', (e) => {
                console.log(`${description} clicked!`);
                e.preventDefault();
                e.stopPropagation();
                callback();
            });
            console.log(`✅ Event listener added to ${description}`);
        } else {
            console.log(`❌ Element '${elementId}' not found for ${description}`);
        }
        return element;
    }

    // Check if electronAPI is available
    if (!window.electronAPI) {
        console.error("electronAPI is not available!");
        return;
    }

    console.log("Available electronAPI methods:", Object.keys(window.electronAPI));

    // Add event listeners using the safe function
    addClickListener("closeIconid", () => window.electronAPI.closeApp(), "Close button");
    addClickListener("shrinkIconid", () => window.electronAPI.minimizeApp(), "Minimize button");
    addClickListener("start-btn", () => window.electronAPI.goToSecond(), "Start button");
    addClickListener("backIconid", () => window.electronAPI.goBack(), "Back button 1");
    addClickListener("backIconid2", () => window.electronAPI.goBackToSecond(), "Back button 2");
    
    // Character buttons
    addClickListener("Aaronid", () => {
        console.log("Aaron clicked");
        window.electronAPI.openPage('timer.html');
    }, "Aaron button");
    
    addClickListener("julietteid", () => window.electronAPI.openPage('timer.html'), "Juliette button");
    
    addClickListener("Kenjiid", () => {
        console.log("Kenji clicked");
        window.electronAPI.openPage('timerKandN.html');
    }, "Kenji button");
    
    addClickListener("Nazeeraid", () => {
        console.log("Nazeera clicked");
        window.electronAPI.openPage('timerKandN.html');
    }, "Nazeera button");

    // Timer buttons
    addClickListener("start-timer-btn", () => {
        console.log("Start timer clicked");
        window.electronAPI.startTimer();
    }, "Start timer button");
    
    addClickListener("stop-timer-btn", () => {
        console.log("Stop timer clicked");
        window.electronAPI.stopTimer();
        window.electronAPI.openPage('ending.html');
    }, "Stop timer button");

    // KN Timer buttons
    addClickListener("start-timerKN-btn", () => {
        console.log("Start timer KN clicked");
        window.electronAPI.startTimer();
    }, "Start timer KN button");
    
    addClickListener("stop-timerKN-btn", () => {
        console.log("Stop timer KN clicked");
        window.electronAPI.stopTimer();
        window.electronAPI.openPage('index.html');
    }, "Stop timer KN button");

    // Other buttons
    addClickListener("close-btn", () => window.electronAPI.goBack(), "Close timer button");
    addClickListener("again-btn", () => window.electronAPI.openPage('timer.html'), "Again button");

    // Music button - temporarily simplified
    addClickListener("musicIconid", () => {
        window.electronAPI.showSongMenu();
    }, "Music button");

    // Timer display logic
    const minutesEl = document.getElementById('minutes');
    const secondsEl = document.getElementById('seconds');
    
    if (minutesEl && secondsEl) {
        console.log("✅ Timer elements found");
        minutesEl.innerText = "30";
        secondsEl.innerText = "00";
        
        window.electronAPI.onTimerUpdate(({minutes, seconds}) => {
            minutesEl.innerText = minutes.toString().padStart(2, "0");
            secondsEl.innerText = seconds.toString().padStart(2, "0");
        });
        
        window.electronAPI.onTimerDone(() => {
            minutesEl.innerText = "00";
            secondsEl.innerText = "00";
            window.electronAPI.openPage('ending.html');
        });
    }

    // Image update logic
    const timerImageEl = document.getElementById("waitingAaronId");
    if (timerImageEl) {
        console.log("✅ Timer image element found");
        window.electronAPI.onImageUpdate((imagePath) => {
            console.log("Updating image to:", imagePath);
            timerImageEl.src = imagePath;
        });
    }

    // Ending animations
    const EndingAaronimg = document.getElementById('Aaronid');
    if (EndingAaronimg) {
        window.electronAPI.onAaronImageUpdate((imagePath) => {
            EndingAaronimg.src = imagePath;
        });
    }

    const Endingjulietteimg = document.getElementById('julietteid');
    if (Endingjulietteimg) {
        window.electronAPI.onJulietteImageUpdate((imagePath) => {
            Endingjulietteimg.src = imagePath;
        });
    }

    const Endingkinjiimg = document.getElementById('kinjiid');
    if (Endingkinjiimg) {
        window.electronAPI.onKinjiImageUpdate((imagePath) => {
            Endingkinjiimg.src = imagePath;
        });
    }
    
    const Endingnaziraimg = document.getElementById('naziraid');
    if (Endingnaziraimg) {
        window.electronAPI.onNazeeraImageUpdate((imagePath) => {
            Endingnaziraimg.src = imagePath;
        });
    }

    // Music player setup (when elements exist)
    const musicaudio = document.getElementById('musicPlayer');
    if (musicaudio) {
        window.electronAPI.playGlobalSong((songPath) => {
            console.log("Playing song:", songPath);
            musicaudio.src = songPath;
            musicaudio.loop = true;
            musicaudio.play().catch(err => {
                console.error("Error playing audio:", err);
            });
        });
    }

});


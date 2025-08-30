let recognition;

const apiKey = "9erdHmqchHQcRL5EGn8YFcjTlVHlPMIm";  // Replace with your actual Giphy API key

// Splash screen logic
window.onload = function () {
    setTimeout(() => {
        document.getElementById('splashScreen').style.opacity = 0;
        setTimeout(() => {
            document.getElementById('splashScreen').style.display = 'none';
            document.getElementById('mainContent').style.display = 'block';
        }, 2000);
    }, 1500);
};

// Initialize Speech Recognition (Web Speech API)
if ('webkitSpeechRecognition' in window) {
    recognition = new webkitSpeechRecognition();
    recognition.continuous = false;
    recognition.interimResults = true;
    recognition.lang = 'en-US';
}

// Start Voice Recognition
function startVoiceRecognition() {
    if (!recognition) {
        alert("Speech recognition is not supported in this browser.");
        return;
    }
    recognition.start();
    document.getElementById('transcript').innerText = "Listening...";
    document.getElementById('startVoiceBtn').disabled = true;
}

// Handle speech recognition result
if (recognition) {
    recognition.onresult = function(event) {
        const transcript = event.results[0][0].transcript;
        document.getElementById('transcript').innerText = `You said: ${transcript}`;
        fetchSignLanguageGIF(transcript);
    };
    recognition.onend = function() {
        document.getElementById('startVoiceBtn').disabled = false;
    };
    recognition.onerror = function() {
        document.getElementById('startVoiceBtn').disabled = false;
    };
}

// Fetch Sign Language GIF based on the recognized text
function fetchSignLanguageGIF(query) {
    fetch(`https://api.giphy.com/v1/gifs/search?q=sign+language+${encodeURIComponent(query)}&api_key=${apiKey}&limit=1`)
        .then(response => response.json())
        .then(data => {
            if (data.data.length > 0) {
                const gifUrl = data.data[0].images.original.url;
                document.getElementById('avatar').src = gifUrl;
            } else {
                document.getElementById('avatar').src = "";
                alert("No sign language gesture found for this word.");
            }
        })
        .catch(error => {
            console.error("Error fetching GIF:", error);
            alert("Failed to fetch the GIF.");
        });
}

// Convert typed text to sign language gesture
function convertTextToSignLanguage() {
    const textInput = document.getElementById('textInput').value;
    if (textInput.trim() === "") {
        alert("Please type a word!");
        return;
    }
    fetchSignLanguageGIF(textInput);
}

// Update transcript while typing
function updateTextInput() {
    const textInput = document.getElementById('textInput').value;
    if (textInput.length > 0) {
        document.getElementById('transcript').innerText = `You typed: ${textInput}`;
    }
}

// Toggle dark mode
function toggleDarkMode() {
    document.body.classList.toggle('dark-mode');
}

// Home button logic (optional: reloads the page)
function goHome() {
    window.location.reload();
}
// Translations dictionary
const translations = {
    en: {
        greeting: "Hello! I am MUVMOZHI, your AI Scheme Assistant.",
        subgreeting: "Tell me a little about yourself, and I'll find the best government schemes for you.",
        formTitle: "Your Profile",
        name: "Full Name",
        age: "Age",
        gender: "Gender",
        genMale: "Male",
        genFemale: "Female",
        genOther: "Other",
        state: "State",
        occupation: "Occupation",
        occStudent: "Student",
        occFarmer: "Farmer",
        occBusiness: "Business/Entrepreneur",
        occLabor: "Laborer/Unorganised",
        occUnemployed: "Unemployed",
        income: "Annual Income (₹)",
        education: "Education Level",
        caste: "Category (Caste)",
        voice: "Voice Input",
        find: "Find Schemes",
        analyzing: "AI is analyzing your profile...",
        resultsTitle: "Recommended Schemes",
        tabEligible: "Eligible ✅",
        tabPossibly: "Possibly Eligible ⚠️",
        tabIneligible: "Not Eligible ❌",
        benefitsLabel: "Benefits",
        docsLabel: "Required Documents",
        stepsLabel: "Application Steps",
        step1: "Step 1 → Register online",
        step2: "Step 2 → Upload documents",
        step3: "Step 3 → Submit application"
    },
    ta: {
        greeting: "வணக்கம்! நான் முவ்மொழி, உங்கள் செயற்கை நுண்ணறிவு திட்ட உதவியாளர்.",
        subgreeting: "உங்களைப் பற்றி கூறுங்கள், உங்களுக்கான சிறந்த அரசு திட்டங்களை நான் கண்டறிகிறேன்.",
        formTitle: "உங்கள் சுயவிவரம்",
        name: "முழு பெயர்",
        age: "வயது",
        gender: "பாலினம்",
        genMale: "ஆண்",
        genFemale: "பெண்",
        genOther: "மற்றவை",
        state: "மாநிலம்",
        occupation: "தொழில்",
        occStudent: "மாணவர்",
        occFarmer: "விவசாயி",
        occBusiness: "தொழிலதிபர்",
        occLabor: "தொழிலாளி",
        occUnemployed: "வேலையற்றவர்",
        income: "ஆண்டு வருமானம் (₹)",
        education: "கல்வித் தகுதி",
        caste: "பிரிவு (சாதி)",
        voice: "குரல் உள்ளீடு",
        find: "திட்டங்களை தேடு",
        analyzing: "செயற்கை நுண்ணறிவு பகுப்பாய்வு செய்கிறது...",
        resultsTitle: "பரிந்துரைக்கப்பட்ட திட்டங்கள்",
        tabEligible: "தகுதியானவை ✅",
        tabPossibly: "தகுதியிருக்கலாம் ⚠️",
        tabIneligible: "தகுதியில்லை ❌",
        benefitsLabel: "நன்மைகள்",
        docsLabel: "தேவையான ஆவணங்கள்",
        stepsLabel: "விண்ணப்பிக்கும் முறை",
        step1: "படி 1 → ஆன்லைனில் பதிவு செய்",
        step2: "படி 2 → ஆவணங்களை பதிவேற்று",
        step3: "படி 3 → விண்ணப்பத்தை சமர்ப்பி"
    },
    hi: {
        greeting: "नमस्ते! मैं मुवमोझी हूँ, आपका AI योजना सहायक।",
        subgreeting: "मुझे अपने बारे में बताएं, और मैं आपके लिए सर्वश्रेष्ठ सरकारी योजनाएं खोजूंगा।",
        formTitle: "आपकी प्रोफ़ाइल",
        name: "पूरा नाम",
        age: "आयु",
        gender: "लिंग",
        genMale: "पुरुष",
        genFemale: "महिला",
        genOther: "अन्य",
        state: "राज्य",
        occupation: "व्यवसाय",
        occStudent: "छात्र",
        occFarmer: "किसान",
        occBusiness: "व्यापारी",
        occLabor: "मज़दूर",
        occUnemployed: "बेरोज़गार",
        income: "वार्षिक आय (₹)",
        education: "शिक्षा स्तर",
        caste: "श्रेणी (जाति)",
        voice: "वॉयस इनपुट",
        find: "योजनाएं खोजें",
        analyzing: "AI आपकी प्रोफ़ाइल का विश्लेषण कर रहा है...",
        resultsTitle: "अनुशंसित योजनाएं",
        tabEligible: "योग्य ✅",
        tabPossibly: "संभवतः योग्य ⚠️",
        tabIneligible: "योग्य नहीं ❌",
        benefitsLabel: "लाभ",
        docsLabel: "आवश्यक दस्तावेज़",
        stepsLabel: "आवेदन के चरण",
        step1: "चरण 1 → ऑनलाइन पंजीकरण करें",
        step2: "चरण 2 → दस्तावेज़ अपलोड करें",
        step3: "चरण 3 → आवेदन जमा करें"
    }
};

let currentLang = 'en';

function changeLanguage() {
    currentLang = document.getElementById('language-selector').value;
    const t = translations[currentLang];

    // Update texts
    document.getElementById('t-greeting').innerText = t.greeting;
    document.getElementById('t-subgreeting').innerText = t.subgreeting;
    document.getElementById('t-form-title').innerHTML = `<i class="fa-solid fa-user-pen"></i> ${t.formTitle}`;
    
    document.getElementById('t-name').innerText = t.name;
    document.getElementById('t-age').innerText = t.age;
    document.getElementById('t-gender').innerText = t.gender;
    document.getElementById('t-gen-male').innerText = t.genMale;
    document.getElementById('t-gen-female').innerText = t.genFemale;
    document.getElementById('t-gen-other').innerText = t.genOther;
    
    document.getElementById('t-state').innerText = t.state;
    document.getElementById('t-occupation').innerText = t.occupation;
    document.getElementById('t-occ-student').innerText = t.occStudent;
    document.getElementById('t-occ-farmer').innerText = t.occFarmer;
    document.getElementById('t-occ-business').innerText = t.occBusiness;
    document.getElementById('t-occ-labor').innerText = t.occLabor;
    document.getElementById('t-occ-unemployed').innerText = t.occUnemployed;
    
    document.getElementById('t-income').innerText = t.income;
    document.getElementById('t-education').innerText = t.education;
    document.getElementById('t-caste').innerText = t.caste;
    
    document.getElementById('t-voice').innerText = t.voice;
    document.getElementById('t-find').innerText = t.find;
    document.getElementById('t-analyzing').innerText = t.analyzing;
    document.getElementById('t-results-title').innerText = t.resultsTitle;
    
    document.getElementById('t-tab-eligible').innerText = t.tabEligible;
    document.getElementById('t-tab-possibly').innerText = t.tabPossibly;
    document.getElementById('t-tab-ineligible').innerText = t.tabIneligible;
}

// Voice Input functionality
function startVoiceInput() {
    const btn = document.getElementById('voice-btn');
    if (!('webkitSpeechRecognition' in window)) {
        alert("Your browser does not support Voice Input. Please use Google Chrome.");
        return;
    }

    const recognition = new webkitSpeechRecognition();
    
    // Set language based on current selector
    if (currentLang === 'ta') recognition.lang = 'ta-IN';
    else if (currentLang === 'hi') recognition.lang = 'hi-IN';
    else recognition.lang = 'en-US';

    recognition.onstart = function() {
        btn.classList.add('recording');
        document.getElementById('t-voice').innerText = "Listening...";
    };

    recognition.onresult = function(event) {
        const transcript = event.results[0][0].transcript;
        // In a real app, we would use NLP to extract fields.
        // Here we just put the raw text in the name field to demonstrate it works.
        document.getElementById('name').value = transcript;
    };

    recognition.onerror = function(event) {
        console.error("Speech recognition error", event.error);
    };

    recognition.onend = function() {
        btn.classList.remove('recording');
        document.getElementById('t-voice').innerText = translations[currentLang].voice;
    };

    recognition.start();
}

// Tab switching
function switchTab(tabName) {
    // Remove active class from all tabs and containers
    document.querySelectorAll('.tab-btn').forEach(btn => btn.classList.remove('active'));
    document.querySelectorAll('.scheme-container').forEach(cont => cont.classList.remove('active-tab'));

    // Add active class to clicked tab and corresponding container
    if (tabName === 'eligible') {
        document.getElementById('t-tab-eligible').classList.add('active');
        document.getElementById('eligible-container').classList.add('active-tab');
    } else if (tabName === 'possibly') {
        document.getElementById('t-tab-possibly').classList.add('active');
        document.getElementById('possibly-container').classList.add('active-tab');
    } else {
        document.getElementById('t-tab-ineligible').classList.add('active');
        document.getElementById('ineligible-container').classList.add('active-tab');
    }
}

// Render Schemes
function renderSchemes(containerId, schemes, type) {
    const container = document.getElementById(containerId);
    container.innerHTML = '';
    
    const t = translations[currentLang];

    if (schemes.length === 0) {
        container.innerHTML = `<p style="color: var(--text-muted);">No schemes found in this category.</p>`;
        return;
    }

    schemes.forEach(scheme => {
        let badgeClass = '';
        let badgeText = '';
        
        if (type === 'eligible') { badgeClass = 'eligible'; badgeText = t.tabEligible; }
        else if (type === 'possibly_eligible') { badgeClass = 'possibly_eligible'; badgeText = t.tabPossibly; }
        else { badgeClass = 'not_eligible'; badgeText = t.tabIneligible; }

        const docsHtml = scheme.documents.map(doc => `<li>${doc}</li>`).join('');

        const card = document.createElement('div');
        card.className = `scheme-card ${badgeClass}`;
        card.innerHTML = `
            <div class="scheme-header">
                <div class="scheme-title">${scheme.name}</div>
                <div class="badge ${badgeClass}">${badgeText}</div>
            </div>
            <p>${scheme.description}</p>
            
            <div class="ai-explanation">
                <i class="fa-solid fa-sparkles"></i>
                <p><strong>AI Note:</strong> ${scheme.explanation}</p>
            </div>
            
            <div class="details">
                <h4><i class="fa-solid fa-gift"></i> ${t.benefitsLabel}:</h4>
                <p class="benefits">${scheme.benefits}</p>
                
                <h4><i class="fa-solid fa-file-lines"></i> ${t.docsLabel}:</h4>
                <ul class="docs-list">
                    ${docsHtml}
                </ul>
                
                ${type !== 'not_eligible' ? `
                <h4><i class="fa-solid fa-shoe-prints"></i> ${t.stepsLabel}:</h4>
                <div class="apply-steps">
                    <span class="step">${t.step1}</span>
                    <span class="step">${t.step2}</span>
                    <span class="step">${t.step3}</span>
                </div>
                ` : ''}
            </div>
        `;
        container.appendChild(card);
    });
}

// Form Submission
document.getElementById('profile-form').addEventListener('submit', async (e) => {
    e.preventDefault();

    const userData = {
        name: document.getElementById('name').value,
        age: document.getElementById('age').value,
        gender: document.getElementById('gender').value,
        state: document.getElementById('state').value,
        occupation: document.getElementById('occupation').value,
        income: document.getElementById('income').value,
        education: document.getElementById('education').value,
        caste: document.getElementById('caste').value,
    };

    // Show loading
    document.getElementById('loading').classList.remove('hidden');
    document.getElementById('results-section').classList.add('hidden');
    
    // Scroll to loading
    document.getElementById('loading').scrollIntoView({ behavior: 'smooth' });

    try {
        const response = await fetch('/api/recommend', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(userData)
        });

        const result = await response.json();
        
        // Add artificial delay for "AI processing" effect
        setTimeout(() => {
            document.getElementById('loading').classList.add('hidden');
            document.getElementById('results-section').classList.remove('hidden');
            
            renderSchemes('eligible-container', result.eligible, 'eligible');
            renderSchemes('possibly-container', result.possibly_eligible, 'possibly_eligible');
            renderSchemes('ineligible-container', result.not_eligible, 'not_eligible');
            
            // Default to eligible tab
            switchTab('eligible');
            
            document.getElementById('results-section').scrollIntoView({ behavior: 'smooth' });
            
        }, 1500);

    } catch (error) {
        console.error('Error fetching schemes:', error);
        alert('There was an error connecting to the AI server. Please make sure the Flask backend is running.');
        document.getElementById('loading').classList.add('hidden');
    }
});

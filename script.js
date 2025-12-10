// script.js (Master Control File with Game View Logic - FIXES INCLUDED)

// Global variable to store the currently displayed ID for copying
let currentIDToCopy = '';

// ************************************************************
// 1. CLIENT DATA: Naye client ke liye sirf is hisse ko change karein
// ************************************************************

const clientData = {
    name: "Client Name",
    tagline: "All your digital and gaming links here.", 
    profilePic: "download.png",
    
    // 🚨 VCARD KE LIYE ZAROORI DATA (ADDED) 🚨
    organization: "SnapQR Service", 
    phone: "910000000000",       // vCard aur Call Now ke liye
    email: "Exmple@gmail.com",     // vCard aur Email ke liye
    
    // QR CODE PASSWORD
    qrPassword: "1234", 
    
    // 🎮 GAMING IDs 
    gameIDs: [
        { name: 'BGMI ID', id: '###########' },
        { name: '8 Ball Pool ID', id: '###########' },
    ],

    // Links ki list
    links: [
        // SOCIAL MEDIA
        // Note: URL ko clientData.phone/email se match karein ya yahan hardcode karein
        { icon: 'fab fa-instagram', name: 'Instagram', url: 'https://instagram.com/##########', isVcardTrigger: false, isQrTrigger: false, isGameViewTrigger: false, isMenuTrigger: false },
        { icon: 'fas fa-envelope', name: 'Email', url: 'mailto:Exmple@gmail.com', isVcardTrigger: false, isQrTrigger: false, isGameViewTrigger: false, isMenuTrigger: false },
        { icon: 'fas fa-phone', name: 'Call Now', url: 'tel:+910000000000', isVcardTrigger: false, isQrTrigger: false, isGameViewTrigger: false, isMenuTrigger: false },
        { icon: 'fab fa-whatsapp', name: 'WhatsApp', url: 'https://wa.me/910000000000', isVcardTrigger: false, isQrTrigger: false, isGameViewTrigger: false, isMenuTrigger: false },
        { icon: 'fab fa-telegram', name: 'Telegram', url: 'https://t.me/telegram@example', isVcardTrigger: false, isQrTrigger: false, isGameViewTrigger: false, isMenuTrigger: false },

        // 🚨 MENU TRIGGER (URL abhi bhi 'menu.html' hai)
        { icon: 'fas fa-utensils', name: 'View Menu', url: 'menu.html', isVcardTrigger: false, isQrTrigger: false, isGameViewTrigger: false, isMenuTrigger: true }, // isMenuTrigger set kiya

        // GAME SECTION
        { icon: 'fas fa-gamepad', name: 'Game IDs', url: '#', isVcardTrigger: false, isQrTrigger: false, isGameViewTrigger: true, isMenuTrigger: false },
        
        // CONTACT/QR TRIGGERS
        // { icon: 'fas fa-address-card', name: 'Save Contact', url: '#', isVcardTrigger: true, isQrTrigger: false, isGameViewTrigger: false, isMenuTrigger: false }, // VCard icon badla

        { icon: 'fas fa-qrcode', name: 'Info Card', url: 'password.html', isVcardTrigger: false, isQrTrigger: true, isGameViewTrigger: false, isMenuTrigger: false },
    ]
};

// ************************************************************
// 2. MAIN APP LOGIC AND VIEW SWITCHING
// ************************************************************

// Function to switch between main card and game view
function switchView(viewId) {
    document.getElementById('main-card-view').classList.add('hidden');
    document.getElementById('game-view').classList.add('hidden');
    
    // Agar viewId 'main-card-view' hai, toh URL se ID check karein
    if(viewId === 'main-card-view') {
        const urlParams = new URLSearchParams(window.location.search);
        const cardId = urlParams.get('id');
        // Simple Front-End mein, URL ID check karna zaroori nahi, par agar alag pages hain toh yeh logic important hai
    }
    
    document.getElementById(viewId).classList.remove('hidden');
}

// URL se ID nikalne ka simple function
function getCardIdFromURL() {
    const urlParams = new URLSearchParams(window.location.search);
    return urlParams.get('id') || 'card-001'; // Default ID
}


document.addEventListener('DOMContentLoaded', () => {
    // Headers aur Tagline update karna
    document.getElementById('card-title').innerText = clientData.name + " | SnapQR";
    document.getElementById('profile-img').src = clientData.profilePic;
    document.getElementById('client-name').innerText = clientData.name;
    document.getElementById('client-tagline').innerText = clientData.tagline;

    const gridContainer = document.getElementById('icon-grid-container');

    // Icons aur Links generate karna
    clientData.links.forEach(link => {
        const anchor = document.createElement('a');
        anchor.className = 'icon-item';
        anchor.href = 'javascript:void(0);'; 
        anchor.target = '_self';
        
        if (link.isVcardTrigger) {
            anchor.setAttribute('onclick', 'downloadVCard()');
        } else if (link.isQrTrigger) {
            anchor.setAttribute('onclick', 'showPasswordForm()'); 
        } else if (link.isGameViewTrigger) { 
            anchor.setAttribute('onclick', 'setupGameView()');
        } else if (link.isMenuTrigger) { // 🚨 MENU LINK FIX
            const currentID = getCardIdFromURL();
            // Menu link ko ID ke saath bhejo
            anchor.href = link.url + '?id=' + currentID; 
            anchor.target = '_self'; 
            anchor.setAttribute('onclick', ''); // Koi switchView/setup function nahi
        } 
        else {
            anchor.href = link.url;
            anchor.target = '_blank';
        }

        anchor.innerHTML = `
            <i class="${link.icon} icon-link"></i>
            <span>${link.name}</span>
        `;
        gridContainer.appendChild(anchor);
    });
});

// ************************************************************
// 3. GAME VIEW LOGIC
// ************************************************************

// Function to setup and show the game view page
function setupGameView() {
    // ... (rest of setupGameView is fine)
    const gameListContainer = document.getElementById('game-list-container');
    gameListContainer.innerHTML = ''; 

    clientData.gameIDs.forEach(game => {
        const button = document.createElement('button');
        button.className = 'game-button';
        button.innerText = game.name;
        button.setAttribute('onclick', `displayID('${game.id}', this)`);
        gameListContainer.appendChild(button);
    });

    if (clientData.gameIDs.length > 0) {
        displayID(clientData.gameIDs[0].id, gameListContainer.querySelector('.game-button'));
    } else {
        document.getElementById('current-game-id').innerText = "No game IDs available.";
    }

    switchView('game-view');
}

// Function to display the selected game ID
function displayID(gameID, buttonElement) {
    // ... (rest of displayID is fine)
    currentIDToCopy = gameID;
    document.getElementById('current-game-id').innerText = gameID;
    document.getElementById('copy-status').innerText = ''; 
    document.querySelectorAll('.game-button').forEach(btn => btn.classList.remove('selected'));
    if(buttonElement) {
        buttonElement.classList.add('selected');
    }
}

// Function to copy the currently displayed ID
function copyCurrentID() {
    // ... (rest of copyCurrentID is fine)
    const statusElement = document.getElementById('copy-status');
    if (!currentIDToCopy || currentIDToCopy === '###########') { // ID check badla
        statusElement.innerText = "Please select a game first.";
        return;
    }
    
    navigator.clipboard.writeText(currentIDToCopy).then(() => {
        statusElement.innerText = "Copied to clipboard! ✅";
        setTimeout(() => statusElement.innerText = '', 2000);
    }).catch(err => {
        statusElement.innerText = "Error copying. Try manually.";
    });
}


// ************************************************************
// 4. PURANE FUNCTIONS (QR, VCARD)
// ************************************************************

// Password form dikhana
function showPasswordForm() {
    // ... (rest of showPasswordForm is fine)
    switchView('main-card-view'); 
    document.getElementById('qr-container').classList.add('hidden');
    document.getElementById('password-form').classList.remove('hidden');
    document.getElementById('error-message').style.display = 'none';
    document.getElementById('qr-password').value = ''; 
    document.getElementById('qr-password').focus(); 
}

// Password check karna
function checkPassword() {
    // ... (rest of checkPassword is fine)
    const userInput = document.getElementById('qr-password').value;
    const errorMessage = document.getElementById('error-message');
    const qrContainerDiv = document.getElementById('qr-container');
    const passwordForm = document.getElementById('password-form');
    
    if (userInput === clientData.qrPassword) {
        passwordForm.classList.add('hidden'); 
        qrContainerDiv.classList.remove('hidden'); 
        alert("QR Code Revealed! 🤫"); 
    } else {
        errorMessage.style.display = 'block';
    }
}

// vCard Generator and Download Logic (VCARD DATA AB CLIENTDATA MEIN HAI)
function downloadVCard() {
    const vCardContent = `BEGIN:VCARD
VERSION:3.0
FN:${clientData.name}
ORG:${clientData.organization}
TEL;TYPE=CELL:${clientData.phone}
EMAIL:${clientData.email}
END:VCARD`;

    const blob = new Blob([vCardContent], { type: 'text/vcard;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    
    const link = document.createElement('a');
    link.href = url;
    link.download = `${clientData.name}_SnapQR_Contact.vcf`;
    
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
}

// QR Code Generator Logic
window.onload = function() {
    // ... (rest of QR Code Generator is fine)
    const qrContainer = document.getElementById("qrcode");
    
    if (qrContainer) {
        const currentUrl = window.location.href; 
        new QRCode(qrContainer, {
            text: currentUrl,
            width: 100,
            height: 100,
            colorDark : "#000000",
            colorLight : "#ffffff",
            correctLevel : QRCode.CorrectLevel.H
        });
    }
}
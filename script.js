// Addresses for crypto wallets (You can change these to your actual addresses)
const addresses = {
    'ltc-address': 'LXyzXKU3vXtUx7CJGD1L5iUWvjrMSWqtRF', // Replace with your LTC address
    'usdt-address': '0xaf0f812c30df87143a1cd6247bd25f4f110bf29a'  // Replace with your USDT BEP20 address
};

function copyToClipboard(elementId) {
    const textToCopy = addresses[elementId];

    navigator.clipboard.writeText(textToCopy).then(() => {
        showToast();
    }).catch(err => {
        console.error('Failed to copy: ', err);
    });
}

function showToast() {
    const toast = document.getElementById("toast");
    toast.classList.add("show");
    
    // Remove the show class after 3 seconds
    setTimeout(() => {
        toast.classList.remove("show");
    }, 3000);
}

// Volume control interaction (just for visual effect)
const volumeBtn = document.querySelector('.volume-control');
let isMuted = false;

volumeBtn.addEventListener('click', () => {
    isMuted = !isMuted;
    const icon = volumeBtn.querySelector('i');
    
    if (isMuted) {
        icon.classList.remove('fa-volume-up');
        icon.classList.add('fa-volume-mute');
    } else {
        icon.classList.remove('fa-volume-mute');
        icon.classList.add('fa-volume-up');
    }
});

// Enter Screen Logic
const enterScreen = document.getElementById('enter-screen');
const mainContent = document.getElementById('main-content');
const volBtn = document.getElementById('vol-btn');

if (enterScreen) {
    enterScreen.addEventListener('click', () => {
        enterScreen.classList.add('fade-out');
        
        // Delay reveal slightly for a smooth cinematic effect
        setTimeout(() => {
            if (mainContent) {
                mainContent.classList.remove('hide-initially');
                mainContent.classList.add('reveal-content');
            }
            if (volBtn) {
                volBtn.classList.remove('hide-initially');
                volBtn.classList.add('reveal-content');
            }
        }, 150);
        
        // Optional: If you add an <audio id="bg-music"> tag to index.html, uncomment the next line to play it
        // document.getElementById('bg-music').play();
    });
}

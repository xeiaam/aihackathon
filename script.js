// =====================================================
// AI-SLOPATHON 2027 — Interactive Magic ✨
// =====================================================

function showContactPopup() {
    const overlay = document.getElementById('contactPopup');
    if (overlay) {
        overlay.classList.add('active');
    }
}

function closeContactPopup() {
    const overlay = document.getElementById('contactPopup');
    if (overlay) {
        overlay.classList.remove('active');
    }
}

// Close popup when clicking outside the box
document.addEventListener('DOMContentLoaded', function () {
    const overlay = document.getElementById('contactPopup');
    if (overlay) {
        overlay.addEventListener('click', function (e) {
            if (e.target === overlay) {
                closeContactPopup();
            }
        });
    }

    // Close with Escape key
    document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape') {
            closeContactPopup();
        }
    });

    // Faux ticket-buy handler — just shouts something AI-generated
    const buyButtons = document.querySelectorAll('.ticket-buy');
    buyButtons.forEach(btn => {
        btn.addEventListener('click', function (e) {
            e.preventDefault();
            alert('✨ Thank you for your interest in the AI-Slopathon 2027! ✨\n\nOur AI agents will process your application synergistically. Please stand by for blockchain confirmation.');
        });
    });
});

const envelope = document.getElementById('envelope');
const btn = document.getElementById('openBtn');

btn.addEventListener('click', () => {
    if (envelope.classList.contains('open')) {
        envelope.classList.remove('open');
        btn.textContent = 'Open Letter';
    } else {
        envelope.classList.add('open');
        btn.textContent = 'Close Letter';
    }
});
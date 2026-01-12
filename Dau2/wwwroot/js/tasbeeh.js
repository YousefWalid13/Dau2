const MAX = 33;
const cards = document.querySelectorAll('.tasbeeh-card');

cards.forEach(card => {
    const key = card.dataset.key;
    let count = parseInt(localStorage.getItem(key)) || 0;

    const counterEl = card.querySelector('.counter');
    update(counterEl, count);

    card.addEventListener('click', () => {
        if (count < MAX) {
            count++;
            localStorage.setItem(key, count);
            update(counterEl, count);
        }
    });
});

// زر Reset
document.getElementById('resetAll').addEventListener('click', () => {
    if (!confirm('هل تريد إعادة تعيين كل العدّادات؟')) return;

    cards.forEach(card => {
        const key = card.dataset.key;
        localStorage.removeItem(key);
        update(card.querySelector('.counter'), 0);
    });
});

function update(el, count) {
    el.innerText = `${count} / 33`;
}

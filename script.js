document.addEventListener('DOMContentLoaded', function () {
    const langButtons = document.querySelectorAll('.lang-toggle');

    langButtons.forEach(button => {
        button.addEventListener('click', () => {
            const selectedLang = button.dataset.lang;

            document.querySelectorAll('.lang-bm').forEach(el => {
                el.classList.toggle('hidden', selectedLang !== 'bm');
            });

            document.querySelectorAll('.lang-en').forEach(el => {
                el.classList.toggle('hidden', selectedLang !== 'en');
            });

            const packageImages = document.querySelectorAll('.package-img');

            packageImages.forEach((img, index) => {
                const names = ['asas', 'standard', 'premium', 'duo'];
                const langSuffix = selectedLang === 'bm' ? 'bm' : 'en';
                img.src = `${names[index]}${langSuffix}.png`;

                const altTextBM = ['Pakej Asas', 'Pakej Standard', 'Pakej Premium', 'Pakej Duo'];
                const altTextEN = ['Basic Package', 'Standard Package', 'Premium Package', 'Duo Package'];

                img.alt = selectedLang === 'bm' ? altTextBM[index] : altTextEN[index];
            });
        });
    });

    document.querySelectorAll('.lang-bm').forEach(el => el.classList.remove('hidden'));
    document.querySelectorAll('.lang-en').forEach(el => el.classList.add('hidden'));
});

function toggleInfo(section) {
    const allInfo = document.querySelectorAll('.info-content');
    allInfo.forEach(div => div.style.display = 'none');

    const selected = document.getElementById('info-' + section);
    if (selected) selected.style.display = 'block';
}
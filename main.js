window.onload = () => {
  const c = setTimeout(() => {
    document.body.classList.remove("not-loaded");
    clearTimeout(c);
  }, 1000);

  const startBtn = document.getElementById('start-btn');
  const textElement = document.getElementById("changing-text");
  const flowers = document.querySelector('.flowers');
  const music = document.getElementById('bg-music');
  music.play().catch(error => {
    console.log("Autoplay error:", error);
  });

  const texts = [
    "Haii Senggku <3",
    "Kamu gak perlu bales pesan ini, cukup baca aja ya 😊",
    "Aku tau masalah kamu berat, tapi kamu gak sendiri 💪",
    "Aku yakin kamu bisa melalui problem ini 🌟",
    "Aku tau aku gak bisa bantu banyak",
    "Maaf ya",
    "Tapi aku tau Tuhan tidak tutup mata,dia selalu disampingmu",
    "Kamu kuat, kamu hebat, kamu istimewa 💖",
    "Gak semua orang bisa seperti kamu, kamu wanitaku yang hebat",
    "Aku berdoa supaya problem yang kamu hadapi cepat selesai",
    "Tetep semangat ya cantikku 🌸",
    "Kamu gak sendiri",
    "Aku bisa jadi tempat bersandarmu, tempat kamu cerita",
    "Semangat selalu ya cantikku kamu beharga :)",
    "Aku sayang kamu <3", 
  ];

  let index = 0;

  function showNextText() {
    if (!textElement) return;

    textElement.style.opacity = 0;
    setTimeout(() => {
      textElement.textContent = texts[index];
      index = (index + 1) % texts.length;
      textElement.style.opacity = 1;
    }, 500);
    setTimeout(showNextText, 4000);
  }

  startBtn.addEventListener('click', () => {
    startBtn.style.display = 'none';
    textElement.classList.add('show');
    flowers.classList.add('show');

    textElement.textContent = texts[index];
    index++;
    setTimeout(showNextText, 4000);
  });
};

document.addEventListener("DOMContentLoaded", function () {
  // ================== Typing Effect Home ==================
  const typingEl = document.getElementById("home-typing");
  const cursorEl = document.getElementById("home-cursor");

  const texts = ["Business Digital Student", "Digital Marketer"];
  let textIndex = 0;
  let charIndex = 0;
  let isDeleting = false;
  let typingSpeed = 100;
  let pauseTime = 1500;

  function typeEffect() {
    const currentText = texts[textIndex];

    if (!isDeleting) {
      typingEl.textContent = currentText.substring(0, charIndex + 1);
      charIndex++;

      if (charIndex === currentText.length) {
        isDeleting = true;
        setTimeout(typeEffect, pauseTime);
        return;
      }
    } else {
      typingEl.textContent = currentText.substring(0, charIndex - 1);
      charIndex--;

      if (charIndex === 0) {
        isDeleting = false;
        textIndex = (textIndex + 1) % texts.length;
      }
    }
    setTimeout(typeEffect, isDeleting ? 50 : typingSpeed);
  }

  if (typingEl && cursorEl) {
    typeEffect();
  }

  // ================== Typing Effect About ==================
  const typingText = document.getElementById("typing-text");
  const cursor = document.getElementById("cursor");
  let i = 0;

  if (typingText && cursor) {
    const text = "Siswi SMK jurusan Bisnis Digital yang kompeten dan proaktif, dengan minat pada pemasaran digital serta tren konten media sosial. Aktif dalam organisasi di sekolah maupun luar sekolah, sehingga terbiasa mengasah kepemimpinan, komunikasi, dan kerja sama tim. Seorang social media enthusiast dengan pengalaman dalam interaksi di media sosial dan proses pembuatan konten, serta terbiasa menggunakan Instagram, TikTok, TikTok Studio, Canva, dan Google Workspace. Memiliki komitmen untuk terus mengembangkan keterampilan digital marketing dan menerapkannya di dunia kerja nyata.";

    function typeWriter() {
      if (i < text.length) {
        typingText.textContent += text.charAt(i);
        i++;
        setTimeout(typeWriter, 40);
      } else {
        cursor.classList.remove("animate-pulse");
      }
    }
    typeWriter();
  }

  // ================== Accordion (Experience & Achievements) ==================
  const buttons = document.querySelectorAll(".toggle-btn");

  buttons.forEach(btn => {
    btn.addEventListener("click", () => {
      const content = btn.nextElementSibling;
      const icon = btn.querySelector(".icon");
      const isHidden = content.classList.contains("hidden");

      // Tutup semua dulu
      document.querySelectorAll(".toggle-btn + div").forEach(div => {
        if (div !== content) div.classList.add("hidden");
      });
      document.querySelectorAll(".toggle-btn .icon").forEach(i => {
        if (i !== icon) i.textContent = ">";
      });

      // Toggle yang diklik
      if (isHidden) {
        content.classList.remove("hidden");
        icon.textContent = "^";
      } else {
        content.classList.add("hidden");
        icon.textContent = ">";
      }
    });
  });

    // ================== Init AOS ==================
  AOS.init({
    duration: 1000,
    once: true,
    easing: 'ease-in-out',
  });

  // ================== Navbar mobile fix ==================
  const menu = document.getElementById("menu");
  if (menu) {
    menu.classList.add("hidden");
  }

  // ================== Always start at Home ==================
  const home = document.getElementById("home");
  if (home) {
    // reset hash kalau ada (#about, #contact, dll)
    history.replaceState(null, null, " ");
    // scroll ke home
    home.scrollIntoView({ behavior: "instant" });
  }
});

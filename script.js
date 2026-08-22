document.addEventListener("DOMContentLoaded", function () {
  const navToggle = document.getElementById("navToggle");
  const mainNav = document.getElementById("mainNav");
  if (navToggle && mainNav) {
    navToggle.addEventListener("click", function () {
      const isOpen = mainNav.classList.toggle("open");
      navToggle.setAttribute("aria-expanded", String(isOpen));
    });
    mainNav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        mainNav.classList.remove("open");
        navToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  const phrases = [
    "Tu mejor versión empieza hoy.",
    "Constancia sobre motivación.",
    "El bienestar también se entrena.",
    "Pequeños hábitos, grandes resultados.",
    "Muévete, respira, avanza."
  ];
  let phraseIndex = 0;
  const phraseEl = document.getElementById("rotatingPhrase");
  if (phraseEl) {
    setInterval(function () {
      phraseEl.style.opacity = "0";
      setTimeout(function () {
        phraseIndex = (phraseIndex + 1) % phrases.length;
        phraseEl.textContent = phrases[phraseIndex];
        phraseEl.style.opacity = "1";
      }, 500);
    }, 5000);
  }

  const toggleSpecsBtn = document.getElementById("toggleSpecsBtn");
  const specs = document.getElementById("specs");
  if (toggleSpecsBtn && specs) {
    toggleSpecsBtn.addEventListener("click", function () {
      const isHidden = specs.hasAttribute("hidden");
      specs.toggleAttribute("hidden", !isHidden);
      toggleSpecsBtn.textContent = isHidden ? "Ocultar especificaciones" : "Mostrar especificaciones";
      toggleSpecsBtn.setAttribute("aria-expanded", String(isHidden));
    });
  }

  const image = document.getElementById("tabletImage");
  const changeImageBtn = document.getElementById("changeImageBtn");
  if (image && changeImageBtn) {
    const images = [
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/photo-1544244015-0df4b3ffc6b0.jfif-MfDqeI2nGFlYi9HuFXgITXsH1zNtjd.jpeg",
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/photo-1561154464-82e9adf32764.jfif-PFfoskeLpS19g3Agl2i5Dv7Pp7xCq2.jpeg"
    ];
    let imageIndex = 0;
    changeImageBtn.addEventListener("click", function () {
      imageIndex = (imageIndex + 1) % images.length;
      image.src = images[imageIndex];
      image.alt = imageIndex === 0
        ? "Tableta profesional Vértice Pro X, vista frontal"
        : "Tableta profesional Vértice Pro X, sostenida en la mano";
    });
  }

  const basePriceEl = document.getElementById("basePrice");
  const finalPriceEl = document.getElementById("finalPrice");
  const discountResult = document.getElementById("discountResult");
  const resetDiscount = document.getElementById("resetDiscount");
  const basePrice = basePriceEl ? Number(basePriceEl.dataset.price) : 0;
  const formatRD = value => "RD$ " + value.toLocaleString("es-DO");
  document.querySelectorAll(".discount-btn").forEach(function (btn) {
    btn.addEventListener("click", function () {
      const percent = Number(btn.dataset.discount);
      const discountAmount = basePrice * (percent / 100);
      finalPriceEl.hidden = false;
      finalPriceEl.textContent = formatRD(basePrice - discountAmount);
      discountResult.textContent = "Descuento del " + percent + "%: ahorras " + formatRD(discountAmount) + ".";
    });
  });
  if (resetDiscount) resetDiscount.addEventListener("click", function () {
    finalPriceEl.hidden = true;
    finalPriceEl.textContent = "";
    discountResult.textContent = "";
  });

  const filterSede = document.getElementById("filterSede");
  const filterIntensidad = document.getElementById("filterIntensidad");
  const filterCount = document.getElementById("filterCount");
  const classCards = document.querySelectorAll(".class-card");
  function filterClasses() {
    let visible = 0;
    classCards.forEach(function (card) {
      const matches = (filterSede.value === "all" || card.dataset.sede === filterSede.value) &&
        (filterIntensidad.value === "all" || card.dataset.intensidad === filterIntensidad.value);
      card.classList.toggle("is-hidden", !matches);
      if (matches) visible++;
    });
    filterCount.textContent = visible + " clase" + (visible === 1 ? " disponible" : "s disponibles");
  }
  if (filterSede && filterIntensidad) {
    filterSede.addEventListener("change", filterClasses);
    filterIntensidad.addEventListener("change", filterClasses);
    filterClasses();
  }

  const bookingForm = document.getElementById("bookingForm");
  const formFeedback = document.getElementById("formFeedback");
  if (bookingForm) bookingForm.addEventListener("submit", function (event) {
    event.preventDefault();
    if (!bookingForm.checkValidity()) {
      formFeedback.textContent = "Completa todos los campos requeridos.";
      formFeedback.className = "form-feedback error";
      bookingForm.reportValidity();
      return;
    }
    formFeedback.textContent = "¡Reserva recibida! Te contactaremos para confirmar.";
    formFeedback.className = "form-feedback ok";
    bookingForm.reset();
  });

  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();
});

const counters = document.querySelectorAll("[data-count]");
const counterObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;

      const counter = entry.target;
      const target = Number(counter.dataset.count);
      const duration = 1200;
      const startTime = performance.now();

      const tick = (now) => {
        const progress = Math.min((now - startTime) / duration, 1);
        counter.textContent = Math.floor(progress * target);

        if (progress < 1) {
          requestAnimationFrame(tick);
        } else {
          counter.textContent = target;
        }
      };

      requestAnimationFrame(tick);
      counterObserver.unobserve(counter);
    });
  },
  { threshold: 0.6 }
);

counters.forEach((counter) => counterObserver.observe(counter));

// Modal functionality
const modal = document.getElementById("applicationModal");
const modalOverlay = document.getElementById("modalOverlay");
const modalClose = document.getElementById("modalClose");
const applyBtnHero = document.getElementById("applyBtnHero");
const applyBtnCard = document.getElementById("applyBtnCard");
const applyBtnFloat = document.getElementById("applyBtnFloat");
const modalForm = document.getElementById("modalForm");
const modalMessage = document.getElementById("modalMessage");

// Success Modal
const successModal = document.getElementById("successModal");
const successModalOverlay = document.getElementById("successModalOverlay");
const successModalClose = document.getElementById("successModalClose");

function openSuccessModal() {
  if (successModal) {
    successModal.classList.add("active");
    document.body.style.overflow = "hidden";
  }
}

function closeSuccessModal() {
  if (successModal) {
    successModal.classList.remove("active");
    document.body.style.overflow = "auto";
  }
}

if (successModalClose) successModalClose.addEventListener("click", closeSuccessModal);
if (successModalOverlay) successModalOverlay.addEventListener("click", closeSuccessModal);

let shouldDownloadBrochure = false;

function openModal(e) {
  e.preventDefault();
  if (modal) {
    modal.classList.add("active");
    document.body.style.overflow = "hidden";
  }
}

function closeModal() {
  if (modal) {
    modal.classList.remove("active");
    document.body.style.overflow = "auto";
  }
  if (modalForm) modalForm.reset();
  if (modalMessage) modalMessage.textContent = "";
  shouldDownloadBrochure = false;
}

if (applyBtnHero) applyBtnHero.addEventListener("click", openModal);
if (applyBtnCard) applyBtnCard.addEventListener("click", openModal);
if (applyBtnFloat) applyBtnFloat.addEventListener("click", openModal);

const brochureDownloadBtn = document.getElementById("brochureDownloadBtn");
if (brochureDownloadBtn) {
  brochureDownloadBtn.addEventListener("click", (e) => {
    shouldDownloadBrochure = true;
    openModal(e);
  });
}

if (modalClose) modalClose.addEventListener("click", closeModal);
if (modalOverlay) modalOverlay.addEventListener("click", closeModal);

if (modalForm) {
  modalForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const name = document.querySelector("#modalForm input[name='name']").value.trim();
    modalMessage.textContent = "Thank you we will contact soon.";
    modalMessage.style.color = "#16a7a0";
    modalMessage.style.fontWeight = "800";
    modalMessage.style.marginTop = "16px";
    
    if (shouldDownloadBrochure) {
      const link = document.createElement("a");
      link.href = "SUI Brochure 2025.pdf";
      link.download = "SUI Brochure 2025.pdf";
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      shouldDownloadBrochure = false;
    }

    setTimeout(() => {
      closeModal();
    }, 2000);
  });
}

const tabButtons = document.querySelectorAll(".tab-btn");
const panels = document.querySelectorAll(".program-panel");

tabButtons.forEach((button) => {
  button.addEventListener("click", () => {
    tabButtons.forEach((item) => item.classList.remove("active"));
    panels.forEach((panel) => panel.classList.remove("active"));

    button.classList.add("active");
    document.getElementById(button.dataset.tab).classList.add("active");
  });
});

document.querySelectorAll(".faq-item").forEach((item) => {
  item.addEventListener("click", () => {
    const isOpen = item.classList.contains("open");

    document.querySelectorAll(".faq-item").forEach((faq) => {
      faq.classList.remove("open");
      faq.querySelector("strong").textContent = "+";
    });

    if (!isOpen) {
      item.classList.add("open");
      item.querySelector("strong").textContent = "-";
    }
  });
});

const leadForm = document.getElementById("leadForm");
const formNote = document.getElementById("formNote");

leadForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const formData = new FormData(leadForm);
  const name = formData.get("name").trim();
  const course = formData.get("course");

  openSuccessModal();
  leadForm.reset();
});

// Brochure slider functionality
const brochureSlides = document.querySelectorAll(".brochure-slide");
const brochurePrev = document.querySelector(".slider-control.prev");
const brochureNext = document.querySelector(".slider-control.next");
const brochureIndicator = document.querySelector(".brochure-page-indicator");

if (brochureSlides.length > 0 && brochurePrev && brochureNext) {
  let currentSlide = 0;

  function showSlide(index) {
    brochureSlides.forEach((slide) => slide.classList.remove("active"));
    currentSlide = (index + brochureSlides.length) % brochureSlides.length;
    brochureSlides[currentSlide].classList.add("active");
    if (brochureIndicator) {
      brochureIndicator.textContent = `Page ${currentSlide + 1} of ${brochureSlides.length}`;
    }
  }

  brochurePrev.addEventListener("click", () => showSlide(currentSlide - 1));
  brochureNext.addEventListener("click", () => showSlide(currentSlide + 1));
}

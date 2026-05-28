const plans = {
    Engineering: {
        title: "Engineering guidance plan",
        steps: [
            "Compare B.Tech branches like CSE, Mechanical, Civil, ECE and AI.",
            "Shortlist colleges by city, fees, placement, hostel and entrance exam.",
            "Prepare a JEE Main / GUJCET / direct admission roadmap."
        ]
    },
    Management: {
        title: "Management guidance plan",
        steps: [
            "Choose between BBA, MBA, finance, marketing, HR and analytics.",
            "Compare colleges by specialization, internships and placement support.",
            "Plan entrance exams like CAT, CMAT, MAT or direct admission."
        ]
    },
    Medical: {
        title: "Medical guidance plan",
        steps: [
            "Understand MBBS, BDS, nursing, pharmacy, physiotherapy and allied health.",
            "Check eligibility, NEET path, fees and government/private options.",
            "Build a practical admission and backup-course strategy."
        ]
    },
    Science: {
        title: "Science guidance plan",
        steps: [
            "Explore B.Sc Physics, Chemistry, Maths, Biotechnology and Computer Science.",
            "Match lab, research, teaching, pharmacy and data career options.",
            "Shortlist colleges with strong academics and future study scope."
        ]
    },
    "IT & Software": {
        title: "IT and software guidance plan",
        steps: [
            "Compare B.Tech CSE, BCA, B.Sc IT, Data Science and AI routes.",
            "Create a skill roadmap for coding, projects, internships and portfolio.",
            "Find colleges with strong computer labs and placement support."
        ]
    },
    "Not Sure": {
        title: "Career discovery plan",
        steps: [
            "Identify your strengths, subjects you enjoy and work style.",
            "Compare 3 suitable fields with career scope and required skills.",
            "Choose a safe primary path and a backup admission option."
        ]
    }
};

let selectedInterest = "Not Sure";

function setActiveInterest(button) {
    document.querySelectorAll('#interestGrid button').forEach(btn => btn.classList.remove('active'));
    button.classList.add('active');
    selectedInterest = button.dataset.interest || "Not Sure";
}

function buildWhatsAppMessage(name, phone, level, city, goal) {
    return [
        "I need career counselling.",
        `Name: ${name || "Student"}`,
        `Phone: ${phone || "Not provided"}`,
        `Level: ${level || "Not selected"}`,
        `Interest: ${selectedInterest}`,
        `City: ${city || "Flexible"}`,
        `Goal: ${goal || "Need expert guidance"}`
    ].join("\n");
}

function renderPlan(event) {
    event.preventDefault();

    const name = document.getElementById('studentName').value.trim();
    const phone = document.getElementById('studentPhone').value.trim();
    const level = document.getElementById('studentLevel').value;
    const city = document.getElementById('studentCity').value.trim();
    const goal = document.getElementById('studentGoal').value.trim();
    const result = document.getElementById('guidanceResult');
    const whatsappBtn = document.getElementById('whatsappBtn');
    const plan = plans[selectedInterest] || plans["Not Sure"];

    result.innerHTML = `
        <span class="result-label">Recommended by adviser</span>
        <h3>${plan.title}</h3>
        <p>${name ? `${name}, ` : ""}based on your ${level || "current profile"}${city ? ` in ${city}` : ""}, this is a smart first counselling direction.</p>
        <ul>
            ${plan.steps.map(step => `<li><i class="fa-solid fa-check"></i> ${step}</li>`).join("")}
        </ul>
        <a class="whatsapp-btn" id="whatsappBtn" href="#" target="_blank">
            <i class="fa-brands fa-whatsapp"></i> Talk with Expert Adviser
        </a>
    `;

    const message = buildWhatsAppMessage(name, phone, level, city, goal);
    const nextWhatsappBtn = document.getElementById('whatsappBtn');
    nextWhatsappBtn.href = `https://wa.me/911234567890?text=${encodeURIComponent(message)}`;

    if (whatsappBtn) {
        whatsappBtn.href = nextWhatsappBtn.href;
    }
}

function initTimelineHover() {
    document.querySelectorAll('.timeline-step').forEach(step => {
        step.addEventListener('mouseenter', () => {
            document.querySelectorAll('.timeline-step').forEach(item => item.classList.remove('active'));
            step.classList.add('active');
        });
    });
}

document.addEventListener('DOMContentLoaded', () => {
    const interestButtons = document.querySelectorAll('#interestGrid button');
    const form = document.getElementById('guidanceForm');

    interestButtons.forEach(button => {
        button.addEventListener('click', () => setActiveInterest(button));
    });

    const defaultInterest = document.querySelector('#interestGrid button[data-interest="Not Sure"]');
    if (defaultInterest) setActiveInterest(defaultInterest);

    if (form) {
        form.addEventListener('submit', renderPlan);
    }

    initTimelineHover();
});

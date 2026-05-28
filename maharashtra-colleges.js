const maharashtraColleges = [
    {
        id: "pcu-pimpri-chinchwad",
        name: "Pimpri Chinchwad University",
        shortName: "PCU",
        city: "Pimpri-Chinchwad",
        stream: "Engineering",
        subCategory: "IT",
        type: "Private",
        nirf: "#12 in Private Engineering",
        fee: 220000,
        highestPackage: "58.0 LPA",
        avgPackage: "18.0 LPA",
        exams: ["MHT-CET", "JEE Main", "SAT"],
        rating: 4.8,
        reviews: 760,
        established: 2017,
        about: "Rapidly rising private state university with high-campus hiring, international tie-ups and strong IT programs.",
        badge: "Highlighted Private Leader",
        color: "#fb923c",
        logoText: "PCU",
        highlight: true,
    },
    {
        id: "iit-bombay",
        name: "Indian Institute of Technology Bombay",
        shortName: "IIT Bombay",
        city: "Mumbai",
        stream: "Engineering",
        subCategory: "CSE",
        type: "Government",
        nirf: "#1 in Engineering",
        fee: 250000,
        highestPackage: "80.0 LPA",
        avgPackage: "26.5 LPA",
        exams: ["JEE Advanced", "GATE"],
        rating: 4.9,
        reviews: 1240,
        established: 1958,
        about: "India's top engineering institute with global research, startups, and unmatched campus placement records.",
        badge: "Top IIT in Maharashtra",
        color: "#0f172a",
        logoText: "IITB",
    },
    {
        id: "vjti-pune",
        name: "Veermata Jijabai Technological Institute",
        shortName: "VJTI",
        city: "Pune",
        stream: "Engineering",
        subCategory: "Electrical",
        type: "Government",
        nirf: "#28 in Engineering",
        fee: 120000,
        highestPackage: "45.0 LPA",
        avgPackage: "14.2 LPA",
        exams: ["MHT-CET", "JEE Main"],
        rating: 4.7,
        reviews: 820,
        established: 1887,
        about: "Historic government engineering college known for strong industrial ties and high core engineering placements.",
        badge: "Pune Tech Legacy",
        color: "#2563eb",
        logoText: "VJTI",
    },
    {
        id: "coep-pune",
        name: "College of Engineering Pune",
        shortName: "COEP",
        city: "Pune",
        stream: "Engineering",
        subCategory: "Mechanical",
        type: "Government",
        nirf: "#30 in Engineering",
        fee: 115000,
        highestPackage: "38.0 LPA",
        avgPackage: "12.8 LPA",
        exams: ["MHT-CET", "JEE Main"],
        rating: 4.6,
        reviews: 940,
        established: 1854,
        about: "One of India's oldest engineering colleges, COEP blends heritage with strong placements and research labs.",
        badge: "Best for Mechanical",
        color: "#1d4ed8",
        logoText: "COEP",
    },
    {
        id: "pcu-pimpri-chinchwad",
        name: "Pimpri Chinchwad University",
        shortName: "PCU",
        city: "Pimpri-Chinchwad",
        stream: "Engineering",
        subCategory: "IT",
        type: "Private",
        nirf: "#12 in Private Engineering",
        fee: 220000,
        highestPackage: "58.0 LPA",
        avgPackage: "18.0 LPA",
        exams: ["MHT-CET", "JEE Main", "SAT"],
        rating: 4.8,
        reviews: 760,
        established: 2017,
        about: "Rapidly rising private state university with high-campus hiring, international tie-ups and strong IT programs.",
        badge: "Highlighted Private Leader",
        color: "#fb923c",
        logoText: "PCU",
    },
    {
        id: "nmims-mumbai",
        name: "NMIMS University",
        shortName: "NMIMS",
        city: "Mumbai",
        stream: "Management",
        subCategory: "MBA",
        type: "Private",
        nirf: "#10 in Management",
        fee: 320000,
        highestPackage: "55.0 LPA",
        avgPackage: "20.4 LPA",
        exams: ["NMAT", "CAT"],
        rating: 4.6,
        reviews: 690,
        established: 1981,
        about: "Premier management university with consistent top placements and recruiter networks across finance and consulting.",
        badge: "Top MBA School",
        color: "#dc2626",
        logoText: "NMIMS",
    },
    {
        id: "symbiosis-pune",
        name: "Symbiosis International University",
        shortName: "SIU",
        city: "Pune",
        stream: "Management",
        subCategory: "MBA",
        type: "Private",
        nirf: "#14 in Management",
        fee: 280000,
        highestPackage: "48.0 LPA",
        avgPackage: "17.3 LPA",
        exams: ["SNAP", "CMAT"],
        rating: 4.5,
        reviews: 720,
        established: 2002,
        about: "Well-known private university offering strong MBA, law, and design programs with excellent industry networks.",
        badge: "National Private Brand",
        color: "#7c3aed",
        logoText: "SIU",
    },
    {
        id: "vnit-nagpur",
        name: "Visvesvaraya National Institute of Technology Nagpur",
        shortName: "VNIT",
        city: "Nagpur",
        stream: "Engineering",
        subCategory: "Civil",
        type: "Government",
        nirf: "#45 in Engineering",
        fee: 160000,
        highestPackage: "35.0 LPA",
        avgPackage: "11.6 LPA",
        exams: ["JEE Main", "JEE Advanced"],
        rating: 4.4,
        reviews: 520,
        established: 1960,
        about: "NIT campus with strong infrastructure engineering programs and balanced national placements.",
        badge: "Top NIT in Maharashtra",
        color: "#047857",
        logoText: "VNIT",
    },
    {
        id: "spce-mumbai",
        name: "Sardar Patel College of Engineering",
        shortName: "SPCE",
        city: "Mumbai",
        stream: "Engineering",
        subCategory: "Chemical",
        type: "Government",
        nirf: "#52 in Engineering",
        fee: 150000,
        highestPackage: "40.0 LPA",
        avgPackage: "9.8 LPA",
        exams: ["MHT-CET", "JEE Main"],
        rating: 4.4,
        reviews: 430,
        established: 1962,
        about: "Public engineering college in Mumbai with excellent core placements in chemical and environmental streams.",
        badge: "Chemical Engineering Leader",
        color: "#2563eb",
        logoText: "SPCE",
    },
    {
        id: "mitwpu-pune",
        name: "MIT World Peace University",
        shortName: "MIT-WPU",
        city: "Pune",
        stream: "Design",
        subCategory: "Fashion Design",
        type: "Private",
        nirf: "Top Design School",
        fee: 240000,
        highestPackage: "34.0 LPA",
        avgPackage: "13.8 LPA",
        exams: ["MITWPU Entrance", "NID"],
        rating: 4.3,
        reviews: 360,
        established: 2017,
        about: "Fast-growing private university known for creative design, media, and engineering programs with strong campus culture.",
        badge: "Creative Campus",
        color: "#be123c",
        logoText: "MIT-WPU",
    },
    {
        id: "igcsc-mumbai",
        name: "SMT. Indira Gandhi College of Science & Commerce",
        shortName: "IGCSC",
        city: "Mumbai",
        stream: "Science",
        subCategory: "Computer Science",
        type: "Private",
        nirf: "Top Science College",
        fee: 110000,
        highestPackage: "22.0 LPA",
        avgPackage: "9.1 LPA",
        exams: ["MHT-CET"],
        rating: 4.2,
        reviews: 210,
        established: 1989,
        about: "Strong science and computer science programs with industry internships and Mumbai placement exposure.",
        badge: "Science & Tech",
        color: "#059669",
        logoText: "IGCSC",
    }
];

maharashtraColleges.sort((a, b) => {
    const ah = a.highlight ? 1 : 0;
    const bh = b.highlight ? 1 : 0;
    return bh - ah;
});

const subCategoriesByStream = {
    "All": [],
    "Engineering": ["All Engineering", "CSE", "IT", "ECE", "Mechanical", "Civil", "Chemical"],
    "Management": ["All Management", "MBA", "BBA", "Finance", "Marketing", "HR"],
    "Medical": ["All Medical", "MBBS", "BDS", "Pharmacy"],
    "Science": ["All Sciences", "Computer Science", "Physics", "Chemistry", "Biotechnology"],
    "Design": ["All Design", "Fashion Design", "Product Design", "Graphic Design"],
    "Law": ["All Law", "BALLB", "BBALLB", "LLB", "LLM"]
};

let selectedColleges = [];
let currentFilter = {
    search: "",
    stream: "All",
    subCategory: "All",
    city: "All",
    type: "All"
};

// DOM Elements
let cardsContainer, countElement, comparisonDrawer, comparisonCountText, btnCompareNow;

document.addEventListener("DOMContentLoaded", () => {
    cardsContainer = document.getElementById("maharashtraCardsContainer");
    countElement = document.getElementById("collegeCount");
    comparisonDrawer = document.getElementById("comparisonDrawer");
    comparisonCountText = document.getElementById("comparisonCountText");
    btnCompareNow = document.getElementById("btnCompareNow");
    filterAndRender();
    const searchInput = document.getElementById("collegeSearch");
    if (searchInput) {
        searchInput.addEventListener("input", (e) => {
            currentFilter.search = e.target.value.toLowerCase().trim();
            filterAndRender();
        });
    }
    const streamButtons = document.querySelectorAll(".filter-chip-btn");
    streamButtons.forEach(btn => {
        btn.addEventListener("click", () => {
            streamButtons.forEach(b => b.classList.remove("active"));
            btn.classList.add("active");
            currentFilter.stream = btn.dataset.stream;
            currentFilter.subCategory = "All";
            renderSubCategories(btn.dataset.stream);
            filterAndRender();
        });
    });
    const citySelect = document.getElementById("filterCity");
    if (citySelect) {
        citySelect.addEventListener("change", (e) => {
            currentFilter.city = e.target.value;
            filterAndRender();
        });
    }
    const typeSelect = document.getElementById("filterType");
    if (typeSelect) {
        typeSelect.addEventListener("change", (e) => {
            currentFilter.type = e.target.value;
            filterAndRender();
        });
    }
    const faqQuestions = document.querySelectorAll(".faq-question");
    faqQuestions.forEach(q => {
        q.addEventListener("click", () => {
            const faqItem = q.parentElement;
            const isActive = faqItem.classList.contains("active");
            document.querySelectorAll(".faq-item").forEach(item => item.classList.remove("active"));
            if (!isActive) { faqItem.classList.add("active"); }
        });
    });
});

function renderSubCategories(stream) {
    const wrapper = document.getElementById("subChipsWrapper");
    if (!wrapper) return;
    const list = subCategoriesByStream[stream] || [];
    if (list.length === 0) { wrapper.innerHTML = ""; wrapper.style.display = "none"; return; }
    wrapper.style.display = "flex";
    wrapper.innerHTML = list.map((sub, idx) => {
        const isActive = (idx === 0 && currentFilter.subCategory === "All") || (sub === currentFilter.subCategory) ? "active" : "";
        const dataSub = idx === 0 ? "All" : sub;
        return `<button class="sub-chip-btn ${isActive}" data-subcategory="${dataSub}">${sub}</button>`;
    }).join("");
    const subChips = wrapper.querySelectorAll(".sub-chip-btn");
    subChips.forEach(btn => {
        btn.addEventListener("click", () => {
            subChips.forEach(b => b.classList.remove("active"));
            btn.classList.add("active");
            currentFilter.subCategory = btn.dataset.subcategory;
            filterAndRender();
        });
    });
}

function filterAndRender() {
    if (!cardsContainer) return;
    const filtered = maharashtraColleges.filter(college => {
        const matchesSearch = college.name.toLowerCase().includes(currentFilter.search) ||
            college.shortName.toLowerCase().includes(currentFilter.search) ||
            college.city.toLowerCase().includes(currentFilter.search) ||
            college.exams.some(exam => exam.toLowerCase().includes(currentFilter.search));
        const matchesStream = currentFilter.stream === "All" || college.stream === currentFilter.stream;
        const matchesSubCategory = currentFilter.subCategory === "All" || college.subCategory === currentFilter.subCategory;
        const matchesCity = currentFilter.city === "All" || college.city === currentFilter.city;
        const matchesType = currentFilter.type === "All" || college.type === currentFilter.type;
        return matchesSearch && matchesStream && matchesSubCategory && matchesCity && matchesType;
    });
    if (countElement) { countElement.innerText = filtered.length; }
    if (filtered.length === 0) {
        cardsContainer.innerHTML = `
            <div class="empty-state">
                <i class="fa-solid fa-graduation-cap"></i>
                <h3>No Colleges Found</h3>
                <p>Try clearing your filters or refining your search parameters.</p>
                <button class="clear-filters-btn" onclick="resetFilters()">Reset Filters</button>
        return;
    }
    cardsContainer.innerHTML = filtered.map(college => {
        const isChecked = selectedColleges.includes(college.id) ? "checked" : "";
        const formattedFee = college.fee === 1500 ? "₹1,500 /yr" : `₹${(college.fee / 100000).toFixed(2)} Lakh /yr`;
        const examsList = college.exams.join(", ");
        return `
            <div class="college-card" style="--accent-border: ${college.color}">
                <div class="card-glow"></div>
                <div class="card-inner-box">
                    <span class="ribbon-ranking" style="background: ${college.color}15; color: ${college.color}">
                        <i class="fa-solid fa-award"></i> ${college.nirf}
                    </span>
                    <div class="card-header-row">
                        <div class="college-logo" style="background: ${college.color}12; color: ${college.color}">
                            <span>${college.logoText}</span>
                        </div>
                        <div class="college-title-meta">
                            <h3>${college.name}</h3>
                            <p class="loc-text">
                                <i class="fa-solid fa-location-dot"></i> ${college.city}, Maharashtra
                                <span class="tag-type">${college.type}</span>
                            </p>
                        </div>
                    </div>
                    <div class="badge-row">
                        <span class="pill-tag-glow" style="background: ${college.color}08; border-color: ${college.color}25; color: ${college.color}">
                            ${college.badge}
                        </span>
                        <span class="rating-badge">
                            <i class="fa-solid fa-star"></i> ${college.rating} <span>(${college.reviews} reviews)</span>
                        </span>
                    </div>
                    <p class="about-snippet">${college.about}</p>
                    <div class="stats-card-grid">
                        <div class="stat-box">
                            <span class="stat-lbl">Median Fee</span>
                            <span class="stat-val font-accent">${formattedFee}</span>
                        </div>
                        <div class="stat-box">
                            <span class="stat-lbl">Highest Placement</span>
                            <span class="stat-val font-accent-green">${college.highestPackage}</span>
                        </div>
                        <div class="stat-box">
                            <span class="stat-lbl">Average Placement</span>
                            <span class="stat-val">${college.avgPackage}</span>
                        </div>
                        <div class="stat-box">
                            <span class="stat-lbl">Accepted Exams</span>
                            <span class="stat-val font-small" title="${examsList}">${examsList}</span>
                        </div>
                    </div>
                    <div class="card-footer-actions">
                        <label class="compare-checkbox-container">
                            <input type="checkbox" onchange="toggleCompare('${college.id}', this)" ${isChecked}>
                            <span class="chk-checkmark"></span>
                            Compare College
                        </label>
                        <div class="btn-group-row">
                            <button class="btn-outline-primary" onclick="openRegModal('${college.name}')">Brochure</button>
                            <button class="btn-fill-primary" onclick="openRegModal('${college.name}')">Apply Now</button>
                        </div>
                    </div>
                </div>
    }).join("");
}

function resetFilters() {
    currentFilter = { search: "", stream: "All", subCategory: "All", city: "All", type: "All" };
    const searchInput = document.getElementById("collegeSearch"); if (searchInput) searchInput.value = "";
    const streamButtons = document.querySelectorAll(".filter-chip-btn"); streamButtons.forEach(btn => { btn.classList.remove("active"); if (btn.dataset.stream === "All") btn.classList.add("active"); });
    const wrapper = document.getElementById("subChipsWrapper"); if (wrapper) { wrapper.innerHTML = ""; wrapper.style.display = "none"; }
    const citySelect = document.getElementById("filterCity"); if (citySelect) citySelect.value = "All";
    const typeSelect = document.getElementById("filterType"); if (typeSelect) typeSelect.value = "All";
    filterAndRender();
}

function filterByCity(cityName) {
    currentFilter.city = cityName;
    const citySelect = document.getElementById("filterCity"); if (citySelect) citySelect.value = cityName;
    const scrollTarget = document.getElementById("maharashtraCollegesListSection"); if (scrollTarget) scrollTarget.scrollIntoView({ behavior: "smooth" });
    filterAndRender();
}

function toggleCompare(collegeId, checkbox) {
    if (checkbox.checked) { if (selectedColleges.length >= 3) { checkbox.checked = false; showToast("You can only compare a maximum of 3 colleges side-by-side."); return; } selectedColleges.push(collegeId); } else { selectedColleges = selectedColleges.filter(id => id !== collegeId); }
    updateComparisonDrawer();
}

function updateComparisonDrawer() {
    if (!comparisonDrawer || !comparisonCountText) return;
    if (selectedColleges.length > 0) {
        comparisonDrawer.classList.add("visible");
        comparisonCountText.innerText = `${selectedColleges.length} College${selectedColleges.length > 1 ? "s" : ""} selected to compare`;
    } else { comparisonDrawer.classList.remove("visible"); }
}

function clearComparison() { selectedColleges = []; updateComparisonDrawer(); filterAndRender(); }

function showToast(message) {
    const toast = document.createElement("div");
    toast.className = "toast-msg";
    toast.innerHTML = `<i class="fa-solid fa-circle-info"></i> ${message}`;
    document.body.appendChild(toast);
    setTimeout(() => { toast.classList.add("show"); }, 100);
    setTimeout(() => { toast.classList.remove("show"); setTimeout(() => toast.remove(), 300); }, 3500);
}

function openComparisonModal() {
    if (selectedColleges.length === 0) return;
    const list = selectedColleges.map(id => maharashtraColleges.find(col => col.id === id));
    const modalContentHTML = `
        <div class="comp-modal-overlay" onclick="closeComparisonModal()">
            <div class="comp-modal-dialog" onclick="event.stopPropagation()">
                <button class="comp-modal-close" onclick="closeComparisonModal()"><i class="fa-solid fa-times"></i></button>
                <h2>College Comparison Matrix</h2>
                <p class="comp-subtitle">Comprehensive side-by-side analysis of your selected institutions.</p>
                <div class="comp-table-wrapper">
                    <table class="comp-matrix-table">
                        <thead>
                            <tr>
                                <th>Parameters</th>
                                ${list.map(col => `
                                    <th style="--border-color: ${col.color}">
                                        <div class="th-logo" style="background: ${col.color}10; color: ${col.color}">${col.logoText}</div>
                                        <div class="th-title">${col.name}</div>
                                        <button class="remove-col-btn" onclick="removeCompareFromModal('${col.id}')">Remove</button>
                                    </th>
                                `).join("")}
                            </tr>
                        </thead>
                        <tbody>
                            <tr><td><strong>State / NIRF Rank</strong></td>${list.map(col => `<td class="font-bold">${col.nirf}</td>`).join("")}</tr>
                            <tr><td><strong>Stream</strong></td>${list.map(col => `<td>${col.stream}</td>`).join("")}</tr>
                            <tr><td><strong>Institution Type</strong></td>${list.map(col => `<td><span class="tag-type">${col.type}</span></td>`).join("")}</tr>
                            <tr><td><strong>Median Annual Fees</strong></td>${list.map(col => `<td class="font-accent">${col.fee === 1500 ? "₹1,500" : "₹" + col.fee.toLocaleString("en-IN") + " /yr"}</td>`).join("")}</tr>
                            <tr><td><strong>Highest Package</strong></td>${list.map(col => `<td class="font-accent-green">${col.highestPackage}</td>`).join("")}</tr>
                            <tr><td><strong>Average Package</strong></td>${list.map(col => `<td class="font-bold">${col.avgPackage}</td>`).join("")}</tr>
                            <tr><td><strong>Accepted Exams</strong></td>${list.map(col => `<td>${col.exams.join(", ")}</td>`).join("")}</tr>
                            <tr><td><strong>Established Year</strong></td>${list.map(col => `<td>${col.established} (Age: ${2026 - col.established} years)</td>`).join("")}</tr>
                            <tr><td><strong>Admissions Guidance</strong></td>${list.map(col => `<td><button class="btn-fill-primary full-width" onclick="openRegModal('${col.name}'); closeComparisonModal();">Enquiry Now</button></td>`).join("")}</tr>
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    `;
    const comparisonModalContainer = document.createElement("div");
    comparisonModalContainer.id = "comparisonModalContainer";
    comparisonModalContainer.innerHTML = modalContentHTML;
    document.body.appendChild(comparisonModalContainer);
    document.body.style.overflow = "hidden";
}

function closeComparisonModal() {
    const container = document.getElementById("comparisonModalContainer");
    if (container) container.remove();
    document.body.style.overflow = "";
}

function removeCompareFromModal(collegeId) {
    selectedColleges = selectedColleges.filter(id => id !== collegeId);
    closeComparisonModal();
    updateComparisonDrawer();
    filterAndRender();
    if (selectedColleges.length > 0) openComparisonModal();
}

let cardsContainer, countElement, comparisonDrawer, comparisonCountText;

document.addEventListener("DOMContentLoaded", () => {
    cardsContainer = document.getElementById("maharashtraCardsContainer");
    countElement = document.getElementById("collegeCount");
    comparisonDrawer = document.getElementById("comparisonDrawer");
    comparisonCountText = document.getElementById("comparisonCountText");

    filterAndRender();

    const searchInput = document.getElementById("collegeSearch");
    if (searchInput) {
        searchInput.addEventListener("input", (e) => {
            currentFilter.search = e.target.value.toLowerCase().trim();
            filterAndRender();
        });
    }

    const streamButtons = document.querySelectorAll(".filter-chip-btn");
    streamButtons.forEach(btn => {
        btn.addEventListener("click", () => {
            streamButtons.forEach(b => b.classList.remove("active"));
            btn.classList.add("active");
            currentFilter.stream = btn.dataset.stream;
            currentFilter.subCategory = "All";
            renderSubCategories(btn.dataset.stream);
            filterAndRender();
        });
    });

    const citySelect = document.getElementById("filterCity");
    if (citySelect) {
        citySelect.addEventListener("change", (e) => {
            currentFilter.city = e.target.value;
            filterAndRender();
        });
    }

    const typeSelect = document.getElementById("filterType");
    if (typeSelect) {
        typeSelect.addEventListener("change", (e) => {
            currentFilter.type = e.target.value;
            filterAndRender();
        });
    }

    const faqQuestions = document.querySelectorAll(".faq-question");
    faqQuestions.forEach(q => {
        q.addEventListener("click", () => {
            const faqItem = q.parentElement;
            const isActive = faqItem.classList.contains("active");
            document.querySelectorAll(".faq-item").forEach(item => item.classList.remove("active"));
            if (!isActive) {
                faqItem.classList.add("active");
            }
        });
    });
});

function renderSubCategories(stream) {
    const wrapper = document.getElementById("subChipsWrapper");
    if (!wrapper) return;
    const list = subCategoriesByStream[stream] || [];
    if (list.length === 0) {
        wrapper.innerHTML = "";
        wrapper.style.display = "none";
        return;
    }
    wrapper.style.display = "flex";
    wrapper.innerHTML = list.map((sub, idx) => {
        const isActive = (idx === 0 && currentFilter.subCategory === "All") || (sub === currentFilter.subCategory) ? "active" : "";
        const dataSub = idx === 0 ? "All" : sub;
        return `<button class="sub-chip-btn ${isActive}" data-subcategory="${dataSub}">${sub}</button>`;
    }).join("");

    const subChips = wrapper.querySelectorAll(".sub-chip-btn");
    subChips.forEach(btn => {
        btn.addEventListener("click", () => {
            subChips.forEach(b => b.classList.remove("active"));
            btn.classList.add("active");
            currentFilter.subCategory = btn.dataset.subcategory;
            filterAndRender();
        });
    });
}

function filterAndRender() {
    if (!cardsContainer) return;
    const filtered = maharashtraColleges.filter(college => {
        const matchesSearch = college.name.toLowerCase().includes(currentFilter.search) ||
            college.shortName.toLowerCase().includes(currentFilter.search) ||
            college.city.toLowerCase().includes(currentFilter.search) ||
            college.exams.some(exam => exam.toLowerCase().includes(currentFilter.search));
        const matchesStream = currentFilter.stream === "All" || college.stream === currentFilter.stream;
        const matchesSubCategory = currentFilter.subCategory === "All" || college.subCategory === currentFilter.subCategory;
        const matchesCity = currentFilter.city === "All" || college.city === currentFilter.city;
        const matchesType = currentFilter.type === "All" || college.type === currentFilter.type;
        return matchesSearch && matchesStream && matchesSubCategory && matchesCity && matchesType;
    });

    if (countElement) {
        countElement.innerText = filtered.length;
    }

    if (filtered.length === 0) {
        cardsContainer.innerHTML = `
            <div class="empty-state">
                <i class="fa-solid fa-graduation-cap"></i>
                <h3>No Colleges Found</h3>
                <p>Try clearing your filters or refining your search parameters.</p>
                <button class="clear-filters-btn" onclick="resetFilters()">Reset Filters</button>
            </div>
        `;
        return;
    }

    cardsContainer.innerHTML = filtered.map(college => {
        const isChecked = selectedColleges.includes(college.id) ? "checked" : "";
        const formattedFee = college.fee < 10000 ? `₹${college.fee.toLocaleString("en-IN")}/yr` : `₹${(college.fee / 100000).toFixed(2)} Lakh /yr`;
        const examsList = college.exams.join(", ");
        return `
            <div class="college-card${college.highlight ? ' featured' : ''}" style="--accent-border: ${college.color}">
                <div class="card-glow"></div>
                <div class="card-inner-box">
                    ${college.highlight ? `<div class="featured-flag" style="background:${college.color};"><i class="fa-solid fa-star"></i> Top Pick</div>` : ''}
                    <span class="ribbon-ranking" style="background: ${college.color}15; color: ${college.color}">
                        <i class="fa-solid fa-award"></i> ${college.nirf}
                    </span>
                    <div class="card-header-row">
                        <div class="college-logo" style="background: ${college.color}12; color: ${college.color}">
                            <span>${college.logoText}</span>
                        </div>
                        <div class="college-title-meta">
                            <h3>${college.name}</h3>
                            <p class="loc-text">
                                <i class="fa-solid fa-location-dot"></i> ${college.city}, Maharashtra
                                <span class="tag-type">${college.type}</span>
                            </p>
                        </div>
                    </div>
                    <div class="badge-row">
                        <span class="pill-tag-glow" style="background: ${college.color}08; border-color: ${college.color}25; color: ${college.color}">
                            ${college.badge}
                        </span>
                        <span class="rating-badge">
                            <i class="fa-solid fa-star"></i> ${college.rating} <span>(${college.reviews} reviews)</span>
                        </span>
                    </div>
                    <p class="about-snippet">${college.about}</p>
                    <div class="stats-card-grid">
                        <div class="stat-box">
                            <span class="stat-lbl">Median Fee</span>
                            <span class="stat-val font-accent">${formattedFee}</span>
                        </div>
                        <div class="stat-box">
                            <span class="stat-lbl">Highest Placement</span>
                            <span class="stat-val font-accent-green">${college.highestPackage}</span>
                        </div>
                        <div class="stat-box">
                            <span class="stat-lbl">Average Placement</span>
                            <span class="stat-val">${college.avgPackage}</span>
                        </div>
                        <div class="stat-box">
                            <span class="stat-lbl">Accepted Exams</span>
                            <span class="stat-val font-small" title="${examsList}">${examsList}</span>
                        </div>
                    </div>
                    <div class="card-footer-actions">
                        <label class="compare-checkbox-container">
                            <input type="checkbox" onchange="toggleCompare('${college.id}', this)" ${isChecked}>
                            <span class="chk-checkmark"></span>
                            Compare College
                        </label>
                        <div class="btn-group-row">
                            <button class="btn-outline-primary" onclick="openRegModal('${college.name}')">Brochure</button>
                            <button class="btn-fill-primary" onclick="openRegModal('${college.name}')">Apply Now</button>
                        </div>
                    </div>
                </div>
            </div>
        `;
    }).join("");
}

function resetFilters() {
    currentFilter = {
        search: "",
        stream: "All",
        subCategory: "All",
        city: "All",
        type: "All"
    };
    const searchInput = document.getElementById("collegeSearch");
    if (searchInput) searchInput.value = "";
    const streamButtons = document.querySelectorAll(".filter-chip-btn");
    streamButtons.forEach(btn => {
        btn.classList.remove("active");
        if (btn.dataset.stream === "All") btn.classList.add("active");
    });
    const wrapper = document.getElementById("subChipsWrapper");
    if (wrapper) {
        wrapper.innerHTML = "";
        wrapper.style.display = "none";
    }
    const citySelect = document.getElementById("filterCity");
    if (citySelect) citySelect.value = "All";
    const typeSelect = document.getElementById("filterType");
    if (typeSelect) typeSelect.value = "All";
    filterAndRender();
}

function filterByCity(cityName) {
    currentFilter.city = cityName;
    const citySelect = document.getElementById("filterCity");
    if (citySelect) {
        citySelect.value = cityName;
    }
    const scrollTarget = document.getElementById("maharashtraCollegesListSection");
    if (scrollTarget) {
        scrollTarget.scrollIntoView({ behavior: "smooth" });
    }
    filterAndRender();
}

function toggleCompare(collegeId, checkbox) {
    if (checkbox.checked) {
        if (selectedColleges.length >= 3) {
            checkbox.checked = false;
            showToast("You can only compare a maximum of 3 colleges side-by-side.");
            return;
        }
        selectedColleges.push(collegeId);
    } else {
        selectedColleges = selectedColleges.filter(id => id !== collegeId);
    }
    updateComparisonDrawer();
}

function updateComparisonDrawer() {
    if (!comparisonDrawer || !comparisonCountText) return;
    if (selectedColleges.length > 0) {
        comparisonDrawer.classList.add("visible");
        comparisonCountText.innerText = `${selectedColleges.length} College${selectedColleges.length > 1 ? "s" : ""} selected to compare`;
    } else {
        comparisonDrawer.classList.remove("visible");
    }
}

function clearComparison() {
    selectedColleges = [];
    updateComparisonDrawer();
    filterAndRender();
}

function showToast(message) {
    const toast = document.createElement("div");
    toast.className = "toast-msg";
    toast.innerHTML = `<i class="fa-solid fa-circle-info"></i> ${message}`;
    document.body.appendChild(toast);
    setTimeout(() => {
        toast.classList.add("show");
    }, 100);
    setTimeout(() => {
        toast.classList.remove("show");
        setTimeout(() => toast.remove(), 300);
    }, 3500);
}

function openComparisonModal() {
    if (selectedColleges.length === 0) return;
    const list = selectedColleges.map(id => maharashtraColleges.find(col => col.id === id));
    const modalContentHTML = `
        <div class="comp-modal-overlay" onclick="closeComparisonModal()">
            <div class="comp-modal-dialog" onclick="event.stopPropagation()">
                <button class="comp-modal-close" onclick="closeComparisonModal()">
                     <i class="fa-solid fa-times"></i>
                </button>
                <h2>College Comparison Matrix</h2>
                <p class="comp-subtitle">Comprehensive side-by-side analysis of your selected institutions.</p>
                <div class="comp-table-wrapper">
                    <table class="comp-matrix-table">
                        <thead>
                            <tr>
                                <th>Parameters</th>
                                ${list.map(col => `
                                    <th style="--border-color: ${col.color}">
                                        <div class="th-logo" style="background: ${col.color}10; color: ${col.color}">
                                            ${col.logoText}
                                        </div>
                                        <div class="th-title">${col.name}</div>
                                        <button class="remove-col-btn" onclick="removeCompareFromModal('${col.id}')">
                                            Remove
                                        </button>
                                    </th>
                                `).join("")}
                            </tr>
                        </thead>
                        <tbody>
                            <tr>
                                <td><strong>State / NIRF Rank</strong></td>
                                ${list.map(col => `<td class="font-bold">${col.nirf}</td>`).join("")}
                            </tr>
                            <tr>
                                <td><strong>Stream</strong></td>
                                ${list.map(col => `<td>${col.stream}</td>`).join("")}
                            </tr>
                            <tr>
                                <td><strong>Institution Type</strong></td>
                                ${list.map(col => `<td><span class="tag-type">${col.type}</span></td>`).join("")}
                            </tr>
                            <tr>
                                <td><strong>Median Annual Fees</strong></td>
                                ${list.map(col => `<td class="font-accent">${col.fee < 10000 ? `₹${col.fee.toLocaleString("en-IN")}` : `₹${col.fee.toLocaleString("en-IN")} /yr`}</td>`).join("")}
                            </tr>
                            <tr>
                                <td><strong>Highest Package</strong></td>
                                ${list.map(col => `<td class="font-accent-green">${col.highestPackage}</td>`).join("")}
                            </tr>
                            <tr>
                                <td><strong>Average Package</strong></td>
                                ${list.map(col => `<td class="font-bold">${col.avgPackage}</td>`).join("")}
                            </tr>
                            <tr>
                                <td><strong>Accepted Exams</strong></td>
                                ${list.map(col => `<td>${col.exams.join(", ")}</td>`).join("")}
                            </tr>
                            <tr>
                                <td><strong>Established Year</strong></td>
                                ${list.map(col => `<td>${col.established} (Age: ${2026 - col.established} years)</td>`).join("")}
                            </tr>
                            <tr>
                                <td><strong>Admissions Guidance</strong></td>
                                ${list.map(col => `
                                    <td>
                                        <button class="btn-fill-primary full-width" onclick="openRegModal('${col.name}'); closeComparisonModal();">
                                            Enquiry Now
                                        </button>
                                    </td>
                                `).join("")}
                            </tr>
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    `;
    const comparisonModalContainer = document.createElement("div");
    comparisonModalContainer.id = "comparisonModalContainer";
    comparisonModalContainer.innerHTML = modalContentHTML;
    document.body.appendChild(comparisonModalContainer);
    document.body.style.overflow = "hidden";
}

function closeComparisonModal() {
    const container = document.getElementById("comparisonModalContainer");
    if (container) {
        container.remove();
    }
    document.body.style.overflow = "";
}

function removeCompareFromModal(collegeId) {
    selectedColleges = selectedColleges.filter(id => id !== collegeId);
    closeComparisonModal();
    updateComparisonDrawer();
    filterAndRender();
    if (selectedColleges.length > 0) {
        openComparisonModal();
    }
}

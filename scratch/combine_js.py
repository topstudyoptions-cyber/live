# Helper script to combine colleges dataset and logic into gujarat-colleges.js
import os

dataset_path = "C:/Users/DELL/.gemini/antigravity-ide/brain/0a2f4695-5dd3-4afd-87c8-03385ae4af8f/scratch/colleges_dataset.js"
target_path = "c:/Users/DELL/Desktop/college/gujarat-colleges.js"

# Read dataset code
with open(dataset_path, "r", encoding="utf-8") as f:
    dataset_code = f.read()

# Add logic code
logic_code = """
// Stream-specific subcategories lookup
const subCategoriesByStream = {
    "All": [],
    "Engineering": ["All Engineering", "CSE", "IT", "ECE", "Mechanical", "Civil", "Chemical"],
    "Management": ["All Management", "MBA", "BBA", "Finance", "Marketing", "HR"],
    "Medical": ["All Medical", "MBBS", "BDS", "BAMS", "Pharmacy"],
    "Science": ["All Sciences", "Computer Science", "Physics", "Chemistry", "Biotechnology"],
    "Design": ["All Design", "Fashion Design", "Product Design", "Graphic Design"],
    "Law": ["All Law", "BALLB", "BBALLB", "LLB", "LLM"]
};

// Interactive Page State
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
    cardsContainer = document.getElementById("gujaratCardsContainer");
    countElement = document.getElementById("collegeCount");
    comparisonDrawer = document.getElementById("comparisonDrawer");
    comparisonCountText = document.getElementById("comparisonCountText");
    btnCompareNow = document.getElementById("btnCompareNow");

    // Initialize display
    filterAndRender();

    // Event Listeners for Filters
    const searchInput = document.getElementById("collegeSearch");
    if (searchInput) {
        searchInput.addEventListener("input", (e) => {
            currentFilter.search = e.target.value.toLowerCase().trim();
            filterAndRender();
        });
    }

    // Stream buttons
    const streamButtons = document.querySelectorAll(".filter-chip-btn");
    streamButtons.forEach(btn => {
        btn.addEventListener("click", () => {
            streamButtons.forEach(b => b.classList.remove("active"));
            btn.classList.add("active");
            currentFilter.stream = btn.dataset.stream;
            currentFilter.subCategory = "All"; // Reset subcategory
            renderSubCategories(btn.dataset.stream); // Render secondary chips
            filterAndRender();
        });
    });

    // Dropdown Filters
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

    // FAQ Accordions
    const faqQuestions = document.querySelectorAll(".faq-question");
    faqQuestions.forEach(q => {
        q.addEventListener("click", () => {
            const faqItem = q.parentElement;
            const isActive = faqItem.classList.contains("active");

            // Close all
            document.querySelectorAll(".faq-item").forEach(item => item.classList.remove("active"));

            // Toggle current
            if (!isActive) {
                faqItem.classList.add("active");
            }
        });
    });
});

// Helper to render subcategory chips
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
        const isActive = (idx === 0 && currentFilter.subCategory === "All") || 
                         (sub === currentFilter.subCategory) ? "active" : "";
        
        // Strip out "All XYZ" prefix for standard match
        const dataSub = idx === 0 ? "All" : sub;

        return `<button class="sub-chip-btn ${isActive}" data-subcategory="${dataSub}">${sub}</button>`;
    }).join("");

    // Attach event listeners to sub-chips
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

// Render Function
function filterAndRender() {
    if (!cardsContainer) return;

    // Filter Logic
    const filtered = gujaratColleges.filter(college => {
        // Search Filter
        const matchesSearch = college.name.toLowerCase().includes(currentFilter.search) ||
            college.shortName.toLowerCase().includes(currentFilter.search) ||
            college.city.toLowerCase().includes(currentFilter.search) ||
            college.exams.some(exam => exam.toLowerCase().includes(currentFilter.search));

        // Stream Filter
        const matchesStream = currentFilter.stream === "All" || college.stream === currentFilter.stream;

        // Subcategory Filter
        const matchesSubCategory = currentFilter.subCategory === "All" || college.subCategory === currentFilter.subCategory;

        // City Filter
        const matchesCity = currentFilter.city === "All" || college.city === currentFilter.city;

        // Type Filter
        const matchesType = currentFilter.type === "All" || college.type === currentFilter.type;

        return matchesSearch && matchesStream && matchesSubCategory && matchesCity && matchesType;
    });

    // Update count indicator
    if (countElement) {
        countElement.innerText = filtered.length;
    }

    // Render Cards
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
                                <i class="fa-solid fa-location-dot"></i> ${college.city}, Gujarat 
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

// Reset Filters
function resetFilters() {
    currentFilter = {
        search: "",
        stream: "All",
        subCategory: "All",
        city: "All",
        type: "All"
    };

    // Reset Search input
    const searchInput = document.getElementById("collegeSearch");
    if (searchInput) searchInput.value = "";

    // Reset Stream chips
    const streamButtons = document.querySelectorAll(".filter-chip-btn");
    streamButtons.forEach(btn => {
        btn.classList.remove("active");
        if (btn.dataset.stream === "All") btn.classList.add("active");
    });

    // Reset subcategories chips
    const wrapper = document.getElementById("subChipsWrapper");
    if (wrapper) {
        wrapper.innerHTML = "";
        wrapper.style.display = "none";
    }

    // Reset selects
    const citySelect = document.getElementById("filterCity");
    if (citySelect) citySelect.value = "All";

    const typeSelect = document.getElementById("filterType");
    if (typeSelect) typeSelect.value = "All";

    filterAndRender();
}

// Filter by specific city (from City Guide Section)
function filterByCity(cityName) {
    currentFilter.city = cityName;

    const citySelect = document.getElementById("filterCity");
    if (citySelect) {
        citySelect.value = cityName;
    }

    // Scroll to filters smoothly
    const scrollTarget = document.getElementById("gujaratCollegesListSection");
    if (scrollTarget) {
        scrollTarget.scrollIntoView({ behavior: "smooth" });
    }

    filterAndRender();
}

// Toggle Compare Function
function toggleCompare(collegeId, checkbox) {
    if (checkbox.checked) {
        if (selectedColleges.length >= 3) {
            // Uncheck checkbox and alert user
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

// Update Comparison Drawer Visibility
function updateComparisonDrawer() {
    if (!comparisonDrawer || !comparisonCountText) return;

    if (selectedColleges.length > 0) {
        comparisonDrawer.classList.add("visible");
        comparisonCountText.innerText = `${selectedColleges.length} College${selectedColleges.length > 1 ? "s" : ""} selected to compare`;
    } else {
        comparisonDrawer.classList.remove("visible");
    }
}

// Clear selected colleges
function clearComparison() {
    selectedColleges = [];
    updateComparisonDrawer();
    filterAndRender(); // Re-render to uncheck boxes
}

// Show Toast Alert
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

// Open Comparison Modal
function openComparisonModal() {
    if (selectedColleges.length === 0) return;

    const list = selectedColleges.map(id => gujaratColleges.find(col => col.id === id));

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
                                ${list.map(col => `<td class="font-accent">${col.fee === 1500 ? "₹1,500" : "₹" + col.fee.toLocaleString("en-IN") + " /yr"}</td>`).join("")}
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

    // Add open body state to disable background scroll
    document.body.style.overflow = "hidden";
}

// Close Comparison Modal
function closeComparisonModal() {
    const container = document.getElementById("comparisonModalContainer");
    if (container) {
        container.remove();
    }
    document.body.style.overflow = "";
}

// Remove from Compare inside the modal
function removeCompareFromModal(collegeId) {
    selectedColleges = selectedColleges.filter(id => id !== collegeId);

    closeComparisonModal();
    updateComparisonDrawer();
    filterAndRender();

    // Re-open comparison modal if still elements left
    if (selectedColleges.length > 0) {
        openComparisonModal();
    }
}
"""

with open(target_path, "w", encoding="utf-8") as f:
    f.write(dataset_code)
    f.write("\n")
    f.write(logic_code)

print("gujarat-colleges.js successfully generated!")

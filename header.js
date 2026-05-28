class CollegeHeader extends HTMLElement {
    connectedCallback() {
        const isArticlePage = window.location.pathname.replace(/\\/g, '/').includes('/article/Articles/');
        const rootPrefix = isArticlePage ? '../../' : '';
        const articlePrefix = isArticlePage ? '' : 'article/Articles/';

        this.innerHTML = `
<nav class="navbar">
    <div class="nav-container">
    <div class="logo">
        <a href="${rootPrefix}index.html"><img src="${rootPrefix}logor.png" alt="TopStudyOptions Logo" class="logo-img"></a>
    </div>
    
    <!-- Mobile Toggle Button -->
    <button class="nav-toggle">
        <i class="fa-solid fa-bars"></i>
    </button>

       <ul class="nav-links">
    <li class="has-mega-menu">
        <a href="${rootPrefix}engneering.html?category=All">Colleges <i class="fa-solid fa-chevron-down arrow"></i></a>
        <div class="mega-menu">
            <div class="mega-container">
                <div class="mega-sidebar">
                    <a href="${rootPrefix}gujarat-colleges.html" class="sidebar-item active" data-category="top-colleges">
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" class="sidebar-svg" style="margin-right: 12px; display: inline-flex; align-items: center; justify-content: center; transition: all 0.3s ease;">
                            <circle cx="12" cy="8" r="7"></circle>
                            <polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88"></polyline>
                        </svg>
                        Top Colleges
                    </a>
                    <a href="${rootPrefix}engneering.html?category=Engineering" class="sidebar-item" data-category="eng"><i class="fa-solid fa-gears"></i> Engineering</a>
                    <a href="${rootPrefix}engneering.html?category=Management" class="sidebar-item" data-category="mng"><i class="fa-solid fa-briefcase"></i> Management</a>
                    <a href="${rootPrefix}engneering.html?category=Medical" class="sidebar-item" data-category="med"><i class="fa-solid fa-stethoscope"></i> Medical</a>
                    <a href="${rootPrefix}engneering.html?category=Science" class="sidebar-item" data-category="sci"><i class="fa-solid fa-flask"></i> Sciences</a>
                    <a href="${rootPrefix}engneering.html?category=All" class="sidebar-item view-all-btn" data-category="all"><i class="fa-solid fa-list"></i> View All Categories</a>
                </div>
                <div class="mega-content-wrapper" id="megaContent">
                    <div class="mega-col animate-content">
                        <div class="col-header"><h3>Top Colleges (States)</h3></div>
                        <ul>
                            <li><a href="${rootPrefix}gujarat-colleges.html" style="color: #ff7a00 !important; font-weight: 800; border: 1.5px solid rgba(255, 122, 0, 0.25); background: rgba(255, 122, 0, 0.04);"><i class="fa-solid fa-star" style="color: #ff7a00; margin-right: 4px;"></i> Gujarat <span style="background:#ff7a00; color:white; font-size:8px; padding:2px 5px; margin-left:4px; border-radius:4px; font-weight:900; text-transform:uppercase; vertical-align:middle; display:inline-block;">Highlight</span><p style="color: #ff7a00; font-weight: 500;">IIT, IIM, DA-IICT & Cutoffs</p></a></li>
                            <li><a href="${rootPrefix}maharashtra-colleges.html" style="color: #ff7a00 !important; font-weight: 800; border: 1.5px solid rgba(255, 122, 0, 0.25); background: rgba(255, 122, 0, 0.04);"><i class="fa-solid fa-star" style="color: #ff7a00; margin-right: 4px;"></i> Maharashtra <span style="background:#ff7a00; color:white; font-size:8px; padding:2px 5px; margin-left:4px; border-radius:4px; font-weight:900; text-transform:uppercase; vertical-align:middle; display:inline-block;">Highlight</span><p style="color: #ff7a00; font-weight: 500;">Pune, Mumbai, Nagpur</p></a></li>
                            <li><a href="${rootPrefix}engneering.html?category=Engineering&state=Delhi">Delhi NCR <p>Top Central Universities</p></a></li>
                            <li><a href="${rootPrefix}engneering.html?category=Engineering&state=Karnataka">Karnataka <p>Bangalore IT Hub Colleges</p></a></li>
                        </ul>
                    </div>
                    <div class="mega-col animate-content">
                        <div class="col-header"><h3>Top Colleges (States - Cont.)</h3></div>
                        <ul>
                            <li><a href="${rootPrefix}engneering.html?category=Engineering&state=Tamil%20Nadu">Tamil Nadu <p>Chennai & Vellore Colleges</p></a></li>
                            <li><a href="${rootPrefix}engneering.html?category=Engineering&state=Uttar%20Pradesh">Uttar Pradesh <p>Noida & Lucknow Hubs</p></a></li>
                            <li><a href="${rootPrefix}engneering.html?category=Engineering&state=Telangana">Telangana <p>Hyderabad Tech Colleges</p></a></li>
                            <li><a href="${rootPrefix}engneering.html?category=Engineering&state=Andhra%20Pradesh">Andhra Pradesh <p>Vijayawada & Vizag Hubs</p></a></li>
                        </ul>
                    </div>
                    <div class="mega-col animate-content">
                        <div class="col-header"><h3>Top Colleges (States - Cont.)</h3></div>
                        <ul>
                            <li><a href="${rootPrefix}engneering.html?category=Engineering&state=West%20Bengal">West Bengal <p>Kolkata Institutes</p></a></li>
                            <li><a href="${rootPrefix}engneering.html?category=Engineering&state=Madhya%20Pradesh">Madhya Pradesh <p>Indore & Bhopal Colleges</p></a></li>
                            <li><a href="${rootPrefix}engneering.html?category=Engineering&state=Rajasthan">Rajasthan <p>BITS Pilani & Jaipur Universities</p></a></li>
                            <li><a href="${rootPrefix}engneering.html?category=Engineering&state=Punjab">Punjab & Haryana <p>Chandigarh Region</p></a></li>
                        </ul>
                    </div>
                </div>
            </div>
        </div>
    </li>

    <li class="has-mega-menu">
        <a href="${rootPrefix}engneering.html?category=All">Courses <i class="fa-solid fa-chevron-down arrow"></i></a>
        <div class="mega-menu">
            <div class="mega-container">
                <div class="mega-sidebar">
                    <div class="sidebar-item active" data-category="ug"><i class="fa-solid fa-graduation-cap"></i> <a href="${rootPrefix}engneering.html?category=Engineering&degree=B.Tech" class="mega-link">UG Courses</a></div>
                    <div class="sidebar-item" data-category="pg"><i class="fa-solid fa-user-graduate"></i> <a href="${rootPrefix}engneering.html?category=Management&degree=Management" class="mega-link">PG Courses</a></div>
                    <div class="sidebar-item" data-category="dip"><i class="fa-solid fa-certificate"></i> <a href="${rootPrefix}engneering.html?category=Engineering&degree=B.Tech" class="mega-link">Diploma</a></div>
                    <div class="sidebar-item" data-category="pro"><i class="fa-solid fa-star"></i> <a href="${rootPrefix}engneering.html?category=All&type=Private" class="mega-link">Professional</a></div>
                </div>
                <div class="mega-content-wrapper">
                    <div class="mega-col animate-content">
                        <div class="col-header"><h3>Popular UG Courses</h3></div>
                        <ul>
                            <li><a href="${rootPrefix}engneering.html?category=Engineering&degree=B.Tech">B.Tech / B.E. <p>Top engineering colleges</p></a></li>
                            <li><a href="${rootPrefix}engneering.html?category=All&degree=BBA">BBA <p>Business, finance & analytics</p></a></li>
                            <li><a href="${rootPrefix}engneering.html?category=All&degree=B.Des">B.Des <p>Design, UI/UX & product design</p></a></li>
                            <li><a href="${rootPrefix}engneering.html?category=All&degree=LLB">LL.B / B.A. LL.B <p>Law programs with strong placements</p></a></li>
                        </ul>
                    </div>
                    <div class="mega-col animate-content">
                        <div class="col-header"><h3>Popular PG Programs</h3></div>
                        <ul>
                            <li><a href="${rootPrefix}engneering.html?category=Management">MBA / PGDM <p>Business school leaders</p></a></li>
                            <li><a href="${rootPrefix}engneering.html?category=Science">M.Sc / MCA <p>Research & advanced computing</p></a></li>
                            <li><a href="${rootPrefix}engneering.html?category=Medical">M.Pharm / M.Sc Nursing <p>Healthcare and pharma careers</p></a></li>
                            <li><a href="${rootPrefix}engneering.html?category=All&type=Private">M.Des <p>Creative design & innovation</p></a></li>
                        </ul>
                    </div>
                </div>
            </div>
        </div>
    </li>

    <li class="has-mega-menu articles-menu">
        <a href="${rootPrefix}nios-exam (1).html">NIOS <i class="fa-solid fa-chevron-down arrow"></i></a>
        <div class="mega-menu">
            <div class="mega-container">
                <div class="mega-content-wrapper">
                    <div class="mega-col">
                        <ul>
                            <li><a href="${rootPrefix}nios-exam (1).html#nios-10th"><i class="fa-solid fa-graduation-cap"></i> NIOS 10th (Secondary) <p>Flexible learning & Board registration</p></a></li>
                            <li><a href="${rootPrefix}nios-exam (1).html#nios-12th"><i class="fa-solid fa-user-graduate"></i> NIOS 12th (Senior Secondary) <p>Academic stream selection support</p></a></li>
                            <li><a href="${rootPrefix}nios-exam (1).html#nios-validity"><i class="fa-solid fa-certificate"></i> Recognition & Validity <p>AIU & government approved board</p></a></li>
                            <li><a href="${rootPrefix}nios-exam (1).html" class="view-all"><i class="fa-solid fa-arrow-right"></i> Explore NIOS Board</a></li>
                        </ul>
                    </div>
                </div>
            </div>
        </div>
    </li>

  <li class="has-mega-menu">
    <a href="${rootPrefix}career.html">Careers <i class="fa-solid fa-chevron-down arrow"></i></a>
    <div class="mega-menu">
        <div class="mega-container">
            <div class="mega-sidebar">
                <div class="sidebar-item active" data-category="it"><i class="fa-solid fa-laptop-code"></i> <a href="${rootPrefix}career.html" style="color:inherit;text-decoration:none;">IT & Software</a></div>
                <div class="sidebar-item" data-category="gov"><i class="fa-solid fa-building-columns"></i> <a href="${rootPrefix}career.html" style="color:inherit;text-decoration:none;">Government Jobs</a></div>
                <div class="sidebar-item" data-category="bus"><i class="fa-solid fa-chart-line"></i> <a href="${rootPrefix}career.html" style="color:inherit;text-decoration:none;">Business & Finance</a></div>
                <div class="sidebar-item" data-category="creative"><i class="fa-solid fa-pen-nib"></i> <a href="${rootPrefix}career.html" style="color:inherit;text-decoration:none;">Creative Arts</a></div>
                <div class="sidebar-item" data-category="health"><i class="fa-solid fa-heart-pulse"></i> <a href="${rootPrefix}career.html" style="color:inherit;text-decoration:none;">Healthcare</a></div>
            </div>
            <div class="mega-content-wrapper">
                <div class="mega-col animate-content">
                    <div class="col-header"><h3>Business & Finance Careers</h3></div>
                    <ul>
                        <li><a href="${rootPrefix}career.html">Banking & Finance <p>Investment, auditing & analytics</p></a></li>
                        <li><a href="${rootPrefix}career.html">Sales & Marketing <p>Digital marketing & brand strategy</p></a></li>
                        <li><a href="${rootPrefix}career.html">Business Analytics <p>Data-driven decision making</p></a></li>
                    </ul>
                </div>
                <div class="mega-col animate-content">
                    <div class="col-header"><h3>Creative Arts Careers</h3></div>
                    <ul>
                        <li><a href="${rootPrefix}career.html">Design & Animation <p>UI/UX, motion graphics & branding</p></a></li>
                        <li><a href="${rootPrefix}career.html">Content Creation <p>Writing, storytelling & media</p></a></li>
                        <li><a href="${rootPrefix}career.html">Creative Entrepreneurship <p>Ad agencies & startups</p></a></li>
                    </ul>
                </div>
                <div class="mega-col animate-content">
                    <div class="col-header"><h3>Healthcare Careers</h3></div>
                    <ul>
                        <li><a href="${rootPrefix}career.html">Nursing & Allied Health <p>Clinical care and diagnostics</p></a></li>
                        <li><a href="${rootPrefix}career.html">Pharmacy & Research <p>Medicine, biotech & pharma</p></a></li>
                        <li><a href="${rootPrefix}career.html">Medical Administration <p>Hospital management roles</p></a></li>
                    </ul>
                </div>
            <div class="mega-col animate-content">
                    <div class="col-header"><h3>IT & Software Careers</h3></div>
                    <ul>
                        <li><a href="${rootPrefix}career.html">Software Developer <p>Web, mobile & cloud engineering</p></a></li>
                        <li><a href="${rootPrefix}career.html">Data Science <p>AI, ML, analytics & big data</p></a></li>
                        <li><a href="${rootPrefix}career.html">Cybersecurity <p>Information security careers</p></a></li>
                    </ul>
                </div>
                <div class="mega-col animate-content">
                    <div class="col-header"><h3>Government Job Pathways</h3></div>
                    <ul>
                        <li><a href="${rootPrefix}career.html">UPSC / State PSC <p>Civil services & admin roles</p></a></li>
                        <li><a href="${rootPrefix}career.html">Banking Exams <p>PO, Clerk & specialist officer</p></a></li>
                        <li><a href="${rootPrefix}career.html">Railway & Defense <p>Stable central government jobs</p></a></li>
                    </ul>
                </div>
            </div>
        </div>
    </div>
</li>

  <li class="has-mega-menu articles-menu">
    <a href="${articlePrefix}articles.html">Articles <i class="fa-solid fa-chevron-down arrow"></i></a>
    <div class="mega-menu">
        <div class="mega-container">
            <div class="mega-content-wrapper">
                <div class="mega-col">
                    <ul>
                        <li><a href="${articlePrefix}best-engineering-colleges.html"><i class="fa-solid fa-building"></i> Best Engineering Colleges <p>Top ranked institutions</p></a></li>
                        <li><a href="${articlePrefix}top-mba-placements.html"><i class="fa-solid fa-chart-line"></i> Top MBA Colleges with Highest Placement <p>Best ROI programs</p></a></li>
                        <li><a href="${articlePrefix}best-career-options-after-12-th.html"><i class="fa-solid fa-compass"></i> Best Career Options After 12th <p>Explore your path</p></a></li>
                        <li><a href="${articlePrefix}articles.html" class="view-all"><i class="fa-solid fa-arrow-right"></i> Show More</a></li>
                    </ul>
                </div>
            </div>
        </div>
    </div>
  </li>

  <li class="has-mega-menu">
    <a href="${rootPrefix}update.html">Updates <i class="fa-solid fa-chevron-down arrow"></i></a>
    <div class="mega-menu no-sidebar">
        <div class="mega-container">
            <div class="mega-content-wrapper full-width-updates">
                <div class="mega-col animate-content">
                    <div class="col-header"><h3>Latest Updates</h3></div>
                    <ul>
                        <li><a href="${rootPrefix}update.html">Admission Alerts <p>Latest college cutoffs and counselling news</p></a></li>
                        <li><a href="${rootPrefix}update.html">Exam Dates <p>Important deadlines for JEE, CAT, NEET and more</p></a></li>
                        <li><a href="${rootPrefix}update.html">Policy Changes <p>Updates on state and national education rules</p></a></li>
                    </ul>
                </div>
                <div class="mega-col animate-content">
                    <div class="col-header"><h3>Campus News</h3></div>
                    <ul>
                        <li><a href="${rootPrefix}update.html">New Programs <p>Fresh courses launched by top institutes</p></a></li>
                        <li><a href="${rootPrefix}update.html">Scholarships <p>Latest financial aid and merit awards</p></a></li>
                        <li><a href="${rootPrefix}update.html">Placement Reports <p>Recent campus recruitment highlights</p></a></li>
                    </ul>
                </div>
            </div>
        </div>
    </div>
</li>


<li class="nav-item more-wrapper">
  <a href="${rootPrefix}about.html">More <i class="fa-solid fa-chevron-down"></i></a>

  <div class="more-dropdown">
    <div class="more-container">

      <div class="more-item">
        <a href="${rootPrefix}about.html">
          <h4>About Us</h4>
          <p>Know more about our platform</p>
        </a>
      </div>

      <div class="more-item">
        <a href="${rootPrefix}contact.html">
          <h4>Contact Us</h4>
          <p>Reach out for help & support</p>
        </a>
      </div>

    </div>
  </div>
</li>
</ul>
        <div class="nav-actions">
            <button class="btn-finder" onclick="location.href='${rootPrefix}engneering.html?category=All'">
                <svg class="nav-search-svg" xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
                    <circle cx="11" cy="11" r="8"></circle>
                    <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
                </svg>
                College Finder
            </button>
            <button class="btn-expert" onclick="location.href='${rootPrefix}contact.html'">Talk to Expert</button>
        </div>
    </div>
</nav>
        `;

        // Dynamic content templates for different categories inside the Colleges mega menu
        const templates = {
            "top-colleges": `
                <div class="mega-col animate-content">
                    <div class="col-header"><h3>Top Colleges (States)</h3></div>
                    <ul>
                        <li><a href="${rootPrefix}gujarat-colleges.html" style="color: #ff7a00 !important; font-weight: 800; border: 1.5px solid rgba(255, 122, 0, 0.25); background: rgba(255, 122, 0, 0.04);"><i class="fa-solid fa-star" style="color: #ff7a00; margin-right: 4px;"></i> Gujarat <span style="background:#ff7a00; color:white; font-size:8px; padding:2px 5px; margin-left:4px; border-radius:4px; font-weight:900; text-transform:uppercase; vertical-align:middle; display:inline-block;">Highlight</span><p style="color: #ff7a00; font-weight: 500;">IIT, IIM, DA-IICT & Cutoffs</p></a></li>
                        <li><a href="${rootPrefix}maharashtra-colleges.html" style="color: #ff7a00 !important; font-weight: 800; border: 1.5px solid rgba(255, 122, 0, 0.25); background: rgba(255, 122, 0, 0.04);"><i class="fa-solid fa-star" style="color: #ff7a00; margin-right: 4px;"></i> Maharashtra <span style="background:#ff7a00; color:white; font-size:8px; padding:2px 5px; margin-left:4px; border-radius:4px; font-weight:900; text-transform:uppercase; vertical-align:middle; display:inline-block;">Highlight</span><p style="color: #ff7a00; font-weight: 500;">Pune, Mumbai, Nagpur</p></a></li>
                        <li><a href="${rootPrefix}engneering.html?category=Engineering&state=Delhi">Delhi NCR <p>Top Central Universities</p></a></li>
                        <li><a href="${rootPrefix}engneering.html?category=Engineering&state=Karnataka">Karnataka <p>Bangalore IT Hub Colleges</p></a></li>
                    </ul>
                </div>
                <div class="mega-col animate-content">
                    <div class="col-header"><h3>Top Colleges (States - Cont.)</h3></div>
                    <ul>
                        <li><a href="${rootPrefix}engneering.html?category=Engineering&state=Tamil%20Nadu">Tamil Nadu <p>Chennai & Vellore Colleges</p></a></li>
                        <li><a href="${rootPrefix}engneering.html?category=Engineering&state=Uttar%20Pradesh">Uttar Pradesh <p>Noida & Lucknow Hubs</p></a></li>
                        <li><a href="${rootPrefix}engneering.html?category=Engineering&state=Telangana">Telangana <p>Hyderabad Tech Colleges</p></a></li>
                        <li><a href="${rootPrefix}engneering.html?category=Engineering&state=Andhra%20Pradesh">Andhra Pradesh <p>Vijayawada & Vizag Hubs</p></a></li>
                    </ul>
                </div>
                <div class="mega-col animate-content">
                    <div class="col-header"><h3>Top Colleges (States - Cont.)</h3></div>
                    <ul>
                        <li><a href="${rootPrefix}engneering.html?category=Engineering&state=West%20Bengal">West Bengal <p>Kolkata Institutes</p></a></li>
                        <li><a href="${rootPrefix}engneering.html?category=Engineering&state=Madhya%20Pradesh">Madhya Pradesh <p>Indore & Bhopal Colleges</p></a></li>
                        <li><a href="${rootPrefix}engneering.html?category=Engineering&state=Rajasthan">Rajasthan <p>BITS Pilani & Jaipur Universities</p></a></li>
                        <li><a href="${rootPrefix}engneering.html?category=Engineering&state=Punjab">Punjab & Haryana <p>Chandigarh Region</p></a></li>
                    </ul>
                </div>
            `,
            "eng": `
                <div class="mega-col animate-content">
                    <div class="col-header"><h3>Engineering Specializations</h3></div>
                    <ul>
                        <li><a href="${rootPrefix}engneering.html?category=Engineering&specialization=CSE">Computer Science <p>AI, ML & Data Science</p></a></li>
                        <li><a href="${rootPrefix}engneering.html?category=Engineering&specialization=ECE">Electronics & Comm. <p>EV Tech & VLSI Design</p></a></li>
                        <li><a href="${rootPrefix}engneering.html?category=Engineering&specialization=Mechanical">Mechanical Eng. <p>Robotics & Auto Systems</p></a></li>
                        <li><a href="${rootPrefix}engneering.html?category=Engineering&specialization=Civil">Civil Engineering <p>Smart Cities & Infra</p></a></li>
                    </ul>
                </div>
                <div class="mega-col animate-content">
                    <div class="col-header"><h3>Top Engineering Colleges</h3></div>
                    <ul>
                        <li><a href="${rootPrefix}gujarat-colleges.html?stream=Engineering">IIT Gandhinagar <p>NIRF Rank #18</p></a></li>
                        <li><a href="${rootPrefix}gujarat-colleges.html?stream=Engineering">SVNIT Surat <p>Top Government NIT</p></a></li>
                        <li><a href="${rootPrefix}gujarat-colleges.html?stream=Engineering">DA-IICT Gandhinagar <p>Best for ICT & Software</p></a></li>
                        <li><a href="${rootPrefix}gujarat-colleges.html?stream=Engineering">Nirma University <p>Top Private University</p></a></li>
                    </ul>
                </div>
                <div class="mega-col animate-content">
                    <div class="col-header"><h3>Accepted Exams</h3></div>
                    <ul>
                        <li><a href="${rootPrefix}engneering.html?category=Engineering">JEE Main <p>National engineering test</p></a></li>
                        <li><a href="${rootPrefix}engneering.html?category=Engineering">JEE Advanced <p>IIT admissions entrance</p></a></li>
                        <li><a href="${rootPrefix}gujarat-colleges.html">GUJCET <p>Gujarat state admissions</p></a></li>
                        <li><a href="${rootPrefix}engneering.html?category=Engineering">ACPC Counselling <p>Gujarat admission process</p></a></li>
                    </ul>
                </div>
            `,
            "mng": `
                <div class="mega-col animate-content">
                    <div class="col-header"><h3>MBA Specializations</h3></div>
                    <ul>
                        <li><a href="${rootPrefix}engneering.html?category=Management">Marketing & Sales <p>Digital & Brand Marketing</p></a></li>
                        <li><a href="${rootPrefix}engneering.html?category=Management">Finance & Banking <p>Investment & Wealth Mgmt</p></a></li>
                        <li><a href="${rootPrefix}engneering.html?category=Management">Human Resource (HR) <p>Talent & Org Development</p></a></li>
                        <li><a href="${rootPrefix}engneering.html?category=Management">Business Analytics <p>Data Science & Decisions</p></a></li>
                    </ul>
                </div>
                <div class="mega-col animate-content">
                    <div class="col-header"><h3>Top Business Schools</h3></div>
                    <ul>
                        <li><a href="${rootPrefix}gujarat-colleges.html?stream=Management">IIM Ahmedabad <p>India's #1 B-School</p></a></li>
                        <li><a href="${rootPrefix}engneering.html?category=Management">IIM Bangalore <p>Top NIRF Management</p></a></li>
                        <li><a href="${rootPrefix}gujarat-colleges.html?stream=Management">Nirma Management <p>Top Business School</p></a></li>
                        <li><a href="${rootPrefix}gujarat-colleges.html?stream=Management">MSU Baroda MBA <p>Subsidized Public MBA</p></a></li>
                    </ul>
                </div>
                <div class="mega-col animate-content">
                    <div class="col-header"><h3>Accepted Exams</h3></div>
                    <ul>
                        <li><a href="${rootPrefix}engneering.html?category=Management">CAT Exam <p>Common Admission Test</p></a></li>
                        <li><a href="${rootPrefix}engneering.html?category=Management">CMAT Exam <p>National/State cutoffs</p></a></li>
                        <li><a href="${rootPrefix}engneering.html?category=Management">XAT / MAT <p>Private colleges entry</p></a></li>
                    </ul>
                </div>
            `,
            "med": `
                <div class="mega-col animate-content">
                    <div class="col-header"><h3>Medical Streams</h3></div>
                    <ul>
                        <li><a href="${rootPrefix}engneering.html?category=Medical">MBBS <p>Medicine & Surgery</p></a></li>
                        <li><a href="${rootPrefix}engneering.html?category=Medical">BDS <p>Dental Surgery</p></a></li>
                        <li><a href="${rootPrefix}engneering.html?category=Medical">BAMS <p>Ayurvedic Medicine</p></a></li>
                        <li><a href="${rootPrefix}engneering.html?category=Medical">B.Pharm <p>Pharmacy Admissions</p></a></li>
                    </ul>
                </div>
                <div class="mega-col animate-content">
                    <div class="col-header"><h3>Top Medical Colleges</h3></div>
                    <ul>
                        <li><a href="${rootPrefix}engneering.html?category=Medical">AIIMS New Delhi <p>Premier national medical</p></a></li>
                        <li><a href="${rootPrefix}engneering.html?category=Medical">BJ Medical Ahmedabad <p>Top Gujarat Government</p></a></li>
                        <li><a href="${rootPrefix}engneering.html?category=Medical">KMC Manipal <p>Top Private Medical</p></a></li>
                    </ul>
                </div>
                <div class="mega-col animate-content">
                    <div class="col-header"><h3>Accepted Exams</h3></div>
                    <ul>
                        <li><a href="${rootPrefix}engneering.html?category=Medical">NEET UG <p>All India Medical Entrance</p></a></li>
                        <li><a href="${rootPrefix}engneering.html?category=Medical">NEET PG <p>Post Graduate medical</p></a></li>
                        <li><a href="${rootPrefix}engneering.html?category=Medical">GUJCET Pharmacy <p>Gujarat Pharmacy entry</p></a></li>
                    </ul>
                </div>
            `,
            "sci": `
                <div class="mega-col animate-content">
                    <div class="col-header"><h3>Science Courses</h3></div>
                    <ul>
                        <li><a href="${rootPrefix}engneering.html?category=Science">B.Sc Physics/Chem <p>Pure Sciences stream</p></a></li>
                        <li><a href="${rootPrefix}engneering.html?category=Science">B.Sc Computer Sci. <p>Software development</p></a></li>
                        <li><a href="${rootPrefix}engneering.html?category=Science">Biotechnology <p>Research & Pharma</p></a></li>
                    </ul>
                </div>
                <div class="mega-col animate-content">
                    <div class="col-header"><h3>Top Science Institutes</h3></div>
                    <ul>
                        <li><a href="${rootPrefix}engneering.html?category=Science">IISc Bangalore <p>India's #1 research university</p></a></li>
                        <li><a href="${rootPrefix}engneering.html?category=Science">St. Xavier's Ahmedabad <p>Top Science college</p></a></li>
                        <li><a href="${rootPrefix}engneering.html?category=Science">MSU Baroda Science <p>Vibrant academic heritage</p></a></li>
                    </ul>
                </div>
                <div class="mega-col animate-content">
                    <div class="col-header"><h3>Scope & Careers</h3></div>
                    <ul>
                        <li><a href="${rootPrefix}engneering.html?category=Science">Research Fellow <p>PhD & Industry R&D</p></a></li>
                        <li><a href="${rootPrefix}engneering.html?category=Science">Data Analytics <p>Big Data & Mathematics</p></a></li>
                        <li><a href="${rootPrefix}engneering.html?category=Science">Pharma Research <p>Chemical & Biotech</p></a></li>
                    </ul>
                </div>
            `,
            "all": `
                <div class="mega-col animate-content">
                    <div class="col-header"><h3>All Departments</h3></div>
                    <ul>
                        <li><a href="${rootPrefix}engneering.html?category=Engineering">Engineering <p>B.Tech, BE, M.Tech</p></a></li>
                        <li><a href="${rootPrefix}engneering.html?category=Management">Management <p>MBA, BBA, PGDM</p></a></li>
                        <li><a href="${rootPrefix}engneering.html?category=Medical">Medical <p>MBBS, BDS, Pharmacy</p></a></li>
                        <li><a href="${rootPrefix}engneering.html?category=Science">Sciences <p>B.Sc, M.Sc Research</p></a></li>
                    </ul>
                </div>
                <div class="mega-col animate-content">
                    <div class="col-header"><h3>More Categories</h3></div>
                    <ul>
                        <li><a href="${rootPrefix}gujarat-colleges.html?stream=Design">Design <p>B.Des, M.Des Programs</p></a></li>
                        <li><a href="${rootPrefix}gujarat-colleges.html?stream=Law">Law <p>BA LLB, BBA LLB, LLM</p></a></li>
                    </ul>
                </div>
            `,
            "ug": `
                <div class="mega-col animate-content">
                    <div class="col-header"><h3>UG Courses</h3></div>
                    <ul>
                        <li><a href="${rootPrefix}engneering.html?category=Engineering&degree=B.Tech">B.Tech / B.E. <p>Engineering through JEE & ACPC</p></a></li>
                        <li><a href="${rootPrefix}engneering.html?category=All&degree=BBA">BBA <p>Business management & analytics</p></a></li>
                        <li><a href="${rootPrefix}engneering.html?category=All&degree=B.Des">B.Des <p>Design careers in fashion & product</p></a></li>
                        <li><a href="${rootPrefix}engneering.html?category=All&degree=LLB">LL.B / B.A. LL.B <p>Law studies with strong ROI</p></a></li>
                    </ul>
                </div>
                <div class="mega-col animate-content">
                    <div class="col-header"><h3>Popular Entry Exams</h3></div>
                    <ul>
                        <li><a href="${rootPrefix}engneering.html?category=Engineering">JEE Main / Advanced <p>Top engineering entrance</p></a></li>
                        <li><a href="${rootPrefix}engneering.html?category=All">CLAT / LSAT <p>Law & legal studies exams</p></a></li>
                        <li><a href="${rootPrefix}engneering.html?category=All">NID / NIFT <p>Design institute admissions</p></a></li>
                        <li><a href="${rootPrefix}engneering.html?category=All">SAT / DU JAT <p>Commerce & management access</p></a></li>
                    </ul>
                </div>
            `,
            "pg": `
                <div class="mega-col animate-content">
                    <div class="col-header"><h3>PG Degree Options</h3></div>
                    <ul>
                        <li><a href="${rootPrefix}engneering.html?category=Management">MBA / PGDM <p>Top business schools</p></a></li>
                        <li><a href="${rootPrefix}engneering.html?category=Science">M.Sc / MCA <p>Research & advanced computing</p></a></li>
                        <li><a href="${rootPrefix}engneering.html?category=Medical">M.Pharm / M.Sc Nursing <p>Healthcare postgraduation</p></a></li>
                        <li><a href="${rootPrefix}engneering.html?category=All&type=Private">M.Des <p>Design & creative leadership</p></a></li>
                    </ul>
                </div>
                <div class="mega-col animate-content">
                    <div class="col-header"><h3>PG Entrance Exams</h3></div>
                    <ul>
                        <li><a href="${rootPrefix}engneering.html?category=Management">CAT <p>Leading MBA entrance</p></a></li>
                        <li><a href="${rootPrefix}engneering.html?category=Management">CMAT <p>Management colleges across India</p></a></li>
                        <li><a href="${rootPrefix}engneering.html?category=Medical">GATE / GPAT <p>Engineering & pharmacy PG entry</p></a></li>
                        <li><a href="${rootPrefix}engneering.html?category=All&type=Private">NET / SET <p>Research and academic careers</p></a></li>
                    </ul>
                </div>
            `,
            "dip": `
                <div class="mega-col animate-content">
                    <div class="col-header"><h3>Diploma Programs</h3></div>
                    <ul>
                        <li><a href="${rootPrefix}engneering.html?category=Engineering">Polytechnic Engineering <p>3-year technical diplomas</p></a></li>
                        <li><a href="${rootPrefix}engneering.html?category=All">Diploma in Design <p>Fashion, interior & product</p></a></li>
                        <li><a href="${rootPrefix}engneering.html?category=All">Diploma in Management <p>Office & business support</p></a></li>
                        <li><a href="${rootPrefix}engneering.html?category=All">Paramedical Diploma <p>Lab tech & allied health</p></a></li>
                    </ul>
                </div>
                <div class="mega-col animate-content">
                    <div class="col-header"><h3>University Pathways</h3></div>
                    <ul>
                        <li><a href="${rootPrefix}engneering.html?category=Engineering">Lateral entry options <p>Diploma to degree transfer</p></a></li>
                        <li><a href="${rootPrefix}engneering.html?category=All">Skill-based learning <p>Industry-ready diploma courses</p></a></li>
                        <li><a href="${rootPrefix}engneering.html?category=All">State board admission <p>Diploma counselling support</p></a></li>
                    </ul>
                </div>
            `,
            "pro": `
                <div class="mega-col animate-content">
                    <div class="col-header"><h3>Professional Programs</h3></div>
                    <ul>
                        <li><a href="${rootPrefix}engneering.html?category=All&type=Private">BBA / BBM <p>Business and analytics careers</p></a></li>
                        <li><a href="${rootPrefix}engneering.html?category=All&type=Private">B.Des <p>Creative design and media</p></a></li>
                        <li><a href="${rootPrefix}engneering.html?category=All&type=Private">LL.B / B.A. LL.B <p>Legal practice & advocacy</p></a></li>
                        <li><a href="${rootPrefix}engneering.html?category=All&type=Private">B.Pharm <p>Pharmacy and clinical research</p></a></li>
                    </ul>
                </div>
                <div class="mega-col animate-content">
                    <div class="col-header"><h3>Career Ready Courses</h3></div>
                    <ul>
                        <li><a href="${rootPrefix}engneering.html?category=All">Hospitality & Tourism <p>Service industry roles</p></a></li>
                        <li><a href="${rootPrefix}engneering.html?category=All">Digital Media <p>Marketing & content roles</p></a></li>
                        <li><a href="${rootPrefix}engneering.html?category=All">Event Management <p>Corporate & live events</p></a></li>
                    </ul>
                </div>
            `,
            "it": `
                <div class="mega-col animate-content">
                    <div class="col-header"><h3>IT Career Paths</h3></div>
                    <ul>
                        <li><a href="${rootPrefix}career.html">Software Dev <p>Web, mobile & cloud</p></a></li>
                        <li><a href="${rootPrefix}career.html">Data Science <p>AI, analytics & ML</p></a></li>
                        <li><a href="${rootPrefix}career.html">Cybersecurity <p>Security & compliance</p></a></li>
                    </ul>
                </div>
                <div class="mega-col animate-content">
                    <div class="col-header"><h3>Key IT Exams</h3></div>
                    <ul>
                        <li><a href="${rootPrefix}career.html">NIELIT / CCC <p>Government IT certification</p></a></li>
                        <li><a href="${rootPrefix}career.html">GATE / GRE <p>Advanced computing entry</p></a></li>
                        <li><a href="${rootPrefix}career.html">Certification <p>Cloud, DevOps & AI</p></a></li>
                    </ul>
                </div>
            `,
            "gov": `
                <div class="mega-col animate-content">
                    <div class="col-header"><h3>Government Jobs</h3></div>
                    <ul>
                        <li><a href="${rootPrefix}career.html">Civil Services <p>IAS, IPS, IFS coaching</p></a></li>
                        <li><a href="${rootPrefix}career.html">Banking Exams <p>PO, Clerk & Specialist</p></a></li>
                        <li><a href="${rootPrefix}career.html">Railway & Defense <p>Secure public sector jobs</p></a></li>
                    </ul>
                </div>
                <div class="mega-col animate-content">
                    <div class="col-header"><h3>Preparation Tips</h3></div>
                    <ul>
                        <li><a href="${rootPrefix}career.html">Exam strategy <p>Time management & practice</p></a></li>
                        <li><a href="${rootPrefix}career.html">Syllabus guide <p>Subject-wise planning</p></a></li>
                        <li><a href="${rootPrefix}career.html">Mock tests <p>Performance tracking</p></a></li>
                    </ul>
                </div>
            `,
            "bus": `
                <div class="mega-col animate-content">
                    <div class="col-header"><h3>Business & Finance</h3></div>
                    <ul>
                        <li><a href="${rootPrefix}career.html">Finance <p>Investment & analysis</p></a></li>
                        <li><a href="${rootPrefix}career.html">Marketing <p>Brand & digital strategy</p></a></li>
                        <li><a href="${rootPrefix}career.html">Analytics <p>Data-driven decisions</p></a></li>
                    </ul>
                </div>
                <div class="mega-col animate-content">
                    <div class="col-header"><h3>College Tracks</h3></div>
                    <ul>
                        <li><a href="${rootPrefix}career.html">BBA / MBA <p>Management program guidance</p></a></li>
                        <li><a href="${rootPrefix}career.html">CA / CMA <p>Accountancy professional path</p></a></li>
                        <li><a href="${rootPrefix}career.html">Business Analytics <p>Data science for business</p></a></li>
                    </ul>
                </div>
            `,
            "creative": `
                <div class="mega-col animate-content">
                    <div class="col-header"><h3>Creative Careers</h3></div>
                    <ul>
                        <li><a href="${rootPrefix}career.html">Design <p>UI/UX, graphic & product</p></a></li>
                        <li><a href="${rootPrefix}career.html">Media <p>Content, animation & video</p></a></li>
                        <li><a href="${rootPrefix}career.html">Writing <p>Copywriting & storytelling</p></a></li>
                    </ul>
                </div>
                <div class="mega-col animate-content">
                    <div class="col-header"><h3>Creative Skills</h3></div>
                    <ul>
                        <li><a href="${rootPrefix}career.html">Digital Art <p>Motion graphics & branding</p></a></li>
                        <li><a href="${rootPrefix}career.html">Photography <p>Visual storytelling</p></a></li>
                        <li><a href="${rootPrefix}career.html">Advertising <p>Campaigns & strategy</p></a></li>
                    </ul>
                </div>
            `,
            "health": `
                <div class="mega-col animate-content">
                    <div class="col-header"><h3>Healthcare Options</h3></div>
                    <ul>
                        <li><a href="${rootPrefix}career.html">Nursing <p>Clinical care & patient support</p></a></li>
                        <li><a href="${rootPrefix}career.html">Pharmacy <p>Medicine & research roles</p></a></li>
                        <li><a href="${rootPrefix}career.html">Allied Health <p>Lab techs & diagnostics</p></a></li>
                    </ul>
                </div>
                <div class="mega-col animate-content">
                    <div class="col-header"><h3>Health Study Paths</h3></div>
                    <ul>
                        <li><a href="${rootPrefix}career.html">Paramedical <p>Support roles in hospitals</p></a></li>
                        <li><a href="${rootPrefix}career.html">Medical Research <p>Pharma & biotech</p></a></li>
                        <li><a href="${rootPrefix}career.html">Healthcare Mgmt <p>Administration roles</p></a></li>
                    </ul>
                </div>
            `
        };

        // ── Desktop sidebar hover (mega menu content swap) ────────────────
        setTimeout(() => {
            // For each mega menu container, wire its sidebar items to update the
            // corresponding .mega-content-wrapper inside the same container.
            const megaSidebars = this.querySelectorAll('.mega-container');

            megaSidebars.forEach(container => {
                const sidebar = container.querySelector('.mega-sidebar');
                const contentWrapper = container.querySelector('.mega-content-wrapper');
                if (!sidebar || !contentWrapper) return;

                const sidebarItems = sidebar.querySelectorAll('.sidebar-item');
                sidebarItems.forEach(item => {
                    item.addEventListener('mouseenter', () => {
                        const category = item.getAttribute('data-category');
                        if (templates[category]) {
                            sidebarItems.forEach(sib => sib.classList.remove('active'));
                            item.classList.add('active');
                            contentWrapper.innerHTML = templates[category];
                        }
                    });
                });
            });
        }, 0);

        // ── Mobile nav-toggle logic ──────────────────────────────────────
        setTimeout(() => {
            const navbar    = this.querySelector('.navbar');
            const toggle    = this.querySelector('.nav-toggle');
            const navLinks  = this.querySelector('.nav-links');
            const navActions= this.querySelector('.nav-actions');

            if (!toggle || !navLinks) return;

            const isMobile = () => window.innerWidth <= 980;

            // ── Hamburger / close toggle ──
            toggle.addEventListener('click', (e) => {
                e.stopPropagation();
                const isOpen = navLinks.classList.toggle('active');
                if (navActions) navActions.classList.toggle('active', isOpen);
                // Switch icon
                const icon = toggle.querySelector('i');
                if (icon) {
                    icon.className = isOpen ? 'fa-solid fa-xmark' : 'fa-solid fa-bars';
                }
            });

            // ── Accordion mega menus on mobile ──
            const megaParents = this.querySelectorAll('.has-mega-menu');
            megaParents.forEach(parent => {
                const link = parent.querySelector(':scope > a');
                if (!link) return;
                link.addEventListener('click', (e) => {
                    if (!isMobile()) return; // desktop: let hover handle it
                    e.preventDefault();
                    e.stopPropagation();
                    // Close all others
                    megaParents.forEach(p => { if (p !== parent) p.classList.remove('open-mobile'); });
                    parent.classList.toggle('open-mobile');
                });
            });

            // ── Accordion more-wrapper on mobile ──
            const moreWrapper = this.querySelector('.more-wrapper');
            if (moreWrapper) {
                const moreLink = moreWrapper.querySelector(':scope > a');
                if (moreLink) {
                    moreLink.addEventListener('click', (e) => {
                        if (!isMobile()) return;
                        e.preventDefault();
                        e.stopPropagation();
                        moreWrapper.classList.toggle('open');
                    });
                }
            }

            // ── Close menu when clicking outside ──
            document.addEventListener('click', (e) => {
                if (isMobile() && navbar && !navbar.contains(e.target)) {
                    navLinks.classList.remove('active');
                    if (navActions) navActions.classList.remove('active');
                    megaParents.forEach(p => p.classList.remove('open-mobile'));
                    if (moreWrapper) moreWrapper.classList.remove('open');
                    const icon = toggle.querySelector('i');
                    if (icon) icon.className = 'fa-solid fa-bars';
                }
            });

            // ── Close menu on leaf-link tap ──
            navLinks.querySelectorAll('a:not([href="#"])').forEach(a => {
                a.addEventListener('click', () => {
                    if (!isMobile()) return;
                    // Only close if not a parent toggle
                    if (!a.closest('.has-mega-menu > a') && !a.closest('.more-wrapper > a')) {
                        navLinks.classList.remove('active');
                        if (navActions) navActions.classList.remove('active');
                        const icon = toggle.querySelector('i');
                        if (icon) icon.className = 'fa-solid fa-bars';
                    }
                });
            });
        }, 0);
    }
}

customElements.define('college-header', CollegeHeader);

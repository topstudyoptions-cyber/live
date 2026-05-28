/**
 * footer.js — Injects the site footer into every <college-footer> element.
 * Works with both file:// and http:// protocols — no server required.
 */
(function () {
  const FOOTER_HTML = `
<footer class="agency-footer">
  <div class="footer-container">

    <!-- Top Section: Big Bold Branding -->
    <div class="footer-hero">
      <h1 class="footer-logo">TOP STUDY OPTIONS<span>®</span></h1>
      <h3 class="footer-tagline">WE EMPOWER STUDENTS INTO <br> FUTURE LEADERS</h3>
    </div>

    <div class="footer-divider"></div>

    <!-- Middle Section: Newsletter & Links -->
    <div class="footer-main-grid">
      <div class="newsletter-col">
        <h3>Subscribe to our newsletter</h3>
        <div class="input-wrapper">
          <input type="email" placeholder="Email*">
          <button class="arrow-btn"><i class="fas fa-arrow-right"></i></button>
        </div>
        <p class="privacy-text">By subscribing you agree to our <a href="PRIVACY_LINK">privacy policy</a> and it's terms.</p>
      </div>

      <div class="links-col">
        <div class="link-group">
          <a href="ENG_LINK">ENGINEERING</a>
          <a href="MNG_LINK">MANAGEMENT</a>
          <a href="MED_LINK">MEDICAL</a>
          <a href="LAW_LINK">LAW SCHOOLS</a>
        </div>
        <div class="link-group">
          <a href="ARTICLES_LINK">ARTICLES</a>
          <a href="UPDATES_LINK">UPDATES</a>
          <a href="ABOUT_LINK">ABOUT US</a>
          <a href="CAREER_LINK">CAREERS</a>
        </div>
        <div class="link-group">
          <a href="CONTACT_LINK">CONTACT</a>
          <a href="PRIVACY_LINK">PRIVACY POLICY</a>
        </div>
      </div>
    </div>

    <div class="footer-divider"></div>

    <!-- Bottom Section: Copyright & Socials -->
    <div class="footer-bottom">
      <div class="copyright">© topstudyoptions 2026</div>
      <div class="social-links-center">
        <a href="#"><i class="fab fa-instagram"></i></a>
        <a href="#"><i class="fab fa-linkedin-in"></i></a>
      </div>
      <div class="website-by">Website by VR</div>
    </div>

  </div>
</footer>`;

  // Detect base path by looking at the footer.js script src
  let basePath = '';
  const scripts = document.querySelectorAll('script[src]');
  scripts.forEach(s => {
    if (s.getAttribute('src') && s.getAttribute('src').includes('footer.js')) {
      // Get everything before footer.js
      basePath = s.getAttribute('src').replace(/footer\.js.*$/, '');
    }
  });

  // Resolve relative basePath to absolute using the page location
  const pageBase = window.location.href.replace(/[^/]*$/, '');
  let absoluteBase = basePath;
  if (!basePath.startsWith('http') && !basePath.startsWith('/')) {
    // Resolve relative path
    const tempA = document.createElement('a');
    tempA.href = pageBase + basePath;
    absoluteBase = tempA.href;
  }

  // Page-specific links relative to footer.js location
  const links = {
    ENG_LINK:         absoluteBase + 'engneering.html?category=Engineering',
    MNG_LINK:         absoluteBase + 'engneering.html?category=Management',
    MED_LINK:         absoluteBase + 'engneering.html?category=Medical',
    LAW_LINK:         absoluteBase + 'engneering.html?category=Law',
    ARTICLES_LINK:    absoluteBase + 'article/Articles/articles.html',
    UPDATES_LINK:     absoluteBase + 'update.html',
    ABOUT_LINK:       absoluteBase + 'about.html',
    CAREER_LINK:      absoluteBase + 'career.html',
    CONTACT_LINK:     absoluteBase + 'contact.html',
    PRIVACY_LINK:     absoluteBase + 'privacy.html',
  };

  // Replace placeholders with resolved absolute URLs
  let html = FOOTER_HTML;
  Object.keys(links).forEach(key => {
    html = html.split(key).join(links[key]);
  });

  // Inject into every <college-footer> on the page
  function inject() {
    document.querySelectorAll('college-footer').forEach(el => {
      if (!el.dataset.injected) {
        el.innerHTML = html;
        el.dataset.injected = 'true';
      }
    });
  }

  // Run on DOMContentLoaded or immediately if already loaded
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', inject);
  } else {
    inject();
  }
})();

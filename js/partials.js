/* ==========================================================================
   SHARED NAV + FOOTER PARTIALS
   Injects identical nav/mobile-nav/footer into every page.
   Set <body data-active="about"> etc. to mark the active nav link.
   ========================================================================== */
(function () {
  'use strict';

  const active = document.body.dataset.active || '';
  const navTransparent = document.body.dataset.navTransparent === 'true';

  const navClasses = navTransparent ? 'nav nav--transparent' : 'nav';
  const transparentAttr = navTransparent ? 'data-transparent="true"' : '';

  const navHTML = `
  <nav class="${navClasses}" id="main-nav" ${transparentAttr}>
    <div class="nav__inner">
      <a href="index.html" class="nav__logo">
        <img src="assets/logo.jpg" alt="The Liberty Church Lagos" class="nav__logo-img" />
        <div class="nav__logo-text-wrap">
          <div class="nav__logo-text">The Liberty Church</div>
          <div class="nav__logo-sub">Lagos</div>
        </div>
      </a>
      <ul class="nav__links">
        <li><a href="about.html"      class="nav__link${active==='about'?' nav__link--active':''}">About</a></li>
        <li><a href="sermons.html"    class="nav__link${active==='sermons'?' nav__link--active':''}">Sermons</a></li>
        <li><a href="ministries.html" class="nav__link${active==='ministries'?' nav__link--active':''}">Ministries</a></li>
        <li><a href="events.html"     class="nav__link${active==='events'?' nav__link--active':''}">Events</a></li>
        <li><a href="gallery.html"    class="nav__link${active==='gallery'?' nav__link--active':''}">Gallery</a></li>
        <li><a href="contact.html"    class="nav__link${active==='contact'?' nav__link--active':''}">Contact</a></li>
      </ul>
      <div class="nav__actions">
        <a href="give.html"        class="btn btn--secondary btn--sm">Give</a>
        <a href="plan-visit.html"  class="btn btn--primary btn--sm">Plan a Visit</a>
        <button class="nav__menu-btn" id="menu-btn" aria-label="Open menu">
          <span></span><span></span><span></span>
        </button>
      </div>
    </div>
  </nav>

  <div class="mobile-nav" id="mobile-nav">
    <button class="mobile-nav__close" id="mobile-nav-close" aria-label="Close menu">✕</button>
    <ul class="mobile-nav__links">
      <li><a href="index.html"      class="mobile-nav__link">Home</a></li>
      <li><a href="about.html"      class="mobile-nav__link">About</a></li>
      <li><a href="sermons.html"    class="mobile-nav__link">Sermons</a></li>
      <li><a href="ministries.html" class="mobile-nav__link">Ministries</a></li>
      <li><a href="events.html"     class="mobile-nav__link">Events</a></li>
      <li><a href="gallery.html"    class="mobile-nav__link">Gallery</a></li>
      <li><a href="plan-visit.html" class="mobile-nav__link">Plan a Visit</a></li>
      <li><a href="give.html"       class="mobile-nav__link">Give</a></li>
      <li><a href="contact.html"    class="mobile-nav__link">Contact</a></li>
      <div class="mobile-nav__divider"></div>
      <li><a href="find-help.html"  class="mobile-nav__link mobile-nav__link--find-help">Find Help</a></li>
    </ul>
  </div>`;

  const footerHTML = `
  <footer class="footer">
    <div class="container">
      <div class="footer__grid">
        <div class="footer__brand">
          <a href="index.html" class="footer__logo">
            <img src="assets/logo.jpg" alt="The Liberty Church Lagos" class="footer__logo-img" />
            <div>
              <div class="footer__logo-name">The Liberty Church</div>
              <div class="footer__logo-sub">Lagos</div>
            </div>
          </a>
          <p class="footer__tagline">A community of love and liberty. Where every person is known, valued and free.</p>
          <div class="footer__service-times">
            <div class="footer__service-time"><span>Sunday Service</span><span>10:00am WAT</span></div>
            <div class="footer__service-time"><span>Power Sunday</span><span>Monthly</span></div>
            <div class="footer__service-time"><span>Breakthrough Night</span><span>Quarterly</span></div>
          </div>
          <div class="footer__socials">
            <a href="https://www.instagram.com/tlchurchlondon" target="_blank" rel="noopener" class="footer__social" aria-label="Instagram">
              <svg viewBox="0 0 24 24"><path d="M12 2.2c3.2 0 3.6 0 4.8.1 1.2.1 1.8.2 2.2.4.6.2 1 .5 1.5 1s.8.9 1 1.5c.2.4.4 1 .4 2.2.1 1.2.1 1.6.1 4.8s0 3.6-.1 4.8c-.1 1.2-.2 1.8-.4 2.2-.2.6-.5 1-1 1.5s-.9.8-1.5 1c-.4.2-1 .4-2.2.4-1.2.1-1.6.1-4.8.1s-3.6 0-4.8-.1c-1.2-.1-1.8-.2-2.2-.4-.6-.2-1-.5-1.5-1s-.8-.9-1-1.5c-.2-.4-.4-1-.4-2.2C2.2 15.6 2.2 15.2 2.2 12s0-3.6.1-4.8c.1-1.2.2-1.8.4-2.2.2-.6.5-1 1-1.5s.9-.8 1.5-1c.4-.2 1-.4 2.2-.4C8.4 2.2 8.8 2.2 12 2.2zm0 1.8c-3.1 0-3.5 0-4.7.1-1 .1-1.6.2-1.9.3-.5.2-.8.4-1.2.8s-.6.7-.8 1.2c-.1.3-.3.9-.3 1.9-.1 1.2-.1 1.6-.1 4.7s0 3.5.1 4.7c.1 1 .2 1.6.3 1.9.2.5.4.8.8 1.2s.7.6 1.2.8c.3.1.9.3 1.9.3 1.2.1 1.6.1 4.7.1s3.5 0 4.7-.1c1-.1 1.6-.2 1.9-.3.5-.2.8-.4 1.2-.8s.6-.7.8-1.2c.1-.3.3-.9.3-1.9.1-1.2.1-1.6.1-4.7s0-3.5-.1-4.7c-.1-1-.2-1.6-.3-1.9-.2-.5-.4-.8-.8-1.2s-.7-.6-1.2-.8c-.3-.1-.9-.3-1.9-.3-1.2-.1-1.6-.1-4.7-.1zm0 3.1A5 5 0 1112 17a5 5 0 010-9.9zm0 1.8a3.2 3.2 0 100 6.4 3.2 3.2 0 000-6.4zm5.2-2.1a1.2 1.2 0 110 2.4 1.2 1.2 0 010-2.4z"/></svg>
            </a>
            <a href="https://www.youtube.com/@TheLibertyChurchLondon" target="_blank" rel="noopener" class="footer__social" aria-label="YouTube">
              <svg viewBox="0 0 24 24"><path d="M23.5 6.2a3 3 0 00-2.1-2.1C19.6 3.6 12 3.6 12 3.6s-7.6 0-9.4.5A3 3 0 00.5 6.2C0 8 0 12 0 12s0 4 .5 5.8a3 3 0 002.1 2.1C4.4 20.4 12 20.4 12 20.4s7.6 0 9.4-.5a3 3 0 002.1-2.1c.5-1.8.5-5.8.5-5.8s0-4-.5-5.8zM9.6 15.6V8.4l6.3 3.6-6.3 3.6z"/></svg>
            </a>
            <a href="https://www.facebook.com/" target="_blank" rel="noopener" class="footer__social" aria-label="Facebook">
              <svg viewBox="0 0 24 24"><path d="M22 12a10 10 0 10-11.6 9.9V15h-2.5v-3h2.5V9.8c0-2.5 1.5-3.9 3.8-3.9 1.1 0 2.2.2 2.2.2v2.4h-1.3c-1.2 0-1.6.8-1.6 1.6V12h2.7l-.4 3h-2.3v6.9A10 10 0 0022 12z"/></svg>
            </a>
          </div>
        </div>
        <div>
          <h4 class="footer__col-title">Explore</h4>
          <ul class="footer__links">
            <li><a href="about.html" class="footer__link">About Us</a></li>
            <li><a href="beliefs.html" class="footer__link">Our Beliefs</a></li>
            <li><a href="ministries.html" class="footer__link">Ministries</a></li>
            <li><a href="sermons.html" class="footer__link">Sermons</a></li>
            <li><a href="gallery.html" class="footer__link">Gallery</a></li>
            <li><a href="find-help.html" class="footer__link">Find Help</a></li>
          </ul>
        </div>
        <div>
          <h4 class="footer__col-title">Connect</h4>
          <ul class="footer__links">
            <li><a href="plan-visit.html" class="footer__link">Plan a Visit</a></li>
            <li><a href="give.html" class="footer__link">Give Online</a></li>
            <li><a href="contact.html#prayer" class="footer__link">Prayer Request</a></li>
            <li><a href="events.html" class="footer__link">Events</a></li>
            <li><a href="contact.html" class="footer__link">Contact Us</a></li>
          </ul>
        </div>
        <div>
          <h4 class="footer__col-title">Find Us</h4>
          <ul class="footer__links">
            <li><span class="footer__link" style="cursor:default;">Lagos, Nigeria<br>(Venue updates on Instagram)</span></li>
            <li style="margin-top: 8px;"><a href="mailto:info@thelibertychurchlondon.com" class="footer__link">info@thelibertychurchlondon.com</a></li>
            <li><a href="https://www.instagram.com/tlchurchlondon" target="_blank" rel="noopener" class="footer__link">@tlchurchlondon</a></li>
          </ul>
        </div>
      </div>
      <div class="footer__bottom">
        <p>© 2026 The Liberty Church Lagos. All rights reserved.</p>
        <div style="display:flex; gap: 14px;">
          <a href="#" class="footer__link">Privacy</a>
          <a href="#" class="footer__link">Terms</a>
        </div>
      </div>
    </div>
  </footer>

  <a href="https://wa.me/" class="whatsapp-float" target="_blank" rel="noopener" aria-label="Chat on WhatsApp">
    <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
  </a>`;

  // Inject nav at the start of body, footer at the end.
  const navMount = document.getElementById('nav-mount');
  if (navMount) navMount.outerHTML = navHTML;

  const footerMount = document.getElementById('footer-mount');
  if (footerMount) footerMount.outerHTML = footerHTML;
})();

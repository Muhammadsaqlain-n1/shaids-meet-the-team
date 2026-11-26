import { Link } from 'react-router-dom';
import logo from '../assets/shaids-logo.png';
import { SOCIETY_LINKS } from '../data/siteLinks.js';

export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="site-footer__inner">
        <div className="site-footer__brand">
          <img className="site-footer__logo" src={logo} alt="" width="34" height="34" loading="lazy" />
          <div className="site-footer__brand-copy">
            <p className="site-footer__tagline">Meet the Hive</p>
            <p className="site-footer__description">
              The student community for AI &amp; Data Science at Datta Meghe College of Engineering,
              Airoli.
            </p>
          </div>
        </div>

        <div className="site-footer__columns">
          <section className="site-footer__section" aria-labelledby="footer-explore">
            <h2 className="site-footer__heading" id="footer-explore">
              Explore
            </h2>
            <ul className="site-footer__links">
              <li>
                <Link to="/">Meet the team</Link>
              </li>
              <li>
                <Link to="/team/2026-27">AY 2026–27</Link>
              </li>
              <li>
                <Link to="/team/2025-26">AY 2025–26</Link>
              </li>
            </ul>
          </section>

          <section className="site-footer__section" aria-labelledby="footer-connect">
            <h2 className="site-footer__heading" id="footer-connect">
              Connect
            </h2>
            <ul className="site-footer__links site-footer__links--social">
              <li>
                <a href={SOCIETY_LINKS.github} target="_blank" rel="noopener noreferrer">
                  GitHub ↗
                </a>
              </li>
              <li>
                <a href={SOCIETY_LINKS.instagram} target="_blank" rel="noopener noreferrer">
                  Instagram ↗
                </a>
              </li>
              <li>
                <a href={SOCIETY_LINKS.linkedin} target="_blank" rel="noopener noreferrer">
                  LinkedIn ↗
                </a>
              </li>
            </ul>
          </section>

          <section className="site-footer__section" aria-labelledby="footer-contact">
            <h2 className="site-footer__heading" id="footer-contact">
              Contact
            </h2>
            <p className="site-footer__contact">
              Datta Meghe College of Engineering
              <span>Airoli, Navi Mumbai</span>
            </p>
            <a
              className="site-footer__contact-link"
              href={SOCIETY_LINKS.website}
              target="_blank"
              rel="noopener noreferrer"
            >
              shaidsdmce.app ↗
            </a>
          </section>
        </div>
      </div>

      <div className="site-footer__bottom">
        <p className="site-footer__copy">© 2026 SHAIDS DMCE</p>
        <p className="site-footer__meta">Archive · Academic years 2025–26 &amp; 2026–27</p>
      </div>
    </footer>
  );
}

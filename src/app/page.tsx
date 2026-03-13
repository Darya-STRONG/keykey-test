 "use client";

import { useEffect, useState } from "react";
import styles from "./page.module.scss";

export default function HomePage() {
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 200);
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll();

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const handleScrollTopClick = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <>
      <main className={styles.page}>
      <header className={styles.header}>
        <div className={styles.headerInner}>
          <div className={styles.headerLogo}>
            <span className={styles.headerLogoMain}>PROTEIN</span>
            <span className={styles.headerLogoAccent}>BAR</span>
          </div>
          <nav className={styles.headerNav} aria-label="Main navigation">
            <ul className={styles.headerNavList}>
              <li className={styles.headerNavItem}>
                <a
                  href="#about"
                  className={`${styles.headerNavLink} ${styles.headerNavLinkActive}`}
                >
                  O NÁS
                </a>
              </li>
              <li className={styles.headerNavItem}>
                <a href="#partners" className={styles.headerNavLink}>
                  PARTNERI
                </a>
              </li>
              <li className={styles.headerNavItem}>
                <a href="#products" className={styles.headerNavLink}>
                  PRODUKTY
                </a>
              </li>
              <li className={styles.headerNavItem}>
                <a href="#contact" className={styles.headerNavLink}>
                  KONTAKT
                </a>
              </li>
            </ul>
          </nav>
          <div className={styles.headerControls}>
            <button type="button" className={styles.selectionButton}>
              <span className={styles.selectionButtonText}>MÔJ VÝBER</span>
              <span className={styles.selectionButtonPillBadge}>3</span>
            </button>

            <button
              type="button"
              className={styles.langButton}
              aria-label="Vybrať jazyk SK"
            >
              <svg
                width="39"
                height="33"
                viewBox="0 0 39 33"
                xmlns="http://www.w3.org/2000/svg"
              >
                <rect width="39" height="33" rx="4" fill="#0E0E0E" />
                <rect
                  x="0.5"
                  y="0.5"
                  width="38"
                  height="32"
                  rx="3.5"
                  stroke="#6B7280"
                  strokeOpacity="0.5"
                />
                <rect x="4" y="4" width="31" height="25" rx="2" fill="#E41F25" />
                <path
                  d="M17.0352 15.3008C17.0039 14.9857 16.8698 14.7409 16.6328 14.5664C16.3958 14.3919 16.0742 14.3047 15.668 14.3047C15.3919 14.3047 15.1589 14.3437 14.9688 14.4219C14.7786 14.4974 14.6328 14.6029 14.5313 14.7383C14.4323 14.8737 14.3828 15.0273 14.3828 15.1992C14.3776 15.3424 14.4076 15.4674 14.4727 15.5742C14.5404 15.681 14.6328 15.7734 14.75 15.8516C14.8672 15.9271 15.0026 15.9935 15.1562 16.0508C15.3099 16.1055 15.474 16.1523 15.6484 16.1914L16.3672 16.3633C16.7161 16.4414 17.0365 16.5456 17.3281 16.6758C17.6198 16.806 17.8724 16.9661 18.0859 17.1562C18.2995 17.3464 18.4648 17.5703 18.582 17.8281C18.7018 18.0859 18.763 18.3815 18.7656 18.7148C18.763 19.2044 18.638 19.6289 18.3906 19.9883C18.1458 20.3451 17.7917 20.6224 17.3281 20.8203C16.8672 21.0156 16.3112 21.1133 15.6602 21.1133C15.0143 21.1133 14.4518 21.0143 13.9727 20.8164C13.4961 20.6185 13.1237 20.3255 12.8555 19.9375C12.5898 19.5469 12.4505 19.0638 12.4375 18.4883H14.0742C14.0924 18.7565 14.1693 18.9805 14.3047 19.1602C14.4427 19.3372 14.6263 19.4714 14.8555 19.5625C15.0872 19.651 15.349 19.6953 15.6406 19.6953C15.9271 19.6953 16.1758 19.6536 16.3867 19.5703C16.6003 19.487 16.7656 19.3711 16.8828 19.2227C17 19.0742 17.0586 18.9036 17.0586 18.7109C17.0586 18.5312 17.0052 18.3802 16.8984 18.2578C16.7943 18.1354 16.6406 18.0312 16.4375 17.9453C16.237 17.8594 15.9909 17.7812 15.6992 17.7109L14.8281 17.4922C14.1536 17.3281 13.6211 17.0716 13.2305 16.7227C12.8398 16.3737 12.6458 15.9036 12.6484 15.3125C12.6458 14.8281 12.7747 14.4049 13.0352 14.043C13.2982 13.681 13.6589 13.3984 14.1172 13.1953C14.5755 12.9922 15.0964 12.8906 15.6797 12.8906C16.2734 12.8906 16.7917 12.9922 17.2344 13.1953C17.6797 13.3984 18.026 13.681 18.2734 14.043C18.5208 14.4049 18.6484 14.8242 18.6562 15.3008H17.0352ZM19.9033 21V13H21.5947V16.5273H21.7002L24.5791 13H26.6064L23.6377 16.582L26.6416 21H24.6182L22.4268 17.7109L21.5947 18.7266V21H19.9033Z"
                  fill="white"
                />
              </svg>
            </button>

            <button
              type="button"
              className={styles.cartButton}
              aria-label="Відкрити кошик"
            >
              <span className={styles.cartButtonIcon} aria-hidden="true">
                <svg
                  width="15"
                  height="15"
                  viewBox="0 0 15 15"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path d="M14.4156 5H12.2467L11.7845 2.0875C11.6914 1.64684 11.4868 1.241 11.1926 0.913069C10.8984 0.585143 10.5254 0.347371 10.1134 0.225C9.69922 0.0852238 9.26808 0.00943739 8.83334 0H6.17849C5.74376 0.00943739 5.31261 0.0852238 4.89848 0.225C4.48643 0.347371 4.11348 0.585143 3.81925 0.913069C3.52502 1.241 3.32048 1.64684 3.22734 2.0875L2.76511 5H0.596196C0.502848 4.9994 0.410687 5.02207 0.327222 5.06616C0.243756 5.11025 0.171347 5.17451 0.115893 5.25371C0.0604396 5.33291 0.0235106 5.42481 0.00811501 5.52191C-0.0072806 5.61902 -0.000707254 5.71858 0.0272992 5.8125L2.25548 13.6875C2.36892 14.0679 2.59441 14.4003 2.8992 14.6363C3.20398 14.8724 3.57219 14.9998 3.95031 15H11.0615C11.4376 14.9971 11.8032 14.8685 12.1056 14.6327C12.408 14.3968 12.6317 14.0659 12.7445 13.6875L14.9727 5.8125C15.0004 5.71959 15.0071 5.62113 14.9924 5.52498C14.9776 5.42883 14.9417 5.33765 14.8876 5.25872C14.8335 5.17979 14.7626 5.11529 14.6807 5.07037C14.5988 5.02545 14.508 5.00135 14.4156 5ZM3.97402 5L4.40069 2.2875C4.44746 2.06603 4.55597 1.86437 4.71226 1.70845C4.86855 1.55253 5.06548 1.44946 5.27774 1.4125C5.5693 1.315 5.87271 1.26125 6.17849 1.25H8.83334C9.14387 1.26083 9.44807 1.315 9.74595 1.4125C9.95821 1.44946 10.1551 1.55253 10.3114 1.70845C10.4677 1.86437 10.5762 2.06603 10.623 2.2875L11.0378 5H3.92661H3.97402Z" />
                </svg>
              </span>
              <span className={styles.cartButtonBadge}>3</span>
            </button>

            <button
              type="button"
              className={styles.burgerButton}
              aria-label="Відкрити меню"
              aria-expanded={isMenuOpen}
              onClick={() => setIsMenuOpen((prev) => !prev)}
            >
              <span />
              <span />
              <span />
            </button>
          </div>
        </div>
      </header>
      {isMenuOpen && (
        <div className={styles.mobileMenu} aria-hidden={false}>
          <button
            type="button"
            className={styles.mobileMenuCloseButton}
            aria-label="Закрити меню"
            onClick={() => setIsMenuOpen(false)}
          >
            <span />
            <span />
          </button>
          <nav className={styles.mobileMenuNav} aria-label="Mobile navigation">
            <ul className={styles.headerNavList}>
              <li className={styles.headerNavItem}>
                <a
                  href="#about"
                  className={styles.headerNavLink}
                  onClick={() => setIsMenuOpen(false)}
                >
                  O NÁS
                </a>
              </li>
              <li className={styles.headerNavItem}>
                <a
                  href="#partners"
                  className={styles.headerNavLink}
                  onClick={() => setIsMenuOpen(false)}
                >
                  PARTNERI
                </a>
              </li>
              <li className={styles.headerNavItem}>
                <a
                  href="#products"
                  className={styles.headerNavLink}
                  onClick={() => setIsMenuOpen(false)}
                >
                  PRODUKTY
                </a>
              </li>
              <li className={styles.headerNavItem}>
                <a
                  href="#contact"
                  className={styles.headerNavLink}
                  onClick={() => setIsMenuOpen(false)}
                >
                  KONTAKT
                </a>
              </li>
            </ul>
          </nav>
        </div>
      )}
      <section id="about" className={styles.hero}>
        <div className={styles.heroFrame}>
          <h1 className={styles.heroTitle}>
            <span>ENERGIA PRE</span>
            <span className={styles.heroTitleAccent}>VÍŤAZOV</span>
          </h1>
          <p className={styles.heroSubtitle}>
            PRIDAJTE PRODUKTY DO ZOZNAMU A POŠLITE NÁM DOPYT
          </p>
          <button type="button" className={styles.heroCtaButton}>
            <span className={styles.heroCtaText}>VYBRAŤ PRÍCHUŤ</span>
          </button>
        </div>
      </section>
      <section id="partners" className={styles.alliance} aria-labelledby="alliance-heading">
        <h2 id="alliance-heading" className={styles.allianceTitle}>
          ALIANCIA <span className={styles.allianceTitleAccent}>SILNÝCH</span>
        </h2>

        <div className={styles.allianceCards}>
          <article className={styles.partnerCard}>
            <div className={styles.partnerCardInner}>
              <p className={styles.partnerBadgeRed}>HLAVNÝ PARTNER</p>
              <h3 className={styles.partnerTitle}>POWERPRO</h3>
              <p className={styles.partnerText}>
                Líder na ukrajinskom trhu športovej výživy. Od roku 2013 vytvárajú
                produkty na báze vysoko kvalitných európskych surovín. Ich tyčinky sú
                známe čistým zložením a vysokým obsahom bielkovín.
              </p>
              <a href="#" className={styles.partnerLink}>
                WEB VÝROBCU
              </a>
              <div
                className={`${styles.partnerDecoration} ${styles.partnerDecorationRed}`}
                aria-hidden="true"
              />
            </div>
          </article>

          <article className={styles.partnerCardYellow}>
            <div className={styles.partnerCardInner}>
              <p className={styles.partnerBadgeYellow}>INOVÁCIA</p>
              <h3 className={styles.partnerTitle}>FITWIN</h3>
              <p className={styles.partnerText}>
                Mladá a ambiciózna značka, ktorá mení pohľad na zdravé snacky. FitWin sa
                zameriava na dokonalú chuť bez pridaného cukru, čím pomáha športovcom
                dosahovať ciele s radosťou z každého sústa.
              </p>
              <a href="#" className={styles.partnerLink}>
                WEB FITWIN
              </a>
              <div
                className={`${styles.partnerDecoration} ${styles.partnerDecorationYellow}`}
                aria-hidden="true"
              />
            </div>
          </article>
        </div>
      </section>
      <section className={styles.powerSection}>
        <div className={styles.powerBackgroundWord} aria-hidden="true" />
        <div className={styles.powerStrip}>
          <div className={styles.powerStripInner} aria-hidden="true">
            <p className={styles.powerStripText}>
              <span>najlepšia bílkovina na slovensku •</span>
              <span>žiadny cukor •</span>
              <span>len čistá energia •</span>
              <span>palivo pre vaše ambície •</span>
            </p>
            <p className={styles.powerStripText}>
              <span>najlepšia bílkovina na slovensku •</span>
              <span>žiadny cukor •</span>
              <span>len čistá energia •</span>
              <span>palivo pre vaše ambície •</span>
            </p>
          </div>
        </div>
      </section>
      <section className={styles.flavorSection}>
        <h2 className={styles.flavorTitle}>
          <span>VYBERTE SI</span>
          <span className={styles.flavorTitleAccent}>SVOJU CHUŤ</span>
        </h2>
        <button type="button" className={styles.flavorButton}>
          <span className={styles.flavorButtonText}>ZOSTAVTE SI SVOJ BOX</span>
        </button>
      </section>
      <section id="products" className={styles.productsSection}>
        <div className={styles.productsGrid}>
          <article className={styles.productCard}>
            <span className={styles.productTag}>VYBRANÉ</span>
            <div className={styles.productImageWrapper}>
              <img
                src="/img/1.jpg"
                alt="EXTRA ČOKOLÁDA – syrovátková proteínová tyčinka"
                className={styles.productImage}
              />
            </div>
            <h3 className={styles.productTitle}>EXTRA ČOKOLÁDA</h3>
            <p className={styles.productSubtitle}>SYROVÁTKOVÁ PROTEÍNOVÁ TYČINKA</p>
            <div className={styles.productStats}>
              <div className={styles.productStatCard}>
                <span className={styles.productStatValue}>
                  <span className={styles.productStatNumber}>25</span>
                  <span className={styles.productStatUnit}>g</span>
                </span>
                <span className={styles.productStatLabel}>BIELOK</span>
              </div>
              <div className={styles.productStatCard}>
                <span className={styles.productStatValue}>
                  <span className={styles.productStatNumber}>0</span>
                  <span className={styles.productStatUnit}>g</span>
                </span>
                <span className={styles.productStatLabel}>CUKOR</span>
              </div>
              <div className={styles.productStatCard}>
                <span className={styles.productStatValue}>180</span>
                <span className={styles.productStatLabel}>KCAL</span>
              </div>
            </div>
            <button type="button" className={styles.productButton}>
              <span className={styles.productButtonText}>V zozname ✓</span>
            </button>
          </article>

          {Array.from({ length: 11 }).map((_, index) => {
            const isExtraForDesktop = index >= 7;
            return (
            <article
              className={`${styles.productCard} ${
                isExtraForDesktop ? styles.productCardExtra : ""
              }`}
              key={index + 2}
            >
              <div className={styles.productImageWrapper}>
                <img
                  src="/img/2.jpg"
                  alt="Proteínová tyčinka"
                  className={styles.productImage}
                />
              </div>
              <h3 className={styles.productTitle}>Banánový Sen</h3>
              <p className={styles.productSubtitle}>SYROVÁTKOVÁ PROTEÍNOVÁ TYČINKA</p>
              <div className={styles.productStats}>
                <div className={styles.productStatCard}>
                  <span className={styles.productStatValue}>
                    <span className={styles.productStatNumber}>25</span>
                    <span className={styles.productStatUnit}>g</span>
                  </span>
                  <span className={styles.productStatLabel}>BIELOK</span>
                </div>
                <div className={styles.productStatCard}>
                  <span className={styles.productStatValue}>
                    <span className={styles.productStatNumber}>0</span>
                    <span className={styles.productStatUnit}>g</span>
                  </span>
                  <span className={styles.productStatLabel}>CUKOR</span>
                </div>
                <div className={styles.productStatCard}>
                  <span className={styles.productStatValue}>180</span>
                  <span className={styles.productStatLabel}>KCAL</span>
                </div>
              </div>
              <button type="button" className={styles.productButtonSecondary}>
                <span className={styles.productButtonSecondaryText}>
                  Pridať do výberu • €115
                </span>
              </button>
            </article>
          )})}
        </div>
      </section>
      <section className={styles.moreProductsSection}>
        <button type="button" className={styles.moreProductsButton}>
          <span className={styles.moreProductsButtonText}>
            POZRIEŤ SI ĎALŠIE PRODUKTY
          </span>
        </button>
      </section>
      <section id="contact" className={styles.requestSection}>
        <div className={styles.requestBackgroundWord} aria-hidden="true" />
        <div className={styles.requestCard}>
          <h2 className={styles.requestTitle}>
            <span>DOKONČIŤ&nbsp;</span>
            <span className={styles.requestTitleAccent}>DOPYT</span>
          </h2>

          <div className={styles.requestProductsBlock}>
            <p className={styles.requestLabel}>VYBRANÉ PRODUKTY</p>
            <p className={styles.requestProducts}>
              Banánový Sen (1), Jahodový Mix (2), Extra Čokoláda (10), Zložený box
              (1),
              <br />
              Banánový Sen (1), Jahodový Mix (2), Extra Čokoláda (10), Zložený box
              (1)
            </p>
          </div>

          <form className={styles.requestForm}>
            <div className={styles.requestField}>
              <label className={styles.requestFieldLabel} htmlFor="request-name">
                MENO
              </label>
              <input
                id="request-name"
                name="name"
                type="text"
                className={styles.requestInput}
                defaultValue="Andrej"
              />
              <span className={styles.requestUnderlineYellow} aria-hidden="true" />
            </div>

            <div className={styles.requestField}>
              <label
                className={styles.requestFieldLabel}
                htmlFor="request-phone"
              >
                TELEFÓN (WHATSAPP/TELEGRAM)
              </label>
              <input
                id="request-phone"
                name="phone"
                type="tel"
                className={`${styles.requestInput} ${styles.requestInputMuted}`}
                defaultValue="+421"
              />
              <span className={styles.requestUnderlineGray} aria-hidden="true" />
            </div>

            <button type="submit" className={styles.requestSubmitButton}>
              <span className={styles.requestSubmitButtonText}>
                ODOSLAŤ DOPYT MANAŽÉROVI
              </span>
            </button>
          </form>
        </div>
      </section>
      {showScrollTop && (
        <button
          type="button"
          className={styles.scrollTopButton}
          aria-label="Scroll to top"
          onClick={handleScrollTopClick}
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="26"
            height="34"
            viewBox="0 0 26 34"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M14.926 0.821513C14.4152 0.295472 13.7228 0 13.0009 0C12.279 0 11.5866 0.295472 11.0758 0.821513L0.798165 11.4135C0.287109 11.9404 -7.61533e-09 12.6551 0 13.4004C7.61533e-09 14.1456 0.287109 14.8603 0.798165 15.3873C1.30922 15.9143 2.00236 16.2103 2.72511 16.2103C3.44785 16.2103 4.14099 15.9143 4.65204 15.3873L10.2767 9.58946V31.191C10.2767 31.936 10.5637 32.6505 11.0746 33.1772C11.5855 33.704 12.2784 34 13.0009 34C13.7234 34 14.4163 33.704 14.9272 33.1772C15.4381 32.6505 15.7251 31.936 15.7251 31.191V9.58946L21.348 15.3873C21.601 15.6482 21.9014 15.8552 22.232 15.9964C22.5627 16.1376 22.917 16.2103 23.2749 16.2103C23.6328 16.2103 23.9871 16.1376 24.3177 15.9964C24.6484 15.8552 24.9488 15.6482 25.2018 15.3873C25.4549 15.1264 25.6556 14.8166 25.7926 14.4757C25.9295 14.1348 26 13.7694 26 13.4004C26 13.0314 25.9295 12.666 25.7926 12.3251C25.6556 11.9842 25.4549 11.6744 25.2018 11.4135L14.926 0.821513Z"
              fill="#FEFEFE"
            />
          </svg>
        </button>
      )}
    </main>
      <footer className={styles.footer}>
        <div className={styles.footerInner}>
          <div className={styles.footerBackgroundWord} aria-hidden="true" />
          <div className={styles.footerLogoBlock}>
            <div className={styles.footerLogo}>
              <span className={styles.footerLogoMain}>PROTEIN</span>
              <span className={styles.footerLogoAccent}>BAR</span>
            </div>
            <div className={styles.footerPartnersRow}>
              <svg
                className={styles.footerPartnerLogo}
                width="264"
                height="64"
                viewBox="0 0 264 64"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
              >
                <path
                  d="M33.0149 14.8377H35.2328C37.1499 14.8377 40.3592 14.9136 38.1402 21.4884C35.7929 28.4217 32.7299 28.9876 29.7997 28.9894L28.2376 28.9876L33.0149 14.8377ZM25.6292 36.7067H28.3056C35.4686 36.7168 41.9767 30.4253 45.1657 20.9841C47.5008 14.0555 46.4254 10.8347 45.012 9.33845C43.3191 7.47178 40.243 7.33134 37.9711 7.33786L29.6918 7.32482C29.2396 7.33489 28.6387 7.46941 28.2045 8.76304L12.6441 54.8703C12.4248 55.5079 12.2595 56.2943 13.1682 56.2884L18.0111 56.2979C18.9188 56.2943 19.2878 55.5144 19.4983 54.8703L25.6292 36.7067Z"
                  fill="#FFEE00"
                />
                <path
                  d="M172.747 0.0434647L22.5095 -7.00189e-07L1.15771 63.9315L151.4 63.9774L241.491 64L262.842 0.070258L172.747 0.0434647Z"
                  stroke="#2B2B2A"
                  strokeWidth="2"
                />
                <path
                  d="M50.5411 49.8018C45.4469 49.8018 49.2289 37.7153 51.2091 31.8569C53.5458 24.9224 57.8369 13.8427 62.6808 13.8427C67.5266 13.8468 64.343 24.9247 61.9957 31.8522C60.0169 37.7212 55.6335 49.8018 50.5411 49.8018ZM69.1621 31.8599C70.9221 26.6462 77.5902 6.12593 65.2882 6.11763C52.9794 6.11704 45.7993 26.6433 44.0403 31.8599C42.2993 37.0065 35.6317 57.5132 47.9405 57.5215C60.2454 57.5215 67.4225 37.0148 69.1621 31.8599Z"
                  fill="#FFEE00"
                />
                <path
                  d="M115.335 9.38135C115.626 8.81424 115.782 8.52327 115.875 8.23409C116.046 7.73394 115.896 7.45305 115.517 7.38846L110.968 7.39261C109.912 7.10757 109.594 8.03913 109.251 8.74668L98.6835 31.2996C96.9245 35.011 95.6832 37.9455 92.9615 44.8089H92.8609C94.7677 37.3731 95.5699 33.8027 96.0129 31.296L99.8819 9.06787C99.9943 8.4255 100.259 7.3535 99.4035 7.3452L95.7173 7.35054C95.1129 7.3535 94.6389 7.70905 93.9067 9.13661L82.7915 31.2919C81.8624 33.1562 79.0755 38.8729 76.6149 44.8077H76.5123C77.6165 40.7941 79.3551 34.1553 79.9706 31.2919L84.5967 8.80416C84.9467 7.15735 84.5097 7.36535 83.8684 7.34402L79.2156 7.34105C78.7085 7.48387 78.3871 7.83824 78.2874 8.12387C78.1683 8.49068 78.0458 9.34639 77.8795 10.1274L69.0635 55.6705C68.9487 56.3105 68.8826 56.9576 69.7417 56.9547H74.3313C74.7358 56.9547 74.8861 57.0951 75.6212 55.677L87.8177 31.6551C88.8922 29.5088 91.4349 23.9325 93.2567 19.2942L93.3636 19.2889C91.5137 26.0824 90.7596 29.5123 90.342 31.6551L85.5608 55.6705C85.2798 57.0975 85.5341 56.9576 85.9371 56.9642L90.5797 56.9576C91.4325 56.9642 91.8 56.3212 92.1234 55.6735C115.031 9.7849 115.335 9.38135 115.335 9.38135Z"
                  fill="#FFEE00"
                />
                <path
                  d="M116.183 34.6658L124.665 34.6641C125.113 34.6593 125.715 34.5207 126.154 33.2353L127.79 28.382C128.009 27.7331 128.173 26.9467 127.266 26.9438L118.792 26.9402L122.797 15.0801L132.736 15.0848C133.49 15.0824 133.888 14.3654 134.058 14.0081L136.871 8.65102C137.022 8.35947 137.199 8.00687 137.142 7.71532C137.088 7.42969 136.856 7.36272 136.651 7.36036L119.55 7.35324C119.091 7.35087 118.492 7.49369 118.06 8.78732L102.491 54.8904C102.281 55.5334 102.115 56.3174 103.025 56.3209L119.368 56.334C119.819 56.3233 120.424 56.1775 120.862 54.8969L122.503 50.0341C122.936 48.7435 122.425 48.6101 121.967 48.6072H111.479L116.183 34.6658Z"
                  fill="#FFEE00"
                />
                <path
                  d="M140.559 28.5969L145.187 14.8754L147.057 14.8695C149.677 14.8713 152.503 15.0194 150.381 21.3056C148.115 28.0256 144.841 28.5963 141.863 28.5922L140.559 28.5969ZM138.021 36.105L140.441 36.1009L140.755 54.1033C140.86 55.8864 140.915 56.3273 141.868 56.3599L147.19 56.3439C147.588 56.2005 147.94 56.0553 148.112 55.5563C148.232 55.2037 148.151 54.844 148.142 54.2692L147.025 34.3889C149.474 32.9536 151.072 31.8147 152.803 29.6695C154.955 27.0194 156.371 23.884 157.34 21.0212C158.233 18.3794 159.43 14.0932 158.042 10.8742C156.629 7.72283 153.273 7.36549 150.141 7.36253H141.866C141.412 7.36253 140.809 7.50475 140.375 8.79127L124.813 54.9033C124.598 55.5433 124.426 56.3273 125.339 56.3338H130.181C131.088 56.3338 131.454 55.5468 131.673 54.9033L138.021 36.105Z"
                  fill="#FFEE00"
                />
                <path
                  d="M204.199 29.1784L208.033 17.8178H209.578C211.745 17.8178 214.083 17.9369 212.331 23.1488C210.451 28.7073 207.75 29.182 205.284 29.1784H204.199ZM202.099 35.3864L204.106 35.3905L204.364 50.2783C204.447 51.7627 204.494 52.1313 205.284 52.1538L209.686 52.1414C210.016 52.0199 210.309 51.9025 210.449 51.4871C210.547 51.1932 210.485 50.8987 210.476 50.4252L209.553 33.9731C211.583 32.7849 212.896 31.8451 214.332 30.0673C216.116 27.8806 217.29 25.2774 218.09 22.91C218.826 20.7174 219.812 17.1695 218.666 14.5094C217.506 11.9037 214.724 11.6074 212.128 11.6104H205.281C204.904 11.6074 204.408 11.7248 204.055 12.7903L191.167 50.9514C190.991 51.4812 190.854 52.1277 191.609 52.1277L195.615 52.1313C196.365 52.1277 196.673 51.4812 196.849 50.9443L202.099 35.3864Z"
                  fill="white"
                />
                <path
                  d="M186.765 17.8103L188.603 17.8127C190.188 17.8056 192.842 17.8731 191.006 23.3149C189.065 29.0512 186.527 29.5188 184.103 29.5247L182.812 29.5289L186.765 17.8103ZM180.656 35.914L182.869 35.9164C188.801 35.9164 194.181 30.7105 196.825 22.9013C198.758 17.1644 197.869 14.5001 196.697 13.2569C195.293 11.7155 192.748 11.6006 190.863 11.6023L184.018 11.5905C183.644 11.5946 183.141 11.7155 182.784 12.7828L169.901 50.9416C169.723 51.4684 169.592 52.125 170.341 52.1214L174.351 52.125C175.1 52.125 175.406 51.4684 175.583 50.9416L180.656 35.914Z"
                  fill="white"
                />
                <path
                  d="M222.751 46.7552C218.527 46.7498 221.653 36.7522 223.293 31.9036C225.225 26.1673 228.782 16.9981 232.794 16.9981C236.801 16.9981 234.168 26.162 232.229 31.9054C230.596 36.7593 226.964 46.7569 222.751 46.7552ZM238.158 31.9072C239.614 27.5889 245.141 10.604 234.953 10.6076C224.767 10.6023 218.822 27.5848 217.364 31.9054C215.929 36.156 210.406 53.1362 220.592 53.1392C230.782 53.1457 236.722 36.1726 238.158 31.9072Z"
                  fill="white"
                />
              </svg>
              <svg
                className={styles.footerPartnerLogo}
                width="264"
                height="118"
                viewBox="0 0 264 118"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
              >
                <path
                  d="M64.3354 3.71815C60.073 5.84414 57.1426 8.90026 52.081 17.0056C46.0871 26.3069 44.8883 27.5027 41.4251 27.5027C31.7015 27.5027 26.5067 34.0136 33.9659 36.804C35.8307 37.4683 37.2959 38.5313 37.2959 39.1957C37.2959 40.9231 15.4512 78.6595 11.4552 83.9745C7.72558 88.758 4.39559 89.821 1.5984 87.0306C0.399599 85.8348 0 86.2334 0 88.8909C0 96.5976 12.5208 99.388 19.7135 93.2758C23.7095 89.9539 33.1667 74.8062 44.6219 53.6791C51.415 41.1888 53.2798 39.4615 60.3394 39.4615C68.9974 39.4615 72.5938 31.0904 64.6018 29.6287C59.407 28.5657 59.0074 27.7685 61.9378 22.1877C65.2678 15.6769 70.1962 12.8865 78.055 12.8865C84.715 12.8865 85.2477 12.6208 86.0469 9.29889C88.0449 1.45927 75.391 -1.72972 64.3354 3.71815Z"
                  fill="#0A0A0A"
                />
                <path
                  d="M106.427 22.1875C98.035 30.9573 92.707 35.475 90.8423 35.475C87.6455 35.475 86.9795 37.9996 89.3771 40.3914C90.5759 41.5872 89.9099 43.5804 86.8463 48.3639C81.2519 57.1336 78.5879 63.7773 78.5879 69.3581C78.5879 77.8621 86.0471 81.7154 94.3054 77.4634C98.4346 75.3374 111.888 61.6513 111.888 59.5253C111.888 58.7281 108.158 60.1897 103.496 62.7143C98.8342 65.2389 94.5718 67.3649 94.039 67.3649C92.8402 67.3649 98.3014 57.0007 102.431 51.5528C106.027 46.7694 112.287 43.4475 117.882 43.4475C121.611 43.4475 126.54 39.1955 126.54 36.1394C126.54 34.9435 124.941 33.4819 123.077 32.8175C119.48 31.3559 119.48 31.4888 124.808 23.6491C126.54 21.1245 127.872 18.0684 127.872 16.7397C127.872 13.9493 123.343 8.90004 120.945 8.90004C120.013 8.90004 113.486 14.8794 106.427 22.1875Z"
                  fill="#0A0A0A"
                />
                <path
                  d="M77.1225 20.7262C72.9933 24.8453 71.7945 26.8384 72.1941 29.7617C72.4605 32.6849 73.3929 33.615 76.1901 33.8808C79.1205 34.2794 80.4525 33.3493 83.2497 28.9644C86.9792 23.5166 87.3788 16.8728 84.1821 15.8098C83.2497 15.5441 80.0529 17.6701 77.1225 20.7262Z"
                  fill="#0A0A0A"
                />
                <path
                  d="M221.378 21.6565C217.648 24.314 214.185 30.6919 215.25 33.3494C216.982 38.0001 224.841 34.4124 228.57 27.2372C232.167 20.3277 228.037 17.0058 221.378 21.6565Z"
                  fill="#0A0A0A"
                />
                <path
                  d="M146.387 33.4824C139.327 37.3358 126.407 57.5327 124.542 67.6312C123.743 71.4846 124.142 72.9462 126.407 75.2051C130.403 79.1913 132.667 78.7927 143.856 72.1489L153.846 66.3025L154.911 70.1558C156.909 77.7297 163.836 77.7297 174.891 70.1558C187.412 61.6518 201.398 42.9165 199.4 37.4686C197.802 33.4824 193.939 36.007 189.41 44.1124C185.414 51.4205 169.963 68.6942 167.565 68.6942C165.301 68.6942 166.766 65.5052 173.16 55.6725C184.082 39.3289 180.353 32.1536 167.432 44.3781C160.373 51.0219 146.253 62.0505 144.788 62.0505C144.389 62.0505 146.387 58.0642 149.317 53.015C155.711 41.9864 156.909 36.8043 153.846 33.7481C151.182 31.0906 150.915 31.0906 146.387 33.4824Z"
                  fill="#0A0A0A"
                />
                <path
                  d="M67.1324 40.1263C62.8701 44.3783 49.2837 72.282 49.2837 76.7997C49.2837 86.4996 58.8741 87.0311 68.0648 77.8627C73.526 72.4149 74.858 69.093 70.9952 70.6875C66.0668 72.6806 63.9356 72.9464 63.9356 71.4847C63.9356 70.5546 66.9992 64.3095 70.5956 57.5329C77.3888 44.9098 78.4544 41.1893 75.6572 38.3989C73.2596 36.0072 70.862 36.4058 67.1324 40.1263Z"
                  fill="#0A0A0A"
                />
                <path
                  d="M210.189 38.2656C207.125 39.993 190.742 63.3789 189.01 68.561C186.213 76.4007 191.541 79.9883 200.732 76.5335C204.861 75.0719 210.455 70.2884 210.455 68.2953C210.455 67.6309 208.724 67.498 206.459 68.0295C204.328 68.561 202.463 68.4282 202.463 67.7638C202.463 67.2323 206.06 61.6516 210.455 55.5393C218.581 44.1121 219.646 41.1888 216.849 38.3985C214.984 36.5382 213.253 36.4053 210.189 38.2656Z"
                  fill="#0A0A0A"
                />
                <path
                  d="M235.497 40.1261C232.167 41.9863 220.179 58.7285 215.25 68.2955C210.988 76.6666 213.386 83.9748 220.046 83.0446C222.044 82.7789 224.308 80.3871 227.105 75.3379C230.835 68.5613 241.357 59.26 243.089 60.9874C243.622 61.386 242.689 63.7778 241.224 66.1695C237.894 71.4845 237.628 78.9255 240.558 83.0446C244.288 88.4925 255.077 85.9679 261.071 78.394C264.401 74.142 262.536 72.6804 257.741 75.8694C249.483 81.3173 249.749 76.4009 258.54 62.1833C266.799 48.8958 266.399 48.0986 252.413 48.2314C242.823 48.2314 242.689 48.2314 243.888 45.1753C244.687 43.0493 244.421 41.5877 242.956 40.1261C240.425 37.7343 240.025 37.7343 235.497 40.1261Z"
                  fill="#0A0A0A"
                />
                <path
                  d="M131.868 81.9816C108.957 83.4433 88.8443 86.2336 67.932 90.7514C52.0812 94.339 22.1113 103.507 18.6481 106.032C17.0497 107.095 17.1829 107.228 19.3141 106.696C45.288 100.053 66.4668 96.0664 87.7787 93.9404C104.828 92.3459 148.518 92.213 169.83 93.9404C196.203 96.0664 248.817 96.9965 246.286 95.402C242.557 93.0102 220.046 87.4295 203.13 84.6391C183.682 81.4501 157.575 80.52 131.868 81.9816Z"
                  fill="#0A0A0A"
                />
              </svg>
            </div>
            <p className={styles.footerTagline}>
              Vytvárame palivo pre vaše úspechy. Žiadne kompromisy, len výsledky.
            </p>
            <div className={styles.footerSocialRowDesktop}>
              <button
                type="button"
                className={`${styles.footerSocialButton} ${styles.footerSocialButtonRed}`}
                aria-label="Instagram"
              >
                <svg
                  width="26"
                  height="26"
                  viewBox="0 0 26 26"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  aria-hidden="true"
                >
                  <path
                    d="M12.9965 8.66482C10.6094 8.66482 8.66141 10.6129 8.66141 13C8.66141 15.3871 10.6094 17.3352 12.9965 17.3352C15.3836 17.3352 17.3316 15.3871 17.3316 13C17.3316 10.6129 15.3836 8.66482 12.9965 8.66482ZM25.9985 13C25.9985 11.2048 26.0148 9.42584 25.914 7.63387C25.8132 5.55247 25.3384 3.70522 23.8164 2.18319C22.2911 0.657911 20.4471 0.186343 18.3658 0.0855245C16.5706 -0.0152936 14.7917 0.000967424 12.9998 0.000967436C11.2046 0.000967449 9.42566 -0.0152936 7.63373 0.0855246C5.55236 0.186343 3.70515 0.661163 2.18315 2.18319C0.657899 3.70847 0.186339 5.55247 0.0855229 7.63387C-0.0152933 9.42909 0.000967406 11.208 0.000967418 13C0.00096743 14.792 -0.0152933 16.5742 0.085523 18.3661C0.186339 20.4475 0.661151 22.2948 2.18315 23.8168C3.7084 25.3421 5.55236 25.8137 7.63373 25.9145C9.42891 26.0153 11.2078 25.999 12.9998 25.999C14.7949 25.999 16.5739 26.0153 18.3658 25.9145C20.4472 25.8137 22.2944 25.3388 23.8164 23.8168C25.3416 22.2915 25.8132 20.4475 25.914 18.3661C26.0181 16.5742 25.9985 14.7952 25.9985 13ZM12.9965 19.6703C9.30533 19.6703 6.32637 16.6912 6.32637 13C6.32637 9.30876 9.30533 6.32974 12.9965 6.32974C16.6877 6.32974 19.6666 9.30876 19.6666 13C19.6666 16.6912 16.6877 19.6703 12.9965 19.6703ZM19.9398 7.61436C19.078 7.61436 18.382 6.91839 18.382 6.05656C18.382 5.19473 19.078 4.49876 19.9398 4.49876C20.8016 4.49876 21.4976 5.19473 21.4976 6.05656C21.4978 6.2612 21.4577 6.46389 21.3795 6.65301C21.3013 6.84212 21.1866 7.01396 21.0419 7.15866C20.8972 7.30337 20.7254 7.41811 20.5363 7.4963C20.3471 7.5745 20.1445 7.61462 19.9398 7.61436Z"
                    fill="#FEFEFE"
                  />
                </svg>
              </button>
              <button
                type="button"
                className={styles.footerSocialButton}
                aria-label="Facebook"
              >
                <svg
                  width="26"
                  height="26"
                  viewBox="0 0 26 26"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  aria-hidden="true"
                >
                  <g clipPath="url(#clip0_1_1113)">
                    <path
                      d="M14.95 26C21.2043 25.0535 26 19.6268 26 13.0732C26 5.85288 20.1799 0 13 0C5.8201 0 0 5.85288 0 13.0732C0 19.6268 4.7957 25.0548 11.05 26V16.9952H9.1C8.58283 16.9952 8.08684 16.7886 7.72114 16.4208C7.35545 16.0531 7.15 15.5543 7.15 15.0342C7.15 14.5141 7.35545 14.0153 7.72114 13.6476C8.08684 13.2798 8.58283 13.0732 9.1 13.0732H11.05V10.4586C11.05 9.24504 11.5294 8.08121 12.3827 7.22311C13.236 6.36502 14.3933 5.88294 15.6 5.88294H16.25C16.7672 5.88294 17.2632 6.08955 17.6289 6.4573C17.9946 6.82506 18.2 7.32384 18.2 7.84393C18.2 8.36401 17.9946 8.86279 17.6289 9.23055C17.2632 9.5983 16.7672 9.80491 16.25 9.80491H15.6C15.4276 9.80491 15.2623 9.87377 15.1404 9.99636C15.0185 10.1189 14.95 10.2852 14.95 10.4586V13.0732H16.9C17.4172 13.0732 17.9132 13.2798 18.2789 13.6476C18.6446 14.0153 18.85 14.5141 18.85 15.0342C18.85 15.5543 18.6446 16.0531 18.2789 16.4208C17.9132 16.7886 17.4172 16.9952 16.9 16.9952H14.95V26Z"
                      fill="#0D0D0D"
                    />
                  </g>
                  <defs>
                    <clipPath id="clip0_1_1113">
                      <rect width="26" height="26" fill="white" />
                    </clipPath>
                  </defs>
                </svg>
              </button>
              <button
                type="button"
                className={styles.footerSocialButton}
                aria-label="TikTok"
              >
                <svg
                  width="26"
                  height="26"
                  viewBox="0 0 26 26"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  aria-hidden="true"
                >
                  <g clipPath="url(#clip0_1_1119)">
                    <g clipPath="url(#clip1_1_1119)">
                      <path
                        fillRule="evenodd"
                        clipRule="evenodd"
                        d="M6.56163 0.433333C8.63007 0.202222 10.789 0 13 0C15.211 0 17.3699 0.202222 19.4384 0.433333C21.0105 0.613601 22.475 1.3219 23.5924 2.44243C24.7098 3.56296 25.4139 5.02943 25.5898 6.60207C25.8113 8.66089 26 10.8044 26 13C26 15.1956 25.8113 17.3391 25.5898 19.3979C25.4139 20.9706 24.7098 22.437 23.5924 23.5576C22.475 24.6781 21.0105 25.3864 19.4384 25.5667C17.3699 25.7978 15.211 26 13 26C10.789 26 8.63007 25.7978 6.56163 25.5667C4.98949 25.3864 3.52501 24.6781 2.40762 23.5576C1.29024 22.437 0.586065 20.9706 0.410222 19.3979C0.188741 17.3391 0 15.1956 0 13C0 10.8044 0.188741 8.66089 0.410222 6.60207C0.586065 5.02943 1.29024 3.56296 2.40762 2.44243C3.52501 1.3219 4.98949 0.613601 6.56163 0.433333ZM15.5653 5.06904C15.4988 4.78087 15.3286 4.52726 15.0871 4.35659C14.8455 4.18593 14.5496 4.11016 14.2558 4.14373C13.962 4.17731 13.6908 4.31788 13.494 4.53862C13.2972 4.75937 13.1885 5.04485 13.1887 5.34059V16.4667C13.1887 17.0578 13.0134 17.6357 12.685 18.1273C12.3566 18.6188 11.8897 19.0019 11.3436 19.2282C10.7974 19.4544 10.1964 19.5136 9.61657 19.3983C9.03676 19.2829 8.50416 18.9983 8.08614 18.5802C7.66811 18.1622 7.38343 17.6296 7.2681 17.0498C7.15277 16.47 7.21196 15.869 7.43819 15.3228C7.66443 14.7766 8.04754 14.3098 8.53908 13.9814C9.03063 13.6529 9.60853 13.4776 10.1997 13.4776C10.5189 13.4776 10.8251 13.3508 11.0509 13.1251C11.2766 12.8993 11.4034 12.5932 11.4034 12.2739C11.4034 11.9547 11.2766 11.6485 11.0509 11.4228C10.8251 11.197 10.5189 11.0702 10.1997 11.0702C9.13239 11.0702 8.08904 11.3867 7.2016 11.9797C6.31416 12.5727 5.62248 13.4155 5.21404 14.4015C4.80559 15.3876 4.69873 16.4727 4.90695 17.5195C5.11517 18.5663 5.62914 19.5278 6.38384 20.2825C7.13855 21.0372 8.1001 21.5512 9.14691 21.7594C10.1937 21.9676 11.2788 21.8608 12.2648 21.4523C13.2509 21.0439 14.0937 20.3522 14.6867 19.4648C15.2797 18.5773 15.5961 17.534 15.5961 16.4667V9.74518C16.7517 10.7274 18.2424 11.2667 19.9911 11.2667C20.3104 11.2667 20.6165 11.1398 20.8423 10.9141C21.068 10.6884 21.1948 10.3822 21.1948 10.063C21.1948 9.74372 21.068 9.43755 20.8423 9.21182C20.6165 8.98608 20.3104 8.85926 19.9911 8.85926C18.72 8.85926 17.7763 8.46637 17.081 7.84815C16.3723 7.21644 15.8465 6.27659 15.5653 5.06904Z"
                        fill="#0D0D0D"
                      />
                    </g>
                  </g>
                  <defs>
                    <clipPath id="clip0_1_1119">
                      <rect width="26" height="26" fill="white" />
                    </clipPath>
                    <clipPath id="clip1_1_1119">
                      <rect width="26" height="26" fill="white" />
                    </clipPath>
                  </defs>
                </svg>
              </button>
            </div>
          </div>

          <div className={styles.footerPartnersRowDesktop}>
            <svg
              className={styles.footerPartnerLogo}
              width="264"
              height="64"
              viewBox="0 0 264 64"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
            >
              <path
                d="M33.0149 14.8377H35.2328C37.1499 14.8377 40.3592 14.9136 38.1402 21.4884C35.7929 28.4217 32.7299 28.9876 29.7997 28.9894L28.2376 28.9876L33.0149 14.8377ZM25.6292 36.7067H28.3056C35.4686 36.7168 41.9767 30.4253 45.1657 20.9841C47.5008 14.0555 46.4254 10.8347 45.012 9.33845C43.3191 7.47178 40.243 7.33134 37.9711 7.33786L29.6918 7.32482C29.2396 7.33489 28.6387 7.46941 28.2045 8.76304L12.6441 54.8703C12.4248 55.5079 12.2595 56.2943 13.1682 56.2884L18.0111 56.2979C18.9188 56.2943 19.2878 55.5144 19.4983 54.8703L25.6292 36.7067Z"
                fill="#FFEE00"
              />
              <path
                d="M172.747 0.0434647L22.5095 -7.00189e-07L1.15771 63.9315L151.4 63.9774L241.491 64L262.842 0.070258L172.747 0.0434647Z"
                stroke="#2B2B2A"
                strokeWidth="2"
              />
              <path
                d="M50.5411 49.8018C45.4469 49.8018 49.2289 37.7153 51.2091 31.8569C53.5458 24.9224 57.8369 13.8427 62.6808 13.8427C67.5266 13.8468 64.343 24.9247 61.9957 31.8522C60.0169 37.7212 55.6335 49.8018 50.5411 49.8018ZM69.1621 31.8599C70.9221 26.6462 77.5902 6.12593 65.2882 6.11763C52.9794 6.11704 45.7993 26.6433 44.0403 31.8599C42.2993 37.0065 35.6317 57.5132 47.9405 57.5215C60.2454 57.5215 67.4225 37.0148 69.1621 31.8599Z"
                fill="#FFEE00"
              />
              <path
                d="M115.335 9.38135C115.626 8.81424 115.782 8.52327 115.875 8.23409C116.046 7.73394 115.896 7.45305 115.517 7.38846L110.968 7.39261C109.912 7.10757 109.594 8.03913 109.251 8.74668L98.6835 31.2996C96.9245 35.011 95.6832 37.9455 92.9615 44.8089H92.8609C94.7677 37.3731 95.5699 33.8027 96.0129 31.296L99.8819 9.06787C99.9943 8.4255 100.259 7.3535 99.4035 7.3452L95.7173 7.35054C95.1129 7.3535 94.6389 7.70905 93.9067 9.13661L82.7915 31.2919C81.8624 33.1562 79.0755 38.8729 76.6149 44.8077H76.5123C77.6165 40.7941 79.3551 34.1553 79.9706 31.2919L84.5967 8.80416C84.9467 7.15735 84.5097 7.36535 83.8684 7.34402L79.2156 7.34105C78.7085 7.48387 78.3871 7.83824 78.2874 8.12387C78.1683 8.49068 78.0458 9.34639 77.8795 10.1274L69.0635 55.6705C68.9487 56.3105 68.8826 56.9576 69.7417 56.9547H74.3313C74.7358 56.9547 74.8861 57.0951 75.6212 55.677L87.8177 31.6551C88.8922 29.5088 91.4349 23.9325 93.2567 19.2942L93.3636 19.2889C91.5137 26.0824 90.7596 29.5123 90.342 31.6551L85.5608 55.6705C85.2798 57.0975 85.5341 56.9576 85.9371 56.9642L90.5797 56.9576C91.4325 56.9642 91.8 56.3212 92.1234 55.6735C115.031 9.7849 115.335 9.38135 115.335 9.38135Z"
                fill="#FFEE00"
              />
              <path
                d="M116.183 34.6658L124.665 34.6641C125.113 34.6593 125.715 34.5207 126.154 33.2353L127.79 28.382C128.009 27.7331 128.173 26.9467 127.266 26.9438L118.792 26.9402L122.797 15.0801L132.736 15.0848C133.49 15.0824 133.888 14.3654 134.058 14.0081L136.871 8.65102C137.022 8.35947 137.199 8.00687 137.142 7.71532C137.088 7.42969 136.856 7.36272 136.651 7.36036L119.55 7.35324C119.091 7.35087 118.492 7.49369 118.06 8.78732L102.491 54.8904C102.281 55.5334 102.115 56.3174 103.025 56.3209L119.368 56.334C119.819 56.3233 120.424 56.1775 120.862 54.8969L122.503 50.0341C122.936 48.7435 122.425 48.6101 121.967 48.6072H111.479L116.183 34.6658Z"
                fill="#FFEE00"
              />
              <path
                d="M140.559 28.5969L145.187 14.8754L147.057 14.8695C149.677 14.8713 152.503 15.0194 150.381 21.3056C148.115 28.0256 144.841 28.5963 141.863 28.5922L140.559 28.5969ZM138.021 36.105L140.441 36.1009L140.755 54.1033C140.86 55.8864 140.915 56.3273 141.868 56.3599L147.19 56.3439C147.588 56.2005 147.94 56.0553 148.112 55.5563C148.232 55.2037 148.151 54.844 148.142 54.2692L147.025 34.3889C149.474 32.9536 151.072 31.8147 152.803 29.6695C154.955 27.0194 156.371 23.884 157.34 21.0212C158.233 18.3794 159.43 14.0932 158.042 10.8742C156.629 7.72283 153.273 7.36549 150.141 7.36253H141.866C141.412 7.36253 140.809 7.50475 140.375 8.79127L124.813 54.9033C124.598 55.5433 124.426 56.3273 125.339 56.3338H130.181C131.088 56.3338 131.454 55.5468 131.673 54.9033L138.021 36.105Z"
                fill="#FFEE00"
              />
              <path
                d="M204.199 29.1784L208.033 17.8178H209.578C211.745 17.8178 214.083 17.9369 212.331 23.1488C210.451 28.7073 207.75 29.182 205.284 29.1784H204.199ZM202.099 35.3864L204.106 35.3905L204.364 50.2783C204.447 51.7627 204.494 52.1313 205.284 52.1538L209.686 52.1414C210.016 52.0199 210.309 51.9025 210.449 51.4871C210.547 51.1932 210.485 50.8987 210.476 50.4252L209.553 33.9731C211.583 32.7849 212.896 31.8451 214.332 30.0673C216.116 27.8806 217.29 25.2774 218.09 22.91C218.826 20.7174 219.812 17.1695 218.666 14.5094C217.506 11.9037 214.724 11.6074 212.128 11.6104H205.281C204.904 11.6074 204.408 11.7248 204.055 12.7903L191.167 50.9514C190.991 51.4812 190.854 52.1277 191.609 52.1277L195.615 52.1313C196.365 52.1277 196.673 51.4812 196.849 50.9443L202.099 35.3864Z"
                fill="white"
              />
              <path
                d="M186.765 17.8103L188.603 17.8127C190.188 17.8056 192.842 17.8731 191.006 23.3149C189.065 29.0512 186.527 29.5188 184.103 29.5247L182.812 29.5289L186.765 17.8103ZM180.656 35.914L182.869 35.9164C188.801 35.9164 194.181 30.7105 196.825 22.9013C198.758 17.1644 197.869 14.5001 196.697 13.2569C195.293 11.7155 192.748 11.6006 190.863 11.6023L184.018 11.5905C183.644 11.5946 183.141 11.7155 182.784 12.7828L169.901 50.9416C169.723 51.4684 169.592 52.125 170.341 52.1214L174.351 52.125C175.1 52.125 175.406 51.4684 175.583 50.9416L180.656 35.914Z"
                fill="white"
              />
              <path
                d="M222.751 46.7552C218.527 46.7498 221.653 36.7522 223.293 31.9036C225.225 26.1673 228.782 16.9981 232.794 16.9981C236.801 16.9981 234.168 26.162 232.229 31.9054C230.596 36.7593 226.964 46.7569 222.751 46.7552ZM238.158 31.9072C239.614 27.5889 245.141 10.604 234.953 10.6076C224.767 10.6023 218.822 27.5848 217.364 31.9054C215.929 36.156 210.406 53.1362 220.592 53.1392C230.782 53.1457 236.722 36.1726 238.158 31.9072Z"
                fill="white"
              />
            </svg>
            <svg
              className={styles.footerPartnerLogo}
              width="264"
              height="118"
              viewBox="0 0 264 118"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
            >
              <path
                d="M64.3354 3.71815C60.073 5.84414 57.1426 8.90026 52.081 17.0056C46.0871 26.3069 44.8883 27.5027 41.4251 27.5027C31.7015 27.5027 26.5067 34.0136 33.9659 36.804C35.8307 37.4683 37.2959 38.5313 37.2959 39.1957C37.2959 40.9231 15.4512 78.6595 11.4552 83.9745C7.72558 88.758 4.39559 89.821 1.5984 87.0306C0.399599 85.8348 0 86.2334 0 88.8909C0 96.5976 12.5208 99.388 19.7135 93.2758C23.7095 89.9539 33.1667 74.8062 44.6219 53.6791C51.415 41.1888 53.2798 39.4615 60.3394 39.4615C68.9974 39.4615 72.5938 31.0904 64.6018 29.6287C59.407 28.5657 59.0074 27.7685 61.9378 22.1877C65.2678 15.6769 70.1962 12.8865 78.055 12.8865C84.715 12.8865 85.2477 12.6208 86.0469 9.29889C88.0449 1.45927 75.391 -1.72972 64.3354 3.71815Z"
                fill="#0A0A0A"
              />
              <path
                d="M106.427 22.1875C98.035 30.9573 92.707 35.475 90.8423 35.475C87.6455 35.475 86.9795 37.9996 89.3771 40.3914C90.5759 41.5872 89.9099 43.5804 86.8463 48.3639C81.2519 57.1336 78.5879 63.7773 78.5879 69.3581C78.5879 77.8621 86.0471 81.7154 94.3054 77.4634C98.4346 75.3374 111.888 61.6513 111.888 59.5253C111.888 58.7281 108.158 60.1897 103.496 62.7143C98.8342 65.2389 94.5718 67.3649 94.039 67.3649C92.8402 67.3649 98.3014 57.0007 102.431 51.5528C106.027 46.7694 112.287 43.4475 117.882 43.4475C121.611 43.4475 126.54 39.1955 126.54 36.1394C126.54 34.9435 124.941 33.4819 123.077 32.8175C119.48 31.3559 119.48 31.4888 124.808 23.6491C126.54 21.1245 127.872 18.0684 127.872 16.7397C127.872 13.9493 123.343 8.90004 120.945 8.90004C120.013 8.90004 113.486 14.8794 106.427 22.1875Z"
                fill="#0A0A0A"
              />
              <path
                d="M77.1225 20.7262C72.9933 24.8453 71.7945 26.8384 72.1941 29.7617C72.4605 32.6849 73.3929 33.615 76.1901 33.8808C79.1205 34.2794 80.4525 33.3493 83.2497 28.9644C86.9792 23.5166 87.3788 16.8728 84.1821 15.8098C83.2497 15.5441 80.0529 17.6701 77.1225 20.7262Z"
                fill="#0A0A0A"
              />
              <path
                d="M221.378 21.6565C217.648 24.314 214.185 30.6919 215.25 33.3494C216.982 38.0001 224.841 34.4124 228.57 27.2372C232.167 20.3277 228.037 17.0058 221.378 21.6565Z"
                fill="#0A0A0A"
              />
              <path
                d="M146.387 33.4824C139.327 37.3358 126.407 57.5327 124.542 67.6312C123.743 71.4846 124.142 72.9462 126.407 75.2051C130.403 79.1913 132.667 78.7927 143.856 72.1489L153.846 66.3025L154.911 70.1558C156.909 77.7297 163.836 77.7297 174.891 70.1558C187.412 61.6518 201.398 42.9165 199.4 37.4686C197.802 33.4824 193.939 36.007 189.41 44.1124C185.414 51.4205 169.963 68.6942 167.565 68.6942C165.301 68.6942 166.766 65.5052 173.16 55.6725C184.082 39.3289 180.353 32.1536 167.432 44.3781C160.373 51.0219 146.253 62.0505 144.788 62.0505C144.389 62.0505 146.387 58.0642 149.317 53.015C155.711 41.9864 156.909 36.8043 153.846 33.7481C151.182 31.0906 150.915 31.0906 146.387 33.4824Z"
                fill="#0A0A0A"
              />
              <path
                d="M67.1324 40.1263C62.8701 44.3783 49.2837 72.282 49.2837 76.7997C49.2837 86.4996 58.8741 87.0311 68.0648 77.8627C73.526 72.4149 74.858 69.093 70.9952 70.6875C66.0668 72.6806 63.9356 72.9464 63.9356 71.4847C63.9356 70.5546 66.9992 64.3095 70.5956 57.5329C77.3888 44.9098 78.4544 41.1893 75.6572 38.3989C73.2596 36.0072 70.862 36.4058 67.1324 40.1263Z"
                fill="#0A0A0A"
              />
              <path
                d="M210.189 38.2656C207.125 39.993 190.742 63.3789 189.01 68.561C186.213 76.4007 191.541 79.9883 200.732 76.5335C204.861 75.0719 210.455 70.2884 210.455 68.2953C210.455 67.6309 208.724 67.498 206.459 68.0295C204.328 68.561 202.463 68.4282 202.463 67.7638C202.463 67.2323 206.06 61.6516 210.455 55.5393C218.581 44.1121 219.646 41.1888 216.849 38.3985C214.984 36.5382 213.253 36.4053 210.189 38.2656Z"
                fill="#0A0A0A"
              />
              <path
                d="M235.497 40.1261C232.167 41.9863 220.179 58.7285 215.25 68.2955C210.988 76.6666 213.386 83.9748 220.046 83.0446C222.044 82.7789 224.308 80.3871 227.105 75.3379C230.835 68.5613 241.357 59.26 243.089 60.9874C243.622 61.386 242.689 63.7778 241.224 66.1695C237.894 71.4845 237.628 78.9255 240.558 83.0446C244.288 88.4925 255.077 85.9679 261.071 78.394C264.401 74.142 262.536 72.6804 257.741 75.8694C249.483 81.3173 249.749 76.4009 258.54 62.1833C266.799 48.8958 266.399 48.0986 252.413 48.2314C242.823 48.2314 242.689 48.2314 243.888 45.1753C244.687 43.0493 244.421 41.5877 242.956 40.1261C240.425 37.7343 240.025 37.7343 235.497 40.1261Z"
                fill="#0A0A0A"
              />
              <path
                d="M131.868 81.9816C108.957 83.4433 88.8443 86.2336 67.932 90.7514C52.0812 94.339 22.1113 103.507 18.6481 106.032C17.0497 107.095 17.1829 107.228 19.3141 106.696C45.288 100.053 66.4668 96.0664 87.7787 93.9404C104.828 92.3459 148.518 92.213 169.83 93.9404C196.203 96.0664 248.817 96.9965 246.286 95.402C242.557 93.0102 220.046 87.4295 203.13 84.6391C183.682 81.4501 157.575 80.52 131.868 81.9816Z"
                fill="#0A0A0A"
              />
            </svg>
          </div>

          <div className={styles.footerColumns}>
            <div className={styles.footerColumn}>
              <h2 className={styles.footerHeading}>NAVIGÁCIA</h2>
              <ul className={styles.footerNavList}>
                <li>
                  <a href="#about" className={styles.footerNavLinkActive}>
                    O nás
                  </a>
                </li>
                <li>
                  <a href="#partners" className={styles.footerNavLink}>
                    Partneri
                  </a>
                </li>
                <li>
                  <a href="#products" className={styles.footerNavLink}>
                    Produkty
                  </a>
                </li>
                <li>
                  <a href="#contact" className={styles.footerNavLink}>
                    Kontakt
                  </a>
                </li>
              </ul>
            </div>

            <div className={styles.footerColumn}>
              <h2 className={styles.footerHeading}>SPOJENIE</h2>
              <a
                href="mailto:proteininfo@gmail.com"
                className={styles.footerContactLink}
              >
                proteininfo@gmail.com
              </a>
              <a href="tel:+421917874360" className={styles.footerContactLink}>
                +421 917 874 360
              </a>
              <button type="button" className={styles.footerCallButton}>
                <span className={styles.footerCallButtonText}>
                  Objednať hovor →
                </span>
              </button>
            </div>
          </div>

          <div className={styles.footerSocialRow}>
            <button
              type="button"
              className={`${styles.footerSocialButton} ${styles.footerSocialButtonRed}`}
              aria-label="Instagram"
            >
              <svg
                width="26"
                height="26"
                viewBox="0 0 26 26"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
              >
                <path
                  d="M12.9965 8.66482C10.6094 8.66482 8.66141 10.6129 8.66141 13C8.66141 15.3871 10.6094 17.3352 12.9965 17.3352C15.3836 17.3352 17.3316 15.3871 17.3316 13C17.3316 10.6129 15.3836 8.66482 12.9965 8.66482ZM25.9985 13C25.9985 11.2048 26.0148 9.42584 25.914 7.63387C25.8132 5.55247 25.3384 3.70522 23.8164 2.18319C22.2911 0.657911 20.4471 0.186343 18.3658 0.0855245C16.5706 -0.0152936 14.7917 0.000967424 12.9998 0.000967436C11.2046 0.000967449 9.42566 -0.0152936 7.63373 0.0855246C5.55236 0.186343 3.70515 0.661163 2.18315 2.18319C0.657899 3.70847 0.186339 5.55247 0.0855229 7.63387C-0.0152933 9.42909 0.000967406 11.208 0.000967418 13C0.00096743 14.792 -0.0152933 16.5742 0.085523 18.3661C0.186339 20.4475 0.661151 22.2948 2.18315 23.8168C3.7084 25.3421 5.55236 25.8137 7.63373 25.9145C9.42891 26.0153 11.2078 25.999 12.9998 25.999C14.7949 25.999 16.5739 26.0153 18.3658 25.9145C20.4472 25.8137 22.2944 25.3388 23.8164 23.8168C25.3416 22.2915 25.8132 20.4475 25.914 18.3661C26.0181 16.5742 25.9985 14.7952 25.9985 13ZM12.9965 19.6703C9.30533 19.6703 6.32637 16.6912 6.32637 13C6.32637 9.30876 9.30533 6.32974 12.9965 6.32974C16.6877 6.32974 19.6666 9.30876 19.6666 13C19.6666 16.6912 16.6877 19.6703 12.9965 19.6703ZM19.9398 7.61436C19.078 7.61436 18.382 6.91839 18.382 6.05656C18.382 5.19473 19.078 4.49876 19.9398 4.49876C20.8016 4.49876 21.4976 5.19473 21.4976 6.05656C21.4978 6.2612 21.4577 6.46389 21.3795 6.65301C21.3013 6.84212 21.1866 7.01396 21.0419 7.15866C20.8972 7.30337 20.7254 7.41811 20.5363 7.4963C20.3471 7.5745 20.1445 7.61462 19.9398 7.61436Z"
                  fill="#FEFEFE"
                />
              </svg>
            </button>
            <button
              type="button"
              className={styles.footerSocialButton}
              aria-label="Facebook"
            >
              <svg
                width="26"
                height="26"
                viewBox="0 0 26 26"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
              >
                <g clipPath="url(#clip0_1_1113)">
                  <path
                    d="M14.95 26C21.2043 25.0535 26 19.6268 26 13.0732C26 5.85288 20.1799 0 13 0C5.8201 0 0 5.85288 0 13.0732C0 19.6268 4.7957 25.0548 11.05 26V16.9952H9.1C8.58283 16.9952 8.08684 16.7886 7.72114 16.4208C7.35545 16.0531 7.15 15.5543 7.15 15.0342C7.15 14.5141 7.35545 14.0153 7.72114 13.6476C8.08684 13.2798 8.58283 13.0732 9.1 13.0732H11.05V10.4586C11.05 9.24504 11.5294 8.08121 12.3827 7.22311C13.236 6.36502 14.3933 5.88294 15.6 5.88294H16.25C16.7672 5.88294 17.2632 6.08955 17.6289 6.4573C17.9946 6.82506 18.2 7.32384 18.2 7.84393C18.2 8.36401 17.9946 8.86279 17.6289 9.23055C17.2632 9.5983 16.7672 9.80491 16.25 9.80491H15.6C15.4276 9.80491 15.2623 9.87377 15.1404 9.99636C15.0185 10.1189 14.95 10.2852 14.95 10.4586V13.0732H16.9C17.4172 13.0732 17.9132 13.2798 18.2789 13.6476C18.6446 14.0153 18.85 14.5141 18.85 15.0342C18.85 15.5543 18.6446 16.0531 18.2789 16.4208C17.9132 16.7886 17.4172 16.9952 16.9 16.9952H14.95V26Z"
                    fill="#0D0D0D"
                  />
                </g>
                <defs>
                  <clipPath id="clip0_1_1113">
                    <rect width="26" height="26" fill="white" />
                  </clipPath>
                </defs>
              </svg>
            </button>
            <button
              type="button"
              className={styles.footerSocialButton}
              aria-label="Telegram"
            >
              <svg
                width="26"
                height="26"
                viewBox="0 0 26 26"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
              >
                <g clipPath="url(#clip0_1_1116)">
                  <path
                    d="M12.9393 0C9.50204 0.0160409 6.21101 1.39276 3.78614 3.82899C1.36127 6.26523 -3.74281e-05 9.56267 7.71805e-10 13C7.71811e-10 16.4478 1.36964 19.7544 3.80761 22.1924C6.24558 24.6304 9.55219 26 13 26C16.4478 26 19.7544 24.6304 22.1924 22.1924C24.6304 19.7544 26 16.4478 26 13C26 9.55219 24.6304 6.24558 22.1924 3.80761C19.7544 1.36964 16.4478 0 13 0L12.9393 0ZM18.3148 7.826C18.4232 7.82383 18.6626 7.85092 18.8186 7.97767C18.9228 8.06728 18.989 8.19314 19.0038 8.32975C19.0212 8.4305 19.0428 8.66125 19.0255 8.84108C18.8305 10.8973 17.9833 15.8849 17.5522 18.187C17.3702 19.162 17.0116 19.4881 16.6638 19.5195C15.9098 19.5899 15.3368 19.0212 14.6055 18.5423C13.4615 17.7916 12.8148 17.3247 11.7043 16.5923C10.4206 15.7473 11.2526 15.2815 11.9838 14.5232C12.1756 14.3238 15.5014 11.2981 15.5664 11.024C15.574 10.9893 15.5816 10.8615 15.5058 10.7943C15.4299 10.7272 15.3173 10.7499 15.236 10.7683C15.1212 10.7951 13.2936 12.003 9.75325 14.3921C9.23325 14.7496 8.76308 14.9229 8.34275 14.9121C7.87908 14.9034 6.98642 14.651 6.32233 14.4354C5.50767 14.17 4.86092 14.0303 4.91725 13.5807C4.94614 13.3467 5.26861 13.1073 5.88467 12.8624C9.67417 11.2114 12.2012 10.123 13.4658 9.59725C17.0755 8.09575 17.8263 7.83467 18.3148 7.826Z"
                    fill="#0D0D0D"
                  />
                </g>
                <defs>
                  <clipPath id="clip0_1_1116">
                    <rect width="26" height="26" fill="white" />
                  </clipPath>
                </defs>
              </svg>
            </button>
            <button
              type="button"
              className={styles.footerSocialButton}
              aria-label="TikTok"
            >
              <svg
                width="26"
                height="26"
                viewBox="0 0 26 26"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
              >
                <g clipPath="url(#clip0_1_1119)">
                  <g clipPath="url(#clip1_1_1119)">
                    <path
                      fillRule="evenodd"
                      clipRule="evenodd"
                      d="M6.56163 0.433333C8.63007 0.202222 10.789 0 13 0C15.211 0 17.3699 0.202222 19.4384 0.433333C21.0105 0.613601 22.475 1.3219 23.5924 2.44243C24.7098 3.56296 25.4139 5.02943 25.5898 6.60207C25.8113 8.66089 26 10.8044 26 13C26 15.1956 25.8113 17.3391 25.5898 19.3979C25.4139 20.9706 24.7098 22.437 23.5924 23.5576C22.475 24.6781 21.0105 25.3864 19.4384 25.5667C17.3699 25.7978 15.211 26 13 26C10.789 26 8.63007 25.7978 6.56163 25.5667C4.98949 25.3864 3.52501 24.6781 2.40762 23.5576C1.29024 22.437 0.586065 20.9706 0.410222 19.3979C0.188741 17.3391 0 15.1956 0 13C0 10.8044 0.188741 8.66089 0.410222 6.60207C0.586065 5.02943 1.29024 3.56296 2.40762 2.44243C3.52501 1.3219 4.98949 0.613601 6.56163 0.433333ZM15.5653 5.06904C15.4988 4.78087 15.3286 4.52726 15.0871 4.35659C14.8455 4.18593 14.5496 4.11016 14.2558 4.14373C13.962 4.17731 13.6908 4.31788 13.494 4.53862C13.2972 4.75937 13.1885 5.04485 13.1887 5.34059V16.4667C13.1887 17.0578 13.0134 17.6357 12.685 18.1273C12.3566 18.6188 11.8897 19.0019 11.3436 19.2282C10.7974 19.4544 10.1964 19.5136 9.61657 19.3983C9.03676 19.2829 8.50416 18.9983 8.08614 18.5802C7.66811 18.1622 7.38343 17.6296 7.2681 17.0498C7.15277 16.47 7.21196 15.869 7.43819 15.3228C7.66443 14.7766 8.04754 14.3098 8.53908 13.9814C9.03063 13.6529 9.60853 13.4776 10.1997 13.4776C10.5189 13.4776 10.8251 13.3508 11.0509 13.1251C11.2766 12.8993 11.4034 12.5932 11.4034 12.2739C11.4034 11.9547 11.2766 11.6485 11.0509 11.4228C10.8251 11.197 10.5189 11.0702 10.1997 11.0702C9.13239 11.0702 8.08904 11.3867 7.2016 11.9797C6.31416 12.5727 5.62248 13.4155 5.21404 14.4015C4.80559 15.3876 4.69873 16.4727 4.90695 17.5195C5.11517 18.5663 5.62914 19.5278 6.38384 20.2825C7.13855 21.0372 8.1001 21.5512 9.14691 21.7594C10.1937 21.9676 11.2788 21.8608 12.2648 21.4523C13.2509 21.0439 14.0937 20.3522 14.6867 19.4648C15.2797 18.5773 15.5961 17.534 15.5961 16.4667V9.74518C16.7517 10.7274 18.2424 11.2667 19.9911 11.2667C20.3104 11.2667 20.6165 11.1398 20.8423 10.9141C21.068 10.6884 21.1948 10.3822 21.1948 10.063C21.1948 9.74372 21.068 9.43755 20.8423 9.21182C20.6165 8.98608 20.3104 8.85926 19.9911 8.85926C18.72 8.85926 17.7763 8.46637 17.081 7.84815C16.3723 7.21644 15.8465 6.27659 15.5653 5.06904Z"
                      fill="#0D0D0D"
                    />
                  </g>
                </g>
                <defs>
                  <clipPath id="clip0_1_1119">
                    <rect width="26" height="26" fill="white" />
                  </clipPath>
                  <clipPath id="clip1_1_1119">
                    <rect width="26" height="26" fill="white" />
                  </clipPath>
                </defs>
              </svg>
            </button>
          </div>

          <div className={styles.footerBottom}>
            <p className={styles.footerBottomText}>
              © 2026 Proteinbar. Všetky práva vyhradené
            </p>
            <div className={styles.footerBottomRight}>
              <p className={styles.footerBottomText}>Verejná ponuka</p>
              <p className={styles.footerBottomText}>
                Zásady ochrany osobných údajov
              </p>
              <p className={styles.footerBottomText}>
                Vývoj a podpora webových stránok: KeyKey
              </p>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}

import { useEffect, useRef, useState } from "react";
import "./App.css";

export default function App() {
  const typeTargetRef = useRef<HTMLDivElement | null>(null);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);

  useEffect(() => {
    const nav = document.getElementById("nav");

    const onScroll = () => {
      if (!nav) return;
      nav.classList.toggle("scrolled", window.scrollY > 20);
    };

    window.addEventListener("scroll", onScroll);
    onScroll();

    const target = typeTargetRef.current;

    if (target) {
      const scriptParts = [
        "<span class='c'>// selamat datang di elevate.build</span>\n",
        "<span class='k'>import</span> { design, code, launch } <span class='k'>from</span> <span class='s'>'@elevate/studio'</span>;\n\n",
        "<span class='k'>export async function</span> <span class='fn'>buildProduct</span>(brief) {\n",
        "  <span class='k'>const</span> ux = <span class='k'>await</span> <span class='fn'>design</span>(brief);\n",
        "  <span class='k'>const</span> app = <span class='k'>await</span> <span class='fn'>code</span>(ux, {\n",
        "    stack: [<span class='s'>'Next.js'</span>, <span class='s'>'Node'</span>, <span class='s'>'Postgres'</span>],\n",
        "    tested: <span class='k'>true</span>,\n",
        "    accessible: <span class='k'>true</span>,\n",
        "  });\n\n",
        "  <span class='k'>return</span> <span class='fn'>launch</span>(app); <span class='c'>// go live</span>\n",
        "}",
      ];

      const full = scriptParts.join("");
      let i = 0;
      let typing = false;
      let timer: ReturnType<typeof setTimeout> | undefined;

      const typeChar = () => {
        if (i <= full.length) {
          target.innerHTML =
            full.slice(0, i) + "<span class='cursor-blink'></span>";

          if (full.charAt(i) === "<") {
            const nextClose = full.indexOf(">", i);
            i += nextClose >= 0 ? nextClose - i + 1 : 1;
          } else {
            i += 1;
          }

          timer = setTimeout(typeChar, 8 + Math.random() * 10);
        }
      };

      const io = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting && !typing) {
              typing = true;
              typeChar();
              io.disconnect();
            }
          });
        },
        { threshold: 0.3 },
      );

      io.observe(target);

      return () => {
        io.disconnect();
        if (timer) clearTimeout(timer);
      };
    }

    const onResize = () => {
      if (window.innerWidth > 900) setMobileNavOpen(false);
    };

    window.addEventListener("resize", onResize);

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  const closeMobileNav = () => setMobileNavOpen(false);

  const faqData = [
    [
      "Berapa lama waktu pengerjaan proyek?",
      "Landing page biasanya 2–3 minggu, aplikasi web dengan backend 6–10 minggu, tergantung kompleksitas fitur.",
    ],
    [
      "Apakah bisa melakukan konsultasi sebelum proyek dimulai?",
      "Tentu. Kami menyediakan sesi konsultasi awal untuk memahami kebutuhan, tujuan, target pengguna, dan gambaran proyek sebelum proses pengerjaan dimulai.",
    ],
    [
      "Teknologi apa saja yang digunakan?",
      "Umumnya React/Next.js, Node.js atau NestJS di backend, serta PostgreSQL atau MongoDB — disesuaikan kebutuhan proyek.",
    ],
    [
      "Apakah tersedia dukungan setelah peluncuran?",
      "Ya, semua paket menyertakan periode support, dan tersedia paket maintenance bulanan setelahnya.",
    ],
    [
      "Bagaimana sistem pembayarannya?",
      "Umumnya dibagi 3 termin: DP di awal, progres di tengah proyek, dan pelunasan sebelum go-live.",
    ],
  ];

  return (
    <>
      <nav id="nav">
        <a
          href="#top"
          className="logo"
          onClick={closeMobileNav}
          aria-label="Kembali ke atas"
        >
          <img src="/Logo.jpeg" alt="ELEVATE Logo" className="logo-img" />
          <span>ELEVATE_</span>
        </a>

        <div className={`nav-links ${mobileNavOpen ? "mobile-open" : ""}`}>
          <a href="#services" onClick={closeMobileNav}>
            Layanan
          </a>
          <a href="#process" onClick={closeMobileNav}>
            Proses
          </a>
          <a href="#work" onClick={closeMobileNav}>
            Karya
          </a>
          <a href="#pricing" onClick={closeMobileNav}>
            Harga
          </a>
          <a href="#faq" onClick={closeMobileNav}>
            FAQ
          </a>
        </div>

        <div className="nav-cta">
          <a
            href="https://wa.me/6281219118993?text=Halo%2C%20saya%20ingin%20mendiskusikan%20proyek%20dengan%20Elevate."
            className="btn btn-primary-dark"
            onClick={closeMobileNav}
            target="_blank"
            rel="noopener noreferrer"
          >
            Mulai Proyek →
          </a>

          <button
            type="button"
            className={`burger ${mobileNavOpen ? "active" : ""}`}
            aria-label={
              mobileNavOpen ? "Tutup menu navigasi" : "Buka menu navigasi"
            }
            aria-expanded={mobileNavOpen}
            onClick={() => setMobileNavOpen((open) => !open)}
          >
            <span></span>
            <span></span>
            <span></span>
          </button>
        </div>
      </nav>

      <section className="hero" id="top">
        <div className="wrap hero-grid">
          <div>
            <div className="eyebrow">Studio Pengembangan Web</div>
            <h1>
              Kami bangun web yang benar-benar{" "}
              <span className="stroke">mengangkat</span> bisnis Anda.
            </h1>
            <p className="lead">
              Elevate merancang, membangun, dan merawat produk digital untuk
              startup dan perusahaan — dari landing page hingga sistem
              enterprise skala penuh.
            </p>

            <div className="hero-actions">
              <a href="#contact" className="btn btn-primary-dark">
                Diskusikan Proyek Anda
              </a>
              <a href="#work" className="btn btn-ghost-dark">
                Lihat Portofolio
              </a>
            </div>

            <div className="hero-stats">
              <div className="hstat">
                <b>5</b>
                <span>Proyek Selesai</span>
              </div>
              <div className="hstat">
                <b>98%</b>
                <span>Klien Puas</span>
              </div>
              <div className="hstat">
                <b>3thn</b>
                <span>Pengalaman</span>
              </div>
              <div className="hstat">
                <b>24/7</b>
                <span>Support</span>
              </div>
            </div>
          </div>

          <div className="code-window">
            <div className="code-titlebar">
              <span className="tdot"></span>
              <span className="tdot"></span>
              <span className="tdot"></span>
              <span className="fname">elevate.build</span>
            </div>
            <div className="code-body" ref={typeTargetRef}></div>
          </div>
        </div>
      </section>

      <div className="marquee-wrap">
        <div className="marquee-track">
          {[
            "REACT",
            "·",
            "NEXT.JS",
            "·",
            "TYPESCRIPT",
            "·",
            "NODE.JS",
            "·",
            "POSTGRESQL",
            "·",
            "AWS",
            "·",
            "DOCKER",
            "·",
            "TAILWIND CSS",
            "·",
            "GRAPHQL",
            "·",
            "REACT",
            "·",
            "NEXT.JS",
            "·",
            "TYPESCRIPT",
            "·",
            "NODE.JS",
            "·",
            "POSTGRESQL",
            "·",
            "AWS",
            "·",
            "DOCKER",
            "·",
            "TAILWIND CSS",
            "·",
            "GRAPHQL",
            "·",
          ].map((item, index) => (
            <span key={index}>{item}</span>
          ))}
        </div>
      </div>

      <section className="services light" id="services">
        <div className="wrap">
          <div className="section-head">
            <h2>Layanan yang mencakup seluruh siklus produk digital Anda.</h2>
            <p>
              Enam disiplin inti yang kami satukan dalam satu tim, tanpa perlu
              Anda mengelola banyak vendor.
            </p>
          </div>

          <div className="bento">
            {[
              [
                "01",
                "Web Development",
                "Aplikasi web custom dengan React, Next.js, dan arsitektur backend yang skalabel.",
              ],
              [
                "02",
                "UI/UX Design",
                "Riset pengguna, wireframe, hingga design system yang konsisten dan mudah dipelihara.",
              ],
              [
                "03",
                "E-Commerce",
                "Toko online performa tinggi terintegrasi payment gateway, inventori, dan analitik.",
              ],
              [
                "04",
                "API & Integrasi",
                "REST/GraphQL API, integrasi pihak ketiga, dan otomatisasi antar sistem Anda.",
              ],
              [
                "05",
                "Maintenance & Support",
                "Pemantauan, patch keamanan, dan dukungan teknis berkelanjutan pasca-peluncuran.",
              ],
              [
                "06",
                "Performa & SEO",
                "Optimasi Core Web Vitals, aksesibilitas, dan struktur teknis yang ramah mesin pencari.",
              ],
            ].map(([num, title, desc]) => (
              <div className="bento-item" key={num}>
                <div className="num">{num}</div>
                <div>
                  <h3>{title}</h3>
                  <p>{desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="process-timeline" id="process">
        <div className="wrap">
          <div className="section-head">
            <div>
              <div className="eyebrow">Alur Pengerjaan</div>
              <h2>Timeline membangun produk digital Anda.</h2>
            </div>

            <p>
              Setiap proyek dikerjakan secara bertahap agar proses tetap
              terarah, transparan, dan mudah dipantau.
            </p>
          </div>

          <div className="timeline">
            {[
              {
                number: "01",
                title: "Discovery",
                desc: "Memahami kebutuhan bisnis, target pengguna, tujuan proyek, serta fitur utama yang dibutuhkan.",
              },
              {
                number: "02",
                title: "UI/UX Design",
                desc: "Menyusun wireframe, user flow, visual design, dan design system sebelum masuk tahap development.",
              },
              {
                number: "03",
                title: "Development",
                desc: "Mengubah desain menjadi produk nyata menggunakan teknologi modern seperti React, Next.js, dan Node.js.",
              },
              {
                number: "04",
                title: "Testing",
                desc: "Melakukan pengujian fitur, responsivitas, performa, keamanan, dan memastikan tidak ada masalah sebelum rilis.",
              },
              {
                number: "05",
                title: "Launch",
                desc: "Deployment ke production, konfigurasi domain dan server, serta memastikan website siap digunakan.",
              },
              {
                number: "06",
                title: "Maintenance",
                duration: "Setelah Launch",
                desc: "Monitoring, perbaikan bug, update keamanan, dan pengembangan fitur lanjutan sesuai kebutuhan.",
              },
            ].map((step) => (
              <div className="timeline-item" key={step.number}>
                <div className="timeline-marker">
                  <span>{step.number}</span>
                </div>

                <div className="timeline-content">
                  <div className="timeline-top">
                    <h3>{step.title}</h3>
                    <span>{step.duration}</span>
                  </div>

                  <p>{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="pricing light" id="pricing">
        <div className="wrap">
          <div className="section-head">
            <h2>Paket harga yang jelas, tanpa biaya tersembunyi.</h2>
            <p>
              Butuh sesuatu yang custom? Kami susun penawaran sesuai skala
              proyek Anda.
            </p>
          </div>

          <div className="price-grid">
            {[
              [
                "Starter",
                "Rp 300.000+",
                "/proyek",
                "Untuk landing page atau website profil bisnis.",
                [
                  "Hingga 5 halaman",
                  "Desain UI custom",
                  "Responsif penuh",
                  "SEO dasar",
                  "Revisi 2x",
                ],
              ],
              [
                "Growth",
                "Rp 1jt+",
                "/proyek",
                "Untuk aplikasi web dengan sistem backend & autentikasi.",
                [
                  "Halaman & fitur tanpa batas wajar",
                  "Design system lengkap",
                  "API & integrasi pihak ketiga",
                  "Dashboard admin",
                  "Support 3 bulan",
                ],
              ],
              [
                "Enterprise",
                "Custom",
                "",
                "Untuk sistem skala besar dengan kebutuhan khusus.",
                [
                  "Arsitektur microservices",
                  "SLA & dedicated engineer",
                  "Audit keamanan berkala",
                  "Infrastruktur multi-region",
                  "Support prioritas 24/7",
                ],
              ],
            ].map(([tier, amount, suffix, desc, features], index) => (
              <div
                className={`price-card ${index === 1 ? "highlight" : ""}`}
                key={tier as string}
              >
                <div className="price-tier">{tier}</div>
                <div className="price-amt">
                  {amount}
                  <span>{suffix}</span>
                </div>
                <div className="price-desc">{desc}</div>
                <ul>
                  {(features as string[]).map((feature) => (
                    <li key={feature}>{feature}</li>
                  ))}
                </ul>
                <a
                  href="#contact"
                  className={`btn ${index === 1 ? "btn-primary-light" : "btn-ghost-light"}`}
                >
                  {index === 0
                    ? "Pilih Starter"
                    : index === 1
                      ? "Pilih Growth"
                      : "Hubungi Kami"}
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="testi" id="work">
        <div className="wrap">
          <div className="section-head">
            <h2 style={{ color: "var(--black-text)" }}>
              Dipercaya oleh tim produk yang serius.
            </h2>
            <p style={{ color: "var(--black-text-dim)" }}>
              Beberapa kata dari klien kami.
            </p>
          </div>
        </div>

        <div className="wrap" style={{ padding: 0 }}>
          <div className="testi-track">
            <div className="testi-card">
              <p className="testi-quote">
                "Elevate memahami kebutuhan bisnis kami lebih cepat dari yang
                kami duga. Timeline tepat waktu, komunikasi jelas."
              </p>
              <div className="testi-who">
                <img
                  src="/Foto-1.jpg"
                  alt="Rina Aditya"
                  className="testi-avatar"
                />
                <div className="testi-person">
                  <span>BANG ADITYA</span>
                  <small>CEO, Nimbus Pay</small>
                </div>
              </div>
            </div>

            <div className="testi-card">
              <p className="testi-quote">
                "Kualitas kode dan dokumentasinya membuat tim internal kami
                mudah melanjutkan pengembangan sendiri."
              </p>
              <div className="testi-who">
                <img
                  src="/Foto-2.jpg"
                  alt="Dimas Pratama"
                  className="testi-avatar"
                />
                <div className="testi-person">
                  <span>DIMAS PRATAMA</span>
                  <small>CTO, Portside</small>
                </div>
              </div>
            </div>

            <div className="testi-card">
              <p className="testi-quote">
                "Redesign toko online kami menaikkan konversi 34% dalam dua
                bulan pertama setelah peluncuran."
              </p>
              <div className="testi-who">
                <img
                  src="/Foto-3.jpg"
                  alt="Sarah Wijaya"
                  className="testi-avatar"
                />
                <div className="testi-person">
                  <span>HENDRA WIJAYA</span>
                  <small>Founder, Kaya Living</small>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="faq light" id="faq">
        <div className="wrap">
          <div className="section-head">
            <h2>Pertanyaan yang sering diajukan.</h2>
            <p>Tidak menemukan jawabannya? Hubungi kami langsung.</p>
          </div>

          <div className="faq-list">
            {faqData.map(([question, answer], index) => {
              const isOpen = openFaq === index;

              return (
                <div
                  className={`faq-item ${isOpen ? "open" : ""}`}
                  key={question}
                >
                  <button
                    type="button"
                    className="faq-q"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaq(isOpen ? null : index)}
                  >
                    <span>{question}</span>
                    <span className="plus" aria-hidden="true">
                      {isOpen ? "−" : "+"}
                    </span>
                  </button>

                  <div
                    className="faq-a"
                    style={{ maxHeight: isOpen ? "300px" : "0px" }}
                  >
                    <p>{answer}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="cta" id="contact">
        <div className="wrap">
          <div className="eyebrow" style={{ justifyContent: "center" }}>
            Mulai hari ini
          </div>
          <h2>
            Siap membangun sesuatu yang benar-benar mengangkat produk Anda?
          </h2>
          <div className="cta-actions">
            <a
              href="https://wa.me/6281219118993?text=Halo%2C%20saya%20ingin%20mendiskusikan%20proyek%20dengan%20Elevate."
              className="btn btn-primary-dark"
            >
              Diskusikan Proyek Anda
            </a>
            <a
              href="https://wa.me/6281219118993?text=Halo%2C%20saya%20ingin%20mendiskusikan%20proyek%20dengan%20Elevate."
              className="btn btn-ghost-dark"
            >
              Jadwalkan Panggilan
            </a>
          </div>
        </div>
      </section>

      <footer>
        <div className="wrap">
          <div className="foot-top">
            <div className="foot-brand">
              <div className="logo">
                <span className="dot"></span>ELEVATE_
              </div>
              <p>
                Studio pengembangan web untuk startup dan perusahaan yang serius
                bertumbuh.
              </p>
            </div>

            <div className="foot-col">
              <h4>Layanan</h4>
              <a href="#services">Web Development</a>
              <a href="#services">UI/UX Design</a>
              <a href="#services">E-Commerce</a>
              <a href="#services">API & Integrasi</a>
            </div>

            <div className="foot-col">
              <h4>Studio</h4>
              <a href="#work">Karya</a>
              <a href="#process">Proses</a>
              <a href="#pricing">Harga</a>
              <a href="#faq">FAQ</a>
            </div>

            <div className="foot-col">
              <h4>Kontak</h4>
              <p>hello@elevate.dev</p>
              <a href="https://wa.me/6281219118993?text=Halo%2C%20saya%20ingin%20mendiskusikan%20proyek%20dengan%20Elevate.">
                +62 812-1911-8993
              </a>
              <a href="#contact">Bekasi, Indonesia</a>
            </div>

            <div className="foot-col">
              <h4>Sosial</h4>
              <a href="https://www.instagram.com/studioelevate.id/">
                Instagram
              </a>
              <p>LinkedIn</p>
              <p>GitHub</p>
              <p>Dribbble</p>
            </div>
          </div>

          <div className="foot-bottom">
            <span>© 2026 ELEVATE STUDIO. SEMUA HAK DILINDUNGI.</span>
            <span>DESAIN & DIBANGUN DENGAN ♥ DI BEKASI</span>
          </div>
        </div>
      </footer>
    </>
  );
}

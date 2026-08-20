import { useEffect, useRef } from 'react'
import './App.css'

export default function App() {
  const typeTargetRef = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    // Nav scroll state
    const nav = document.getElementById('nav')
    const onScroll = () => {
      if (!nav) return
      nav.classList.toggle('scrolled', window.scrollY > 20)
    }
    window.addEventListener('scroll', onScroll)

    // Typing effect in hero code window
    const target = typeTargetRef.current
    if (target) {
      const el = target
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
        "}"
      ]
      const full = scriptParts.join('')
      let i = 0
      let typing = false

      function typeChar() {
        if (i <= full.length) {
          el.innerHTML = full.slice(0, i) + "<span class='cursor-blink'></span>"
          // find next tag-safe increment
          if (full.charAt(i) === '<') {
            const nextClose = full.indexOf('>', i)
            i += (nextClose >= 0 ? nextClose - i + 1 : 1)
          } else {
            i += 1
          }
          setTimeout(typeChar, 8 + Math.random() * 10)
        }
      }

      const io = new IntersectionObserver((entries) => {
        entries.forEach(e => {
          if (e.isIntersecting && !typing) {
            typing = true
            typeChar()
            io.disconnect()
          }
        })
      }, { threshold: 0.3 })

      io.observe(target)
    }

    // FAQ accordion
    const initFaq = () => {
      document.querySelectorAll('.faq-item').forEach(item => {
        const q = item.querySelector('.faq-q') as HTMLElement | null
        const a = item.querySelector('.faq-a') as HTMLElement | null
        if (!q || !a) return
        if (item.classList.contains('open')) a.style.maxHeight = a.scrollHeight + 'px'
        q.addEventListener('click', () => {
          const isOpen = item.classList.contains('open')
          document.querySelectorAll('.faq-item').forEach(other => {
            other.classList.remove('open')
            const oA = other.querySelector('.faq-a') as HTMLElement | null
            if (oA) oA.style.maxHeight = ''
          })
          if (!isOpen) {
            item.classList.add('open')
            a.style.maxHeight = a.scrollHeight + 'px'
          }
        })
      })
    }

    initFaq()

    return () => {
      window.removeEventListener('scroll', onScroll)
    }
  }, [])

  return (
    <>
      <nav id="nav">
        <div className="logo"><span className="dot"></span>ELEVATE_</div>
        <div className="nav-links">
          <a href="#services">Layanan</a>
          <a href="#process">Proses</a>
          <a href="#work">Karya</a>
          <a href="#pricing">Harga</a>
          <a href="#faq">FAQ</a>
        </div>
        <div className="nav-cta">
          <a href="#contact" className="btn btn-primary-dark">Mulai Proyek →</a>
        </div>
      </nav>

      {/* HERO */}
      <section className="hero">
        <div className="wrap hero-grid">
          <div>
            <div className="eyebrow">Studio Pengembangan Web</div>
            <h1>Kami bangun web yang benar‑benar <span className="stroke">mengangkat</span> bisnis Anda.</h1>
            <p className="lead">Elevate merancang, membangun, dan merawat produk digital untuk startup dan perusahaan — dari landing page hingga sistem enterprise skala penuh.</p>
            <div className="hero-actions">
              <a href="#contact" className="btn btn-primary-dark">Diskusiskan Proyek Anda</a>
              <a href="#work" className="btn btn-ghost-dark">Lihat Portofolio</a>
            </div>
            <div className="hero-stats">
              <div className="hstat"><b>120+</b><span>Proyek Selesai</span></div>
              <div className="hstat"><b>98%</b><span>Klien Puas</span></div>
              <div className="hstat"><b>8thn</b><span>Pengalaman</span></div>
              <div className="hstat"><b>24/7</b><span>Support</span></div>
            </div>
          </div>

          <div className="code-window">
            <div className="code-titlebar">
              <span className="tdot"></span><span className="tdot"></span><span className="tdot"></span>
              <span className="fname">elevate.build</span>
            </div>
            <div className="code-body" id="typeTarget" ref={typeTargetRef}></div>
          </div>
        </div>
      </section>

      <div className="marquee-wrap">
        <div className="marquee-track" id="marquee">
          <span>REACT</span><span>·</span><span>NEXT.JS</span><span>·</span><span>TYPESCRIPT</span><span>·</span><span>NODE.JS</span><span>·</span><span>POSTGRESQL</span><span>·</span><span>AWS</span><span>·</span><span>DOCKER</span><span>·</span><span>TAILWIND CSS</span><span>·</span><span>GRAPHQL</span><span>·</span>
          <span>REACT</span><span>·</span><span>NEXT.JS</span><span>·</span><span>TYPESCRIPT</span><span>·</span><span>NODE.JS</span><span>·</span><span>POSTGRESQL</span><span>·</span><span>AWS</span><span>·</span><span>DOCKER</span><span>·</span><span>TAILWIND CSS</span><span>·</span><span>GRAPHQL</span><span>·</span>
        </div>
      </div>

      {/* SERVICES */}
      <section className="services light" id="services">
        <div className="wrap">
          <div className="section-head">
            <h2>Layanan yang mencakup seluruh siklus produk digital Anda.</h2>
            <p>Enam disiplin inti yang kami satukan dalam satu tim, tanpa perlu Anda mengelola banyak vendor.</p>
          </div>
          <div className="bento">
            <div className="bento-item">
              <div>
                <div className="num">01</div>
                <svg className="icon" viewBox="0 0 24 24">
                  <path d="M8 4 3 12l5 8M16 4l5 8-5 8M14 3l-4 18" />
                </svg>
              </div>
              <div>
                <h3>Web Development</h3>
                <p>Aplikasi web custom dengan React, Next.js, dan arsitektur backend yang skalabel.</p>
              </div>
            </div>
            <div className="bento-item">
              <div>
                <div className="num">02</div>
                <svg className="icon" viewBox="0 0 24 24">
                  <rect x="3" y="4" width="18" height="16" rx="1" />
                  <path d="M3 9h18M8 4v5" />
                </svg>
              </div>
              <div>
                <h3>UI/UX Design</h3>
                <p>Riset pengguna, wireframe, hingga design system yang konsisten dan mudah dipelihara.</p>
              </div>
            </div>
            <div className="bento-item">
              <div>
                <div className="num">03</div>
                <svg className="icon" viewBox="0 0 24 24">
                  <circle cx="9" cy="20" r="1.4" />
                  <circle cx="18" cy="20" r="1.4" />
                  <path d="M2 3h2l2.6 12.6a2 2 0 0 0 2 1.6h8.4a2 2 0 0 0 2-1.6L21 7H6" />
                </svg>
              </div>
              <div>
                <h3>E‑Commerce</h3>
                <p>Toko online performa tinggi terintegrasi payment gateway, inventori, dan analitik.</p>
              </div>
            </div>
            <div className="bento-item">
              <div>
                <div className="num">04</div>
                <svg className="icon" viewBox="0 0 24 24">
                  <path d="M4 12a8 8 0 1 1 8 8" />
                  <path d="M4 12v6h6M12 8v4l3 2" />
                </svg>
              </div>
              <div>
                <h3>API & Integrasi</h3>
                <p>REST/GraphQL API, integrasi pihak ketiga, dan otomatisasi antar sistem Anda.</p>
              </div>
            </div>
            <div className="bento-item">
              <div>
                <div className="num">05</div>
                <svg className="icon" viewBox="0 0 24 24">
                  <path d="M12 2v4M12 18v4M4.9 4.9l2.8 2.8M16.3 16.3l2.8 2.8M2 12h4M18 12h4M4.9 19.1l2.8-2.8M16.3 7.7l2.8-2.8" />
                </svg>
              </div>
              <div>
                <h3>Maintenance & Support</h3>
                <p>Pemantauan, patch keamanan, dan dukungan teknis berkelanjutan pasca-peluncuran.</p>
              </div>
            </div>
            <div className="bento-item">
              <div>
                <div className="num">06</div>
                <svg className="icon" viewBox="0 0 24 24">
                  <path d="M3 3v18h18" />
                  <path d="M7 15l4-6 3 4 5-8" />
                </svg>
              </div>
              <div>
                <h3>Performa & SEO</h3>
                <p>Optimasi Core Web Vitals, aksesibilitas, dan struktur teknis yang ramah mesin pencari.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section className="features">
        <div className="wrap">
          <div className="section-head">
            <h2 style={{ color: 'var(--black-text)' }}>Dibangun dengan standar production‑grade.</h2>
            <p style={{ color: 'var(--black-text-dim)' }}>Setiap proyek melewati checklist yang sama.</p>
          </div>
          <div className="feat-grid">
            <div className="feat">
              <h3>Aksesibilitas WCAG</h3>
              <p>Kontras, navigasi keyboard, dan struktur semantik diuji di setiap rilis.</p>
            </div>
            <div className="feat">
              <h3>Keamanan OWASP</h3>
              <p>Validasi input, proteksi XSS/CSRF, dan audit dependensi rutin.</p>
            </div>
            <div className="feat">
              <h3>CI/CD Otomatis</h3>
              <p>Setiap commit diuji dan di-deploy melalui pipeline GitHub Actions.</p>
            </div>
            <div className="feat">
              <h3>Responsif Penuh</h3>
              <p>Diuji dari layar 320px hingga monitor ultrawide.</p>
            </div>
            <div className="feat">
              <h3>Testing Menyeluruh</h3>
              <p>Unit test, integration test, dan end‑to‑end test dengan Playwright.</p>
            </div>
            <div className="feat">
              <h3>Monitoring Real‑time</h3>
              <p>Error tracking dan uptime monitoring aktif sejak hari peluncuran.</p>
            </div>
            <div className="feat">
              <h3>Dokumentasi Lengkap</h3>
              <p>README, panduan environment, dan diagram arsitektur diserahkan bersama kode.</p>
            </div>
            <div className="feat">
              <h3>Skalabilitas Cloud</h3>
              <p>Infrastruktur siap tumbuh di AWS, Vercel, atau Supabase sesuai kebutuhan.</p>
            </div>
          </div>
        </div>
      </section>

      {/* PRICING */}
      <section className="pricing light" id="pricing">
        <div className="wrap">
          <div className="section-head">
            <h2>Paket harga yang jelas, tanpa biaya tersembunyi.</h2>
            <p>Butuh sesuatu yang custom? Kami susun penawaran sesuai skala proyek Anda.</p>
          </div>
          <div className="price-grid">
            <div className="price-card">
              <div className="price-tier">Starter</div>
              <div className="price-amt">Rp 15jt<span>/proyek</span></div>
              <div className="price-desc">Untuk landing page atau website profil bisnis.</div>
              <ul>
                <li>Hingga 5 halaman</li>
                <li>Desain UI custom</li>
                <li>Responsif penuh</li>
                <li>SEO dasar</li>
                <li>Revisi 2x</li>
              </ul>
              <a href="#contact" className="btn btn-ghost-light">Pilih Starter</a>
            </div>
            <div className="price-card highlight">
              <div className="price-tier">Growth</div>
              <div className="price-amt">Rp 45jt<span>/proyek</span></div>
              <div className="price-desc">Untuk aplikasi web dengan sistem backend & autentikasi.</div>
              <ul>
                <li>Halaman & fitur tanpa batas wajar</li>
                <li>Design system lengkap</li>
                <li>API & integrasi pihak ketiga</li>
                <li>Dashboard admin</li>
                <li>Support 3 bulan</li>
              </ul>
              <a href="#contact" className="btn btn-primary-light">Pilih Growth</a>
            </div>
            <div className="price-card">
              <div className="price-tier">Enterprise</div>
              <div className="price-amt">Custom</div>
              <div className="price-desc">Untuk sistem skala besar dengan kebutuhan khusus.</div>
              <ul>
                <li>Arsitektur microservices</li>
                <li>SLA & dedicated engineer</li>
                <li>Audit keamanan berkala</li>
                <li>Infrastruktur multi‑region</li>
                <li>Support prioritas 24/7</li>
              </ul>
              <a href="#contact" className="btn btn-ghost-light">Hubungi Kami</a>
            </div>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="testi">
        <div className="wrap">
          <div className="section-head">
            <h2 style={{ color: 'var(--black-text)' }}>Dipercaya oleh tim produk yang serius.</h2>
            <p style={{ color: 'var(--black-text-dim)' }}>Beberapa kata dari klien kami.</p>
          </div>
        </div>
        <div className="wrap" style={{ padding: 0 }}>
          <div className="testi-track">
            <div className="testi-card">
              <p className="testi-quote">"Elevate memahami kebutuhan bisnis kami lebih cepat dari yang kami duga. Timeline tepat waktu, komunikasi jelas."</p>
              <div className="testi-who"><span>RINA ADITYA</span><span>CEO, Nimbus Pay</span></div>
            </div>
            <div className="testi-card">
              <p className="testi-quote">"Kualitas kode dan dokumentasinya membuat tim internal kami mudah melanjutkan pengembangan sendiri."</p>
              <div className="testi-who"><span>DIMAS PRATAMA</span><span>CTO, Portside</span></div>
            </div>
            <div className="testi-card">
              <p className="testi-quote">"Redesign toko online kami menaikkan konversi 34% dalam dua bulan pertama setelah peluncuran."</p>
              <div className="testi-who"><span>SARAH WIJAYA</span><span>Founder, Kaya Living</span></div>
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
          <div className="faq-list" id="faqList">
            <div className="faq-item open">
              <div className="faq-q"><span>Berapa lama waktu pengerjaan proyek?</span><span className="plus">+</span></div>
              <div className="faq-a">
                <p>Landing page biasanya 2–3 minggu, aplikasi web dengan backend 6–10 minggu, tergantung kompleksitas fitur.</p>
              </div>
            </div>
            <div className="faq-item">
              <div className="faq-q"><span>Apakah saya mendapat source code sepenuhnya?</span><span className="plus">+</span></div>
              <div className="faq-a">
                <p>Ya. Setelah pelunasan, seluruh source code, dokumentasi, dan akses repositori diserahkan sepenuhnya kepada Anda.</p>
              </div>
            </div>
            <div className="faq-item">
              <div className="faq-q"><span>Teknologi apa saja yang digunakan?</span><span className="plus">+</span></div>
              <div className="faq-a">
                <p>Umumnya React/Next.js, Node.js atau NestJS di backend, serta PostgreSQL atau MongoDB — disesuaikan kebutuhan proyek.</p>
              </div>
            </div>
            <div className="faq-item">
              <div className="faq-q"><span>Apakah tersedia dukungan setelah peluncuran?</span><span className="plus">+</span></div>
              <div className="faq-a">
                <p>Ya, semua paket menyertakan periode support, dan tersedia paket maintenance bulanan setelahnya.</p>
              </div>
            </div>
            <div className="faq-item">
              <div className="faq-q"><span>Bagaimana sistem pembayarannya?</span><span className="plus">+</span></div>
              <div className="faq-a">
                <p>Umumnya dibagi 3 termin: DP di awal, progres di tengah proyek, dan pelunasan sebelum go‑live.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="cta" id="contact">
        <div className="wrap">
          <div className="eyebrow" style={{ justifyContent: 'center' }}>Mulai hari ini</div>
          <h2>Siap membangun sesuatu yang benar‑benar mengangkat produk Anda?</h2>
          <div className="cta-actions">
            <a href="mailto:hello@elevate.dev" className="btn btn-primary-dark">hello@elevate.dev</a>
            <a href="#" className="btn btn-ghost-dark">Jadwalkan Panggilan</a>
          </div>
        </div>
      </section>

      <footer>
        <div className="wrap">
          <div className="foot-top">
            <div className="foot-brand">
              <div className="logo"><span className="dot"></span>ELEVATE_</div>
              <p>Studio pengembangan web untuk startup dan perusahaan yang serius bertumbuh.</p>
            </div>
            <div className="foot-col">
              <h4>Layanan</h4>
              <a href="#services">Web Development</a><a href="#services">UI/UX Design</a><a href="#services">E‑Commerce</a><a href="#services">API & Integrasi</a>
            </div>
            <div className="foot-col">
              <h4>Studio</h4>
              <a href="#work">Karya</a><a href="#process">Proses</a><a href="#pricing">Harga</a><a href="#faq">FAQ</a>
            </div>
            <div className="foot-col">
              <h4>Kontak</h4>
              <a href="mailto:hello@elevate.dev">hello@elevate.dev</a><a href="tel:+622100000000">+62 21 0000 0000</a><a href="#">Jakarta, Indonesia</a>
            </div>
            <div className="foot-col">
              <h4>Sosial</h4>
              <a href="#">Instagram</a><a href="#">LinkedIn</a><a href="#">GitHub</a><a href="#">Dribbble</a>
            </div>
          </div>
          <div className="foot-bottom">
            <span>© 2026 ELEVATE STUDIO. SEMUA HAK DILINDUNGI.</span>
            <span>DESAIN & DIBANGUN DENGAN ♥ DI JAKARTA</span>
          </div>
        </div>
      </footer>
    </>
  )
}

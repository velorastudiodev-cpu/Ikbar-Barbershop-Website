import { useEffect, useRef, useState } from 'react'
import { AZWAN, waLink, imageProps } from '../data.js'
import { useSite } from '../site.js'
import { Icon, SectionHead } from './ui.jsx'

export function About() {
  const { aboutImage } = useSite()
  return (
    <section className="section about" id="tentang" aria-labelledby="about-title">
      <div className="shell about-grid">
        <figure className="crest" data-reveal>
          {aboutImage
            ? <img src={aboutImage} alt="Dinasti Barbershop" loading="lazy" decoding="async" />
            : <img src="/img/crest-360.webp" srcSet="/img/crest-360.webp 360w, /img/crest-480.webp 480w, /img/crest-720.webp 720w" sizes="(max-width: 860px) 60vw, 340px" alt="Lambang Dinasti Barbershop: mahkota, rumah, dan gunting" width="360" height="470" loading="lazy" decoding="async" />}
          <figcaption><span>Berdiri</span><b>2024</b></figcaption>
        </figure>
        <div>
          <SectionHead kicker="Tentang kami" id="about-title" title={<>Seni cukur, <em>warisan keluarga.</em></>} />
          <div className="prose" data-reveal>
            <p>Dinasti Barbershop lahir dari keahlian memotong rambut yang diwariskan turun-temurun di keluarga. Sejak 2024 kami hadir dengan satu prinsip: setiap pelanggan berhak mendapat konsultasi personal sebelum gunting menyentuh rambut.</p>
            <p>Dulu dikenal sebagai <b>Ikbar Barbershop</b>, kini resmi bernama <b>Dinasti</b>. Kursinya sama, tangan yang memotong pun sama.</p>
          </div>
          <ul className="pillars">
            {[
              ['chat', 'Konsultasi sebelum cukur', 'Diskusi dulu soal bentuk wajah, gaya hidup, dan rambutmu, baru eksekusi.'],
              ['crown', 'Keahlian turun-temurun', 'Teknik yang diwariskan dari generasi ke generasi keluarga Dinasti.'],
              ['blade', 'Presisi & detail', 'Garis tepi bersih, gradasi halus, hasil yang konsisten.'],
            ].map(([icon, title, desc], i) => (
              <li key={title} data-reveal style={{ '--d': i }}><Icon name={icon} size={22} /><div><h3>{title}</h3><p>{desc}</p></div></li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}

export function Barber() {
  const { wa, barberPhoto } = useSite()
  const [active, setActive] = useState(0)
  const [paused, setPaused] = useState(false)
  const [hovered, setHovered] = useState(false)
  const [visible, setVisible] = useState(false)
  const [reducedMotion, setReducedMotion] = useState(false)
  const carousel = useRef(null)
  const touch = useRef(null)

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)')
    const update = () => setReducedMotion(media.matches)
    update()
    media.addEventListener('change', update)
    const io = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { threshold: .2 })
    io.observe(carousel.current)
    const stopWhenHidden = () => { if (document.hidden) setPaused(true) }
    document.addEventListener('visibilitychange', stopWhenHidden)
    return () => {
      io.disconnect()
      media.removeEventListener('change', update)
      document.removeEventListener('visibilitychange', stopWhenHidden)
    }
  }, [])

  const rotating = visible && !paused && !hovered && !reducedMotion
  useEffect(() => {
    if (!rotating) return
    const timer = setInterval(() => setActive(index => 1 - index), 6000)
    return () => clearInterval(timer)
  }, [rotating, active])

  const select = index => { setPaused(true); setActive(index) }
  const swipe = event => {
    const start = touch.current
    touch.current = null
    if (!start || event.changedTouches.length !== 1) return
    const end = event.changedTouches[0]
    const dx = end.clientX - start.x, dy = end.clientY - start.y
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.5) select(1 - active)
  }

  return (
    <section className="section barber" id="barber" aria-label="Profil barber" aria-roledescription="carousel" ref={carousel}
      onMouseEnter={() => setHovered(true)} onMouseLeave={() => setHovered(false)}
      onFocusCapture={event => { if (!event.target.closest('[data-rotation-control]')) setPaused(true) }}>
      <div className="shell">
        <div className="barber-slides" aria-live={rotating ? 'off' : 'polite'}
          onTouchStart={event => { touch.current = event.touches.length === 1 ? { x: event.touches[0].clientX, y: event.touches[0].clientY } : null }}
          onTouchEnd={swipe} onTouchCancel={() => { touch.current = null }}>
          <div className={`barber-grid barber-slide ${active === 0 ? 'is-active' : ''}`} role="group" aria-roledescription="slide" aria-label="1 dari 2: Ikbar Kamil" aria-hidden={active !== 0} inert={active !== 0}>
            <figure className="barber-photo">
              <img {...imageProps(barberPhoto, '(max-width: 860px) 80vw, 440px')} alt="Ikbar Kamil, Head Barber dan Founder Dinasti Barbershop" loading="lazy" decoding="async" />
              <figcaption><i aria-hidden="true" /> Ready to cut</figcaption>
            </figure>
            <div className="barber-copy">
              <p className="kicker">Profil barber</p>
              <h2 id="barber-title">Ikbar Kamil</h2>
              <p className="barber-role">Head Barber &amp; Founder · Dinasti Barbershop</p>
              <dl className="barber-stats">
                <div><dt>Tahun pengalaman</dt><dd>2+</dd></div>
                <div><dt>Pelanggan puas</dt><dd>500+</dd></div>
                <div><dt>Konsultasi dulu</dt><dd>100%</dd></div>
              </dl>
              <p>Ikbar bukan hanya seorang barber. Ia penerus tradisi keluarga dalam seni memotong rambut. Dengan pendekatan yang sabar dan teliti, ia memastikan setiap pelanggan meninggalkan kursinya dengan rasa percaya diri yang lebih tinggi.</p>
              <blockquote>“Rambut yang bagus dimulai dari percakapan yang baik.”</blockquote>
              <ul className="tags" aria-label="Spesialisasi">
                {['Precision fade & taper', 'Classic scissor cut', 'Korean perm & styling'].map(t => <li key={t}>{t}</li>)}
              </ul>
              <a className="btn btn-brass" href={waLink(wa, 'Halo Ikbar, boleh tanya-tanya soal potongan rambut yang cocok buat saya?')} target="_blank" rel="noopener noreferrer">
                Tanya langsung ke Ikbar <Icon name="arrow" size={16} />
              </a>
            </div>
          </div>
          <div className={`barber-grid barber-slide ${active === 1 ? 'is-active' : ''}`} role="group" aria-roledescription="slide" aria-label="2 dari 2: AZWAN" aria-hidden={active !== 1} inert={active !== 1}>
            <figure className="barber-photo">
              <img src={AZWAN.photo} alt="AZWAN, Dinasti Barbershop" width="738" height="824" loading="lazy" decoding="async" />
            </figure>
            <div className="barber-copy">
              <p className="kicker">Profil barber</p>
              <h2>AZWAN</h2>
              <p className="barber-role">Dinasti Barbershop</p>
              <p>Mau konsultasi potongan rambut? Tanya langsung ke AZWAN.</p>
              <a className="barber-phone" href={`tel:+${AZWAN.wa}`}><Icon name="phone" size={18} /> {AZWAN.phoneLabel}</a>
              <a className="btn btn-brass" href={waLink(AZWAN.wa, AZWAN.message)} target="_blank" rel="noopener noreferrer">
                TANYA AZWAN <Icon name="arrow" size={16} />
              </a>
            </div>
          </div>
        </div>
        <div className="barber-controls" aria-label="Kontrol profil barber">
          <button type="button" className="btn btn-ghost btn-sm" aria-label="Barber sebelumnya" onClick={() => select(1 - active)}><Icon name="chev" className="barber-prev" /></button>
          {['Ikbar Kamil', 'AZWAN'].map((name, index) => <button type="button" className="btn btn-ghost btn-sm" key={name} aria-pressed={active === index} onClick={() => select(index)}>{name}</button>)}
          <button type="button" className="btn btn-ghost btn-sm" aria-label="Barber berikutnya" onClick={() => select(1 - active)}><Icon name="chev" /></button>
          {!reducedMotion && <button type="button" className="btn btn-ghost btn-sm" data-rotation-control onClick={() => setPaused(value => !value)}>{paused ? 'Putar otomatis' : 'Jeda otomatis'}</button>}
        </div>
      </div>
    </section>
  )
}

const REASONS = [
  ['Konsultasi personal', 'Setiap sesi diawali diskusi. Kami pahami gaya hidup dan preferensimu sebelum mulai.'],
  ['Warisan keluarga', 'Keahlian yang tidak dari kursus biasa, tapi mengalir lewat generasi keluarga.'],
  ['Teknik premium', 'Alat berkualitas yang terawat, dipakai dengan teknik yang tepat.'],
  ['Presisi tinggi', 'Garis tepi bersih, gradasi halus, hasil konsisten setiap kali.'],
  ['Suasana nyaman', 'Tempat yang bersih dan tenang, bikin kamu rileks dari awal sampai akhir.'],
  ['Tanpa buru-buru', 'Layanan one-on-one. Selama sesi, kamu prioritas utama.'],
]
const ROMAN = ['I', 'II', 'III', 'IV', 'V', 'VI']

export function Reasons() {
  return (
    <section className="section reasons" aria-labelledby="why-title">
      <div className="shell">
        <SectionHead kicker="Keunggulan" id="why-title" title={<>Kenapa memilih <em>Dinasti?</em></>}>
          Kami tidak hanya memotong rambut. Kami membangun rasa percaya dirimu.
        </SectionHead>
        <ol className="reason-grid">
          {REASONS.map(([title, desc], i) => (
            <li key={title} data-reveal style={{ '--d': i % 3 }}>
              <span className="roman" aria-hidden="true">{ROMAN[i]}</span>
              <h3>{title}</h3>
              <p>{desc}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

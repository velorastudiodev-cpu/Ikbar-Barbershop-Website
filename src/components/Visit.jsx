import { useEffect, useRef, useState } from 'react'
import { AZWAN, waLink } from '../data.js'
import { useSite } from '../site.js'
import { DAY_NAMES, parseDays } from '../lib/hours.js'
import { mapLinks } from '../lib/maps.js'
import { Icon, OpenStatus, SectionHead, useNow } from './ui.jsx'
import { NAV } from './Top.jsx'

const prettyWa = (n) => '+' + n.replace(/^62/, '62 ').replace(/(\d{3})(\d{4})(\d{3,5})$/, '$1-$2-$3')

function LocationMap({ address, links }) {
  const [showMap, setShowMap] = useState(false)
  const [status, setStatus] = useState('loading')
  const [attempt, setAttempt] = useState(0)
  const mapRef = useRef(null)

  useEffect(() => {
    if (!('IntersectionObserver' in window)) { setShowMap(true); return }
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setShowMap(true); io.disconnect() } }, { rootMargin: '400px 0px' })
    if (mapRef.current) io.observe(mapRef.current)
    return () => io.disconnect()
  }, [])

  useEffect(() => {
    if (!showMap || status !== 'loading') return
    const timer = setTimeout(() => setStatus('slow'), 12000)
    return () => clearTimeout(timer)
  }, [showMap, status, attempt])

  const retry = () => { setStatus('loading'); setAttempt(value => value + 1); setShowMap(true) }
  return (
    <div className="map-col" data-reveal>
      <div className={`map ${status === 'loaded' ? 'is-loaded' : ''}`} ref={mapRef}>
        <div className="map-cover" aria-hidden={status === 'loaded'}>
          <Icon name="pin" size={34} />
          <p>{address}</p>
          <p role="status">{showMap && (status === 'slow' ? 'Peta belum tampil. Coba muat ulang atau buka di Google Maps.' : status === 'loading' ? 'Memuat peta…' : '')}</p>
          {!showMap && <button className="btn btn-brass btn-sm" onClick={() => setShowMap(true)}>Tampilkan peta</button>}
        </div>
        {showMap && (
          <iframe key={attempt} title="Peta lokasi Dinasti Barbershop di Luragung, Kuningan" src={links.embed}
            referrerPolicy="no-referrer-when-downgrade" allowFullScreen
            onLoad={() => setStatus('loaded')} onError={() => setStatus('slow')} />
        )}
      </div>
      <div className="map-actions">
        <a className="btn btn-brass btn-sm" href={links.directions} target="_blank" rel="noopener noreferrer"><Icon name="pin" size={16} /> Rute ke sini</a>
        <a className="btn btn-ghost btn-sm" href={links.open} target="_blank" rel="noopener noreferrer">Buka di Google Maps <Icon name="arrow" size={14} /></a>
        {/* Cross-origin iframe errors can also fire onLoad, so recovery stays available. */}
        {showMap && <button type="button" className="btn btn-ghost btn-sm" onClick={retry}>Muat ulang peta</button>}
      </div>
    </div>
  )
}

export function Location() {
  const { address, mapsUrl, hours, wa, ig } = useSite()
  const now = useNow()
  const todayName = now ? DAY_NAMES[now.day] : null
  const links = mapLinks(mapsUrl, address)

  return (
    <section className="section location" id="lokasi" aria-labelledby="location-title">
      <div className="shell location-grid">
        <div>
          <SectionHead kicker="Temukan kami" id="location-title" title={<>Luragung, <em>Kuningan.</em></>} />
          <ul className="contact-list" data-reveal>
            <li><Icon name="pin" /><div><h3>Alamat</h3><address>{address}</address></div></li>
            <li><Icon name="phone" /><div><h3>WhatsApp</h3><a href={waLink(wa, 'Halo Dinasti')} target="_blank" rel="noopener noreferrer">{prettyWa(wa)}</a></div></li>
            <li><Icon name="phone" /><div><h3>AZWAN</h3><a href={`tel:+${AZWAN.wa}`}>{AZWAN.phoneLabel}</a><a href={waLink(AZWAN.wa, AZWAN.message)} target="_blank" rel="noopener noreferrer">TANYA AZWAN <Icon name="arrow" size={14} /></a></div></li>
            <li><Icon name="ig" /><div><h3>Instagram</h3><a href={`https://www.instagram.com/${ig}/`} target="_blank" rel="noopener noreferrer">@{ig}</a></div></li>
          </ul>
          <div className="hours" data-reveal>
            <div className="hours-head"><h3><Icon name="clock" size={18} /> Jam operasional</h3><OpenStatus /></div>
            <table>
              <tbody>
                {hours.map((h, i) => {
                  const isToday = todayName && parseDays(h.hari).has(DAY_NAMES.indexOf(todayName))
                  return (
                    <tr key={i} className={isToday ? 'is-today' : ''}>
                      <th scope="row">{h.hari}{isToday && <small>Hari ini</small>}</th>
                      <td>{h.tutup ? 'Tutup' : h.jam}</td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        </div>
        <LocationMap key={links.embed} address={address} links={links} />
      </div>
    </section>
  )
}

export function Contact() {
  const { wa, ig } = useSite()
  const waHref = waLink(wa, 'Halo Dinasti, boleh konsultasi soal potongan rambut yang cocok buat saya?')
  const igHref = `https://www.instagram.com/${ig}/`
  return (
    <section className="kontak" id="kontak" aria-labelledby="contact-title">
      <div className="kontak-inner" data-reveal>
        <p className="kicker">Siap tampil lebih keren?</p>
        <h2 id="contact-title">Tanya Langsung<br />ke DINASTI</h2>
        <p>Mau potongan yang sesuai sama karakter kamu? Langsung aja tanya Dinasti. Konsultasi santai, gratis, dan hasilnya dijamin memuaskan.</p>
        <div className="kontak-actions">
          <a className="btn btn-dark" href={waHref} target="_blank" rel="noopener noreferrer"><Icon name="wa" size={18} /> Tanya ke DINASTI via WA</a>
          <a className="btn btn-outline-dark" href={igHref} target="_blank" rel="noopener noreferrer"><Icon name="ig" size={18} /> Follow Instagram</a>
        </div>
        <ul className="kontak-socials">
          <li><a href={waHref} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp Dinasti Barbershop"><Icon name="wa" /></a></li>
          <li><a href={igHref} target="_blank" rel="noopener noreferrer" aria-label="Instagram Dinasti Barbershop"><Icon name="ig" /></a></li>
        </ul>
      </div>
    </section>
  )
}

export function Footer() {
  return (
    <footer className="footer">
      <div className="shell footer-inner">
        <a className="brand" href="#top"><img className="brand-logo" src="/assets/logo-dinasti.png" alt="Dinasti Barbershop" width="290" height="233" /></a>
        <nav aria-label="Navigasi footer"><ul>{NAV.map(([id, label]) => <li key={id}><a href={`#${id}`}>{label}</a></li>)}</ul></nav>
        <p>© 2026 Dinasti Barbershop · Luragung, Kuningan<br /><small>Made with care by Velora Studio</small></p>
      </div>
    </footer>
  )
}

/** Floating WhatsApp that steps aside while the hero (which has its own WhatsApp button) is on screen. */
export function WaFloat() {
  const { wa } = useSite()
  const [hidden, setHidden] = useState(true)
  useEffect(() => {
    const hero = document.querySelector('.hero')
    if (!hero) { setHidden(false); return }
    const io = new IntersectionObserver(([e]) => setHidden(e.isIntersecting))
    io.observe(hero)
    return () => io.disconnect()
  }, [])
  return (
    <a className={`wa-float ${hidden ? 'is-hidden' : ''}`} href={waLink(wa, 'Halo Dinasti, boleh konsultasi soal potongan rambut yang cocok buat saya?')}
      target="_blank" rel="noopener noreferrer" aria-label="Chat WhatsApp Dinasti Barbershop" tabIndex={hidden ? -1 : 0}>
      <Icon name="wa" size={28} />
    </a>
  )
}

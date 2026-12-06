import React, { useEffect, useRef, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { farm } from './config'
import './styles.css'

const Arrow = ({ direction = '→' }) => <span className="arrow" aria-hidden="true">{direction}</span>
const FarmMark = () => <span className="farm-mark" aria-hidden="true"><svg viewBox="0 0 48 48"><path d="M7 34V15l17-8 17 8v19M14 30c4-6 8-9 12-9s8 3 12 9M19 38v-7h10v7M6 38h36"/><text x="24" y="31">AR</text></svg></span>

function Header({ gallery = false }) {
  return <header className="site-header"><a className="brand" href="/" aria-label="AR Cattle Farm home"><FarmMark /><span><strong>AR Cattle Farm</strong><small>A venture of AR Enterprises</small></span></a><nav aria-label="Primary navigation"><a href={gallery ? '/' : '#about'}>About</a><a href={gallery ? '/' : '#visit'}>Visit us</a><a className="nav-button" href={gallery ? '/' : '/gallery'}>{gallery ? 'Home' : 'Gallery'} <Arrow /></a></nav></header>
}

function Reveal({ children, className = '' }) {
  const ref = useRef(null); const [visible, setVisible] = useState(false)
  useEffect(() => { const obs = new IntersectionObserver(([entry]) => { if (entry.isIntersecting) { setVisible(true); obs.disconnect() } }, { threshold: .1 }); if (ref.current) obs.observe(ref.current); return () => obs.disconnect() }, [])
  return <div ref={ref} className={`reveal ${visible ? 'is-visible' : ''} ${className}`}>{children}</div>
}

function MediaModal({ media, onClose }) {
  const swipeStart = useRef(null)
  useEffect(() => { const key = (event) => event.key === 'Escape' && onClose(); window.addEventListener('keydown', key); return () => window.removeEventListener('keydown', key) }, [onClose])
  const onMediaDown = (event) => { swipeStart.current = event.clientX }
  const onMediaUp = (event) => { if (swipeStart.current !== null && Math.abs(event.clientX - swipeStart.current) > 55) onClose(); swipeStart.current = null }
  const mediaProps = { onDoubleClick: onClose, onPointerDown: onMediaDown, onPointerUp: onMediaUp, onPointerCancel: () => { swipeStart.current = null } }
  return <div className="media-modal" role="dialog" aria-modal="true" aria-label={media.type === 'video' ? 'Expanded farm video' : 'Expanded farm photograph'} onClick={onClose}><div className="media-modal-card" onClick={(event) => event.stopPropagation()}>{media.type === 'video' ? <video controls autoPlay playsInline poster={media.poster} {...mediaProps}><source src={media.src} type="video/mp4" /></video> : <img src={media.src} alt={media.alt} {...mediaProps} /> }<p>{media.label}</p></div></div>
}

function Coverflow() {
  const [active, setActive] = useState(0); const [drag, setDrag] = useState(0); const [isDragging, setIsDragging] = useState(false); const [lightbox, setLightbox] = useState(null); const start = useRef(null)
  const total = farm.images.length
  const move = (step) => setActive((current) => (current + step + total) % total)
  const onPointerDown = (event) => { start.current = event.clientX; setIsDragging(true); event.currentTarget.setPointerCapture?.(event.pointerId) }
  const onPointerMove = (event) => { if (start.current !== null) setDrag(event.clientX - start.current) }
  const onPointerUp = () => { if (Math.abs(drag) > 38) move(drag < 0 ? 1 : -1); setDrag(0); setIsDragging(false); start.current = null }
  useEffect(() => { const key = (event) => { if (event.key === 'ArrowRight') move(1); if (event.key === 'ArrowLeft') move(-1); if (event.key === 'Escape') setLightbox(null) }; window.addEventListener('keydown', key); return () => window.removeEventListener('keydown', key) }, [])
  return <>
    <div className={`coverflow ${isDragging ? 'dragging' : ''}`} tabIndex="0" aria-label="Farm photographs carousel" onPointerDown={onPointerDown} onPointerMove={onPointerMove} onPointerUp={onPointerUp} onPointerCancel={onPointerUp}>
      {farm.images.map((image, index) => { let offset = index - active; if (offset > total / 2) offset -= total; if (offset < -total / 2) offset += total; const visible = Math.abs(offset) <= 2; const step = typeof window !== 'undefined' && window.innerWidth < 700 ? window.innerWidth * .49 : 275; const x = offset * step + drag; const scale = offset === 0 ? 1 : .78; const baseRotation = offset === 0 ? 0 : offset < 0 ? -7 : 7; const liveRotation = baseRotation + drag * (offset === 0 ? .045 : .012); return <button key={image.src} className={`cover-card ${offset === 0 ? 'active' : ''} ${visible ? '' : 'hidden-card'}`} style={{ '--x': `${x}px`, '--scale': scale, '--rotate': `${liveRotation}deg`, '--depth': 20 - Math.abs(offset) }} onClick={() => offset === 0 && Math.abs(drag) < 8 ? setLightbox(image) : setActive((active + offset + total) % total)} aria-label={`${image.label}. ${offset === 0 ? 'Open image' : 'Make active'}`}><img src={image.src} alt={image.alt} draggable="false" /><span>{image.label}</span></button> })}
    </div>
    {lightbox && <MediaModal media={lightbox} onClose={() => setLightbox(null)} />}
  </>
}

function FarmFilm({ hero = false }) {
  return <section className={`farm-film ${hero ? 'farm-film-hero' : ''}`}><video autoPlay muted loop playsInline poster={farm.heroImage} aria-label="Edited AR Cattle Farm footage"><source src={hero ? farm.heroVideo : farm.video} type="video/mp4" /></video><div className="film-wash" /><div className="film-copy"><p className="overline overline-light">{hero ? 'A short farm edit' : 'Moving images'}</p><h2>{hero ? <>Land. Cattle.<br /><em>Good care.</em></> : <>The work<br /><em>keeps moving.</em></>}</h2><span>{hero ? 'A cut from the herd' : 'Selected footage from the farm'}</span></div></section>
}

function Home() { const [media, setMedia] = useState(null); return <><Header /><main>
  <section className="hero"><div className="hero-heading"><p className="overline">{farm.eyebrow}</p><h1>Good land.<br /><em>Good care.</em></h1><p className="hero-intro">A quiet, considered cattle farm in Karachi — where patience, good land and daily care come together.</p></div><Coverflow /><div className="hero-note"><span>Swipe or use the arrows to explore</span><span>AR / 01</span></div></section><FarmFilm hero />
  <section className="statement section-pad" id="about"><Reveal><div className="section-label"><span>Our approach</span><span>01 / 04</span></div><div className="statement-grid"><h2>Good work<br /><em>speaks quietly.</em></h2><div className="body-copy"><p className="large-copy">{farm.intro}</p><p>From first light over the fields to the last check of the day, the farm is looked after with patience and practical care.</p><a className="under-link" href="/gallery">See the gallery <Arrow /></a></div></div></Reveal></section>
  <section className="heritage-strip"><div><strong>Karachi</strong><span>Warm earth, open sky</span></div><div><strong>01</strong><span>Family-run operation</span></div><div><strong>Care</strong><span>In every detail</span></div></section>
  <section className="field-story section-pad"><Reveal><div className="section-label"><span>Life at the farm</span><span>02 / 04</span></div><div className="story-heading"><h2>Made for<br /><em>the long view.</em></h2><p>There is a rhythm to a well-run farm. The land, the animals and the people who care for them all have room to do what they do best.</p></div></Reveal><div className="editorial-gallery"><Reveal className="editorial-image image-large"><button className="editorial-media-button" onClick={() => setMedia(farm.images[1])} aria-label="Open The land photograph"><img src={farm.images[1].src} alt={farm.images[1].alt} loading="lazy" /></button><p>The land</p></Reveal><Reveal className="editorial-image image-small"><button className="editorial-media-button" onClick={() => setMedia(farm.images[2])} aria-label="Open The animals photograph"><img src={farm.images[2].src} alt={farm.images[2].alt} loading="lazy" /></button><p>The animals</p></Reveal><Reveal className="editorial-image image-wide"><button className="editorial-media-button" onClick={() => setMedia(farm.images[4])} aria-label="Open Everyday care photograph"><img src={farm.images[4].src} alt={farm.images[4].alt} loading="lazy" /></button><p>Everyday care</p></Reveal></div><div className="center-button"><a className="button button-outline" href="/gallery">View all photographs <Arrow /></a></div></section>
  <section className="video-section"><video autoPlay muted loop playsInline poster={farm.heroImage} aria-label="Cattle moving through a field"><source src={farm.video} type="video/mp4" /></video><div className="video-copy"><p className="overline overline-light">A working day</p><h2>There is time<br /><em>for things to grow.</em></h2></div></section>
  <section className="visit section-pad" id="visit"><Reveal><div className="section-label"><span>Come and see us</span><span>03 / 04</span></div><div className="visit-grid"><div><h2>You are<br /><em>welcome here.</em></h2><p className="visit-copy">We welcome visitors, friends and fellow business owners by arrangement.</p></div><div className="visit-card"><a className="qr" href={farm.siteUrl} aria-label="Open the AR Cattle Farm application"><img src="/images/site-qr.svg" alt="QR code for the AR Cattle Farm application" /></a><div><p className="card-label">Open the application</p><p>Scan to open the AR Cattle Farm web application.</p><p className="muted">Northern Bypass</p></div></div></div><div className="contact-row"><div><span className="card-label">Speak with us</span><a href={`tel:${farm.phoneLink}`}>{farm.phoneDisplay}</a></div><div><span className="card-label">WhatsApp</span><a href={farm.whatsappLink}>Start a conversation <Arrow /></a></div></div></Reveal></section>
</main>{media && <MediaModal media={media} onClose={() => setMedia(null)} />}<Footer /></> }

const galleryVideos = [{ src: '/video/hero-farm-edit.mp4', poster: '/images/farm-01.jpg', label: 'The short farm edit' }, { src: '/video/ar-farm-tour.mp4', poster: '/images/farm-04.jpg', label: 'A working day at the farm' }]
function Gallery() { const [media, setMedia] = useState(null); return <><Header gallery /><main className="gallery-page"><section className="gallery-intro section-pad"><p className="overline">AR Cattle Farm / Gallery</p><h1>The farm,<br /><em>as it is.</em></h1><p>Animals, open land and the steady work of keeping both in good order.</p></section><FarmFilm /><section className="gallery-grid section-pad">{farm.images.map((image, i) => <Reveal key={image.src} className={`gallery-item gallery-${i + 1}`}><button className="gallery-media-button" onClick={() => setMedia(image)} aria-label={`Open ${image.label}`}><img src={image.src} alt={image.alt} loading={i < 2 ? 'eager' : 'lazy'} /><span className="media-open">View</span></button><div><span>0{i + 1}</span><p>{image.label}</p></div></Reveal>)}</section><section className="gallery-videos section-pad"><div className="section-label"><span>Short films</span><span>Moving images</span></div><div className="video-grid">{galleryVideos.map((video) => <button className="video-tile" key={video.src} onClick={() => setMedia({ ...video, type: 'video' })} aria-label={`Play ${video.label}`}><img src={video.poster} alt="" /><span className="video-play">Play</span><strong>{video.label}</strong></button>)}</div></section></main>{media && <MediaModal media={media} onClose={() => setMedia(null)} />}<Footer /></> }
function Footer() { return <footer><div className="footer-brand"><FarmMark /> <span>Cattle Farm</span></div><p>{farm.eyebrow}<br /><small>Karachi, Pakistan</small></p><a href="#top">Back to top ↑</a></footer> }
function App() { return window.location.pathname === '/gallery' ? <Gallery /> : <Home /> }
createRoot(document.getElementById('root')).render(<App />)

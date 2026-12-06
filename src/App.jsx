import { useState, useEffect } from 'react'
import './App.css'

const skills = [
  { naam: 'Python', niveau: 4 },
  { naam: 'PHP', niveau: 4 },
  { naam: 'HTML', niveau: 4 },
  { naam: 'CSS', niveau: 4 },
  { naam: 'Laravel', niveau: 3 },
  { naam: 'C#', niveau: 2 },
  { naam: 'JavaScript', niveau: 2 },
  { naam: 'React', niveau: 2 },
  { naam: 'Tailwind', niveau: 1 },
]

const projecten = [
  {
    id: 'svd-carcleaning',
    titel: 'SVD CarCleaning',
    detailTitel: 'SVD carcleaning',
    beschrijving:
      'Website gemaakt voor een kennis van mij, met een contactformulier en responsive design.',
    uitlegTekst:
      'Voor dit project wou ik graag alles weergeven voor de eigenaar van het bedrijf, wat belangrijk is om te zien als gebruiker. Van een home pagina tot de fotos en videos van het bedrijf. Hiervoor ben ik eerst gaan kijken voor een design, wat past bij de behoeftes van het bedrijf. Vervolgens ben ik aan het werk gegaan met de styling hiervan en ben ik gaan programmeren om alles zo overzichtelijk mogelijk te houden voor zowel het bedrijf als de gebruiker. Door te beginnen met een mobile-first design is het te gebruiken op elke device. Omdat ik deze website voor iemand heb gemaakt, omdat ik dat graag wou, heb ik de deployment gedaan door gebruik te maken van Vercel.',
    technischePunten:
      'Voor de website heb ik gebruik gemaakt van HTML & CSS hiermee heb ik een semantische opbouw gemaakt en een mooie styling met de flexbox en grid technieken. Door de mobile-first aanpak te doen heb ik eerst vanuit een klein scherm het ontwerp gemaakt, zodat het op elke apparaat naar behoren werkt. De interactieve en bewegende delen van de website heb ik met JavaScript gemaakt. Het UI design is zo overzichtelijk mogelijk gemaakt, zodat het voor iedereen bruikbaar is. De versiebeheer heb ik gedaan met GIT en de deployment met Vercel, zodat de website altijd aan staat en de laatste versie van de code beschikbaar is.',
    afbeelding_diensten: ['/Images/diensten_SVD.png'],
    diensten_alt: 'Diensten pagina van SVD Carcleaning',
    afbeelding_telefoon: ['/Images/telefoon_SVD.png'],
    telefoon_alt: 'Mobiele weergave van SVD Carcleaning',
    afbeelding_fotosvideos: ['/Images/fotosvideos_SVD.png'],
    fotosvideos_alt: 'foto - en videos pagina van SVD Carcleaning',
    tags: ['HTML', 'CSS'],
    kaartKlasse: 'kaart_stijl_1',
    bgImage: '/Images/blok1.png',
  },
  {
    id: 'project-hvc',
    titel: 'Project HVC',
    detailTitel: 'project HVC',
    beschrijving: 'Een webapplicatie voor een warmtepomp met fictieve data',
    uitlegTekst:
      'Voor HVC heb ik een interactieve frontend-weergave van een warmtepomp nagebouwd om storingen in een keer te kunnen zien. Door gebruik te maken van schaalbare SVG-graphics heb ik de verschillende onderdelen van de installatie visueel uitgewerkt. Op basis van fictieve data verandert de UI dynamisch van kleur per specifiek onderdeel zodra daar een storing optreedt, wat zorgt voor een duidelijke foutdiagnose',
    technischePunten:
      'SVG-visualisatie: De warmtepomp en losse componenten nagebouwd met schaalbare SVGs Dynamische statusweergave: Onderdelen kleuren automatisch mee op basis van actieve storingen. Data-integratie: Opgezet en getest met realistische ficitieve data om verschillende storingsscenarios te simuleren. UI/UX: Gericht op snel en overzichtelijk inzicht bij foutmeldingen.',
    afbeelding_hvc: ['/Images/afbeelding_hvc.png'],
    hvc_alt: 'afbeelding van de HVC warmtepomp applicatie met een storing voorbeeld',
    tags: ['PHP', 'Blade', 'CSS'],
    kaartKlasse: 'kaart_stijl_2',
    bgImage: '/Images/blok2.png',
  },
  {
    id: 'webshop-stage',
    titel: 'Webshop project stage',
    detailTitel: 'webshop project stage',
    beschrijving:
      'Een webshop gemaakt tijdens mijn stage, met een admin panel en een database voor producten.',
    uitlegTekst:
      'Dit project heb ik tijdens mijn eerstejaarsstage samen met andere medestudenten gebouwd. We werkten in teamverband aan de toepassing en ik heb mij daarbij vooral gericht op de webshop zelf. Ik zorgde ervoor dat de producten dynamisch uit de database werden opgehaald en netjes op de pagina verschenen, zodat bezoekers door het aanbod konden bladeren en items in hun winkelwagen konden plaatsen. Daarnaast heb ik het bestelproces en de verschillende feedbackmomenten (zoals een geplaatste of mislukte bestelling) uitgewerkt. Samen met het team hebben we ook API’s gebouwd en gekoppeld om data soepel tussen onderdelen en de database te laten verlopen.',
    technischePunten:
      'Databasekoppeling: Producten en bestelgegevens dynamisch opgehaald en weergegeven vanuit de database. API’s: Samen met medestudenten API’s ontwikkeld en aangesloten voor data-uitwisseling. Webshop & winkelwagen: Overzicht van producten, winkelwagenfunctionaliteit en bestelflow (aanvraag, bevestiging en foutmelding) opgebouwd. Samenwerking: Afgestemd met medestudenten over structuur, data en koppelingen binnen het project. Frontend & interactie: Pagina’s en interactieve onderdelen uitgewerkt met HTML, CSS en JavaScript.',
    afbeelding_home: ['/Images/home.png'],
    home_alt: 'afbeelding van de homepagina van de webshop',
    afbeelding_order_failed: ['/Images/order_failed.png'],
    order_failed_alt:
      'afbeelding als een order mislukt is in de webshop',
    afbeelding_order_placed: ['/Images/order_placed.png'],
    order_placed_alt:
      'afbeelding als een order succesvol is geplaatst in de webshop',
    afbeelding_order_request: ['/Images/order_request.png'],
    order_request_alt:
      'afbeelding van de besteken aanvraag pagina in de webshop',
    afbeelding_shoppingcart: ['/Images/shoppingcart.png'],
    shoppingcart_alt: 'afbeelding van de winkelwagen pagina in de webshop',
    tags: ['HTML', 'CSS', 'JavaScript'],
    kaartKlasse: 'kaart_stijl_3',
    bgImage: '/Images/blok3.png',
  },
]

function ProjectGalerij({ slides }) {
  const [vergroteSlide, setVergroteSlide] = useState(null)

  if (!slides.length) return null

  return (
    <>
      <div className={`galerij_rij ${slides.length === 1 ? 'enkele_afbeelding' : ''}`}>
        {slides.map((slide, index) => (
          <button
            key={slide.src + index}
            type="button"
            onClick={() => setVergroteSlide(slide)}
            className="galerij_kaart"
            aria-label={`Vergroot ${slide.label}`}
          >
            <div className="galerij_img_container">
              <img src={slide.src} alt={slide.alt} className="galerij_img" />
            </div>
            <span className="galerij_label">{slide.label} ⤢</span>
          </button>
        ))}
      </div>

      {vergroteSlide && (
        <div
          className="lightbox_overlay"
          onClick={() => setVergroteSlide(null)}
          role="dialog"
          aria-modal="true"
          aria-label={vergroteSlide.alt}
        >
          <div className="lightbox_inhoud" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              onClick={() => setVergroteSlide(null)}
              className="lightbox_sluit"
              aria-label="Sluiten"
            >
              ✕
            </button>
            <img src={vergroteSlide.src} alt={vergroteSlide.alt} className="lightbox_img" />
            <p className="lightbox_onderschrift">{vergroteSlide.alt}</p>
          </div>
        </div>
      )}
    </>
  )
}

function App() {
  const [huidigePagina, setHuidigePagina] = useState('home') // 'home' | 'projecten'
  const [geselecteerdProjectId, setGeselecteerdProjectId] = useState(null)
  const [gekopieerd, setGekopieerd] = useState(false)
  const [actieveSectie, setActieveSectie] = useState('')
  const [donkerThema, setDonkerThema] = useState(() => {
    const opgeslagen = localStorage.getItem('felicia-thema')
    if (opgeslagen) return opgeslagen === 'dark'
    return window.matchMedia('(prefers-color-scheme: dark)').matches
  })

  useEffect(() => {
    localStorage.setItem('felicia-thema', donkerThema ? 'dark' : 'light')
  }, [donkerThema])

  const openProjectenPagina = (projectId = null) => {
    setGeselecteerdProjectId(projectId)
    setHuidigePagina('projecten')
  }

  useEffect(() => {
    if (huidigePagina !== 'projecten') return

    const timer = setTimeout(() => {
      if (geselecteerdProjectId) {
        const doelElement = document.getElementById(`project-${geselecteerdProjectId}`)
        if (doelElement) {
          doelElement.scrollIntoView({ behavior: 'smooth', block: 'start' })
          return
        }
      }
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }, 60)

    return () => clearTimeout(timer)
  }, [huidigePagina, geselecteerdProjectId])

  const openHomePagina = (targetId = null) => {
    setGeselecteerdProjectId(null)
    setHuidigePagina('home')
    setTimeout(() => {
      if (targetId) {
        const element = document.getElementById(targetId)
        if (element) {
          element.scrollIntoView({ behavior: 'smooth', block: 'start' })
          return
        }
      }
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }, 50)
  }

  const handleNavClick = (e, targetId) => {
    e.preventDefault()
    openHomePagina(targetId)
  }

  const handleKopieerEmail = () => {
    navigator.clipboard.writeText('felicia@voorbeeld.nl') // Vervang door jouw echte e-mail
    setGekopieerd(true)
    setTimeout(() => setGekopieerd(false), 2500)
  }

  // Zorgt ervoor dat blokken vloeiend infaden tijdens het scrollen op de hoofdpagina
  useEffect(() => {
    if (huidigePagina !== 'home') return

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('zichtbaar')
            if (entry.target.id) {
              setActieveSectie(entry.target.id)
            }
          }
        })
      },
      { threshold: 0.15 }
    )

    const blokken = document.querySelectorAll('.reveal')
    blokken.forEach((blok) => observer.observe(blok))

    return () => observer.disconnect()
  }, [huidigePagina])

  return (
    <div id="top" className={`pagina_wrapper ${donkerThema ? 'dark' : 'light'}`}>
      {/* Navigatiebalk */}
      <header className="top_page">
        {huidigePagina === 'home' && (
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault()
              openHomePagina('top')
            }}
            className="polaroid_link"
          >
            <img className="polaroid" src="/Images/polaroid.png" alt="Polaroid van Felicia" />
          </a>
        )}

        <div className={`balk ${huidigePagina === 'projecten' ? 'balk_zonder_polaroid' : ''}`}>
          <nav className="text_balk" aria-label="Hoofdnavigatie">
            <a
              href="#wie-ben-ik"
              className={huidigePagina === 'home' && actieveSectie === 'wie-ben-ik' ? 'actief' : ''}
              onClick={(e) => handleNavClick(e, 'wie-ben-ik')}
            >
              Wie ben ik?
            </a>
            <a
              href="#projecten"
              className={huidigePagina === 'home' && actieveSectie === 'projecten' ? 'actief' : ''}
              onClick={(e) => handleNavClick(e, 'projecten')}
            >
              Projecten
            </a>
            <a
              href="#contact"
              className={huidigePagina === 'home' && actieveSectie === 'contact' ? 'actief' : ''}
              onClick={(e) => handleNavClick(e, 'contact')}
            >
              Contact
            </a>

            <button
              type="button"
              onClick={() => setDonkerThema((prev) => !prev)}
              className="thema_knop"
              aria-label={donkerThema ? 'Schakel naar licht thema' : 'Schakel naar donker thema'}
              title={donkerThema ? 'Lichte modus' : 'Donkere modus'}
            >
              <span className="thema_icoon">{donkerThema ? '☀️' : '🌙'}</span>
              <span className="thema_tekst">{donkerThema ? 'Licht' : 'Donker'}</span>
            </button>
          </nav>
        </div>
      </header>

      {huidigePagina === 'home' ? (
        /* --- HOOFDPAGINA --- */
        <main className="blokken_pagina">
          {/* Blok 0: Eigenschappen */}
          <section id="woorden_felicia" className="kaart tekst_blok_0 reveal">
            <img className="blok_bg" src="/Images/blok0.png" alt="" aria-hidden="true" />
            <div className="blok_inhoud woorden_verspreid">
              <span className="woord woord_1">Leergierig</span>
              <span className="woord woord_2">Creatief</span>
              <span className="woord woord_3">Teamspeler</span>
              <span className="woord woord_4">Hardwerkend</span>
              <span className="woord woord_5">Probleemoplossend</span>
            </div>
          </section>

          {/* Blok 1: Wie ben ik */}
          <section id="wie-ben-ik" className="kaart tekst_blok_1 reveal">
            <img className="blok_bg" src="/Images/blok1.png" alt="" aria-hidden="true" />
            <div className="blok_inhoud">
              <span className="subtitel">Software Developer in opleiding</span>
              <h2>Wie ben ik?</h2>
              <p>
                Hoi! Leuk dat je een kijkje neemt op mijn portfolio. Mijn naam is{' '}
                <strong>Felicia van Stokkum</strong>, ik ben 24 jaar oud en woonachtig in
                Hendrik-Ido-Ambacht. Momenteel studeer ik aan het Da Vinci College in Dordrecht,
                waar ik de opleiding Software Developer volg.
              </p>
              <p>
                Ik vind vrijwel alles aan programmeren interessant: van webdevelopment tot databases.
                In mijn vrije tijd bouw ik graag een website om mee te experimenteren. Het
                allerleukste vind ik de voldoening die je krijgt als een project eindelijk af is en
                werkt zoals bedoeld.
              </p>
            </div>
          </section>

          {/* Blok 2: Projecten */}
          <section id="projecten" className="kaart tekst_blok_2 reveal">
            <img className="blok_bg" src="/Images/blok2.png" alt="" aria-hidden="true" />
            <div className="blok_inhoud">
              <h2>Projecten</h2>
              <div className="projecten_lijst">
                {projecten.map((project) => (
                  <button
                    key={project.id}
                    type="button"
                    onClick={() => openProjectenPagina(project.id)}
                    className="project_item project_knop"
                  >
                    <div className="project_header">
                      <h3>{project.titel}</h3>
                      <span className="pijl">↗</span>
                    </div>
                    <p>{project.beschrijving}</p>
                    <div className="project_tags">
                      {project.tags.map((tag) => (
                        <span key={tag} className="tag">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </section>

          {/* Blok 4: Programmeertalen */}
          <section id="programmeertalen" className="kaart tekst_blok_4 reveal">
            <img className="blok_bg" src="/Images/blok4.png" alt="" aria-hidden="true" />
            <div className="blok_inhoud skills_inhoud">
              <h2>Vaardigheden</h2>
              <div className="skills_lijst">
                {skills.map((skill) => (
                  <div key={skill.naam} className="taal_regel">
                    <span className="taal_naam">{skill.naam}</span>
                    <div className="bolletjes" aria-label={`${skill.niveau} van de 5`}>
                      {[1, 2, 3, 4, 5].map((punt) => (
                        <span
                          key={punt}
                          className={`bolletje ${punt <= skill.niveau ? 'gevuld' : ''}`}
                        />
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Blok 5: Extra klein blok links naast Contact met titel en verspreide woorden */}
          <section id="beschikbaarheid" className="kaart tekst_blok_5 reveal">
            <img className="blok_bg" src="/Images/blok0.png" alt="" aria-hidden="true" />
            <div className="blok_inhoud hobby_inhoud">
              <h2>Hobbies</h2>
              <div className="hobby_woorden_veld">
                <span className="woord hobby_woord_1">gamen</span>
                <span className="woord hobby_woord_2">wandelen</span>
                <span className="woord hobby_woord_3">lezen</span>
                <span className="woord hobby_woord_4">kleuren</span>
              </div>
            </div>
          </section>

          {/* Blok 3: Contact */}
          <section id="contact" className="kaart tekst_blok_3 reveal">
            <img className="blok_bg" src="/Images/blok3.png" alt="" aria-hidden="true" />
            <div className="blok_inhoud contact_inhoud">
              <h2>Contact</h2>
              <p>
                Op zoek naar een enthousiaste stagiaire of junior developer, of gewoon eens
                sparren over code? Stuur gerust een berichtje!
              </p>
              <div className="contact_knoppen">
                <button type="button" onClick={handleKopieerEmail} className="btn_primair">
                  {gekopieerd ? '✓ E-mailadres gekopieerd!' : 'Kopieer e-mailadres'}
                </button>
                <div className="social_links">
                  <a
                    href="https://github.com"
                    target="_blank"
                    rel="noreferrer"
                    className="btn_secundair"
                  >
                    GitHub
                  </a>
                  <a
                    href="https://linkedin.com"
                    target="_blank"
                    rel="noreferrer"
                    className="btn_secundair"
                  >
                    LinkedIn
                  </a>
                </div>
              </div>
            </div>
          </section>
        </main>
      ) : (
        /* --- APARTE PROJECTENPAGINA --- */
        <main className="projecten_pagina">
          <div className="projecten_topbalk">
            <button
              type="button"
              onClick={() => openHomePagina('projecten')}
              className="btn_secundair terug_knop"
            >
              ← Terug naar hoofdpagina
            </button>
          </div>

          <section className="kaart project_intro_kaart">
            <img className="blok_bg" src="/Images/blok0.png" alt="" aria-hidden="true" />
            <div className="blok_inhoud">
              <span className="subtitel">Projectenoverzicht</span>
              <h2>Mijn Projecten</h2>
              <p>
                Hieronder vind je een overzicht van de projecten waar ik aan heb gewerkt.
              </p>
            </div>
          </section>

          <div className="projecten_onder_elkaar">
            {projecten.map((project) => {
              const dienstenSrc = Array.isArray(project.afbeelding_diensten)
                ? project.afbeelding_diensten[0]
                : project.afbeelding_diensten
              const telefoonSrc = Array.isArray(project.afbeelding_telefoon)
                ? project.afbeelding_telefoon[0]
                : project.afbeelding_telefoon
              const fotosvideosSrc = Array.isArray(project.afbeelding_fotosvideos)
                ? project.afbeelding_fotosvideos[0]
                : project.afbeelding_fotosvideos
              const hvcSrc = Array.isArray(project.afbeelding_hvc)
                ? project.afbeelding_hvc[0]
                : project.afbeelding_hvc
              const homeSrc = Array.isArray(project.afbeelding_home)
                ? project.afbeelding_home[0]
                : project.afbeelding_home
              const orderFailedSrc = Array.isArray(project.afbeelding_order_failed)
                ? project.afbeelding_order_failed[0]
                : project.afbeelding_order_failed
              const orderPlacedSrc = Array.isArray(project.afbeelding_order_placed)
                ? project.afbeelding_order_placed[0]
                : project.afbeelding_order_placed
              const orderRequestSrc = Array.isArray(project.afbeelding_order_request)
                ? project.afbeelding_order_request[0]
                : project.afbeelding_order_request
              const shoppingcartSrc = Array.isArray(project.afbeelding_shoppingcart)
                ? project.afbeelding_shoppingcart[0]
                : project.afbeelding_shoppingcart

              const slides = [
                dienstenSrc && {
                  src: dienstenSrc,
                  alt: project.diensten_alt || `${project.detailTitel} diensten`,
                  label: 'Diensten',
                },
                telefoonSrc && {
                  src: telefoonSrc,
                  alt: project.telefoon_alt || `${project.detailTitel} mobiel`,
                  label: 'Mobiel',
                },
                fotosvideosSrc && {
                  src: fotosvideosSrc,
                  alt: project.fotosvideos_alt || `${project.detailTitel} foto en video`,
                  label: 'Foto & video',
                },
                hvcSrc && {
                  src: hvcSrc,
                  alt: project.hvc_alt || `${project.detailTitel} applicatie`,
                  label: 'Warmtepomp UI',
                },
                homeSrc && {
                  src: homeSrc,
                  alt: project.home_alt || `${project.detailTitel} home`,
                  label: 'Home',
                },
                shoppingcartSrc && {
                  src: shoppingcartSrc,
                  alt: project.shoppingcart_alt || `${project.detailTitel} winkelwagen`,
                  label: 'Winkelwagen',
                },
                orderRequestSrc && {
                  src: orderRequestSrc,
                  alt: project.order_request_alt || `${project.detailTitel} bestelaanvraag`,
                  label: 'Bestelaanvraag',
                },
                orderPlacedSrc && {
                  src: orderPlacedSrc,
                  alt: project.order_placed_alt || `${project.detailTitel} bestelling geplaatst`,
                  label: 'Bestelling geplaatst',
                },
                orderFailedSrc && {
                  src: orderFailedSrc,
                  alt: project.order_failed_alt || `${project.detailTitel} bestelling mislukt`,
                  label: 'Bestelling mislukt',
                },
              ].filter(Boolean)

              const isGeselecteerd = geselecteerdProjectId === project.id

              return (
                <section
                  key={project.id}
                  id={`project-${project.id}`}
                  className={`kaart project_leeg_vak ${project.kaartKlasse} ${isGeselecteerd ? 'geselecteerd_project_vak' : ''
                    }`}
                >
                  <img className="blok_bg" src={project.bgImage} alt="" aria-hidden="true" />
                  <div className="blok_inhoud">
                    <h2>{project.detailTitel}</h2>
                    {project.uitlegTekst && <p>{project.uitlegTekst}</p>}
                    {project.technischePunten && <p>{project.technischePunten}</p>}

                    <ProjectGalerij slides={slides} />
                  </div>
                </section>
              )
            })}
          </div>
        </main>
      )}

      <footer className="footer">
        <p>© {new Date().getFullYear()} Felicia van Stokkum — Gemaakt met React</p>
      </footer>
    </div>
  )
}

export default App
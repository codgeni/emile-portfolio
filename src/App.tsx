import { useState } from 'react';
import { ArrowUpRight, Mail, Menu, ShieldCheck, X } from 'lucide-react';
import { PORTFOLIO_IMAGES } from './data/portfolioAssets';

const CONTACT_EMAIL = 'emilejr.pro@gmail.com';

const MODULES = [
  {
    id: '01',
    meta: 'Module 01 · Objets connectés & Malwares',
    title: "01. Les menaces & l'IoT",
    image: PORTFOLIO_IMAGES.iot,
    alt: 'Objets connectés domestiques et routeur sur socle blanc minimaliste',
    description:
      "Analyse de la vulnérabilité des objets connectés (caméras, capteurs, routeurs) souvent privés de mises à jour de sécurité, et protection contre les logiciels malveillants (logiciels espions, publicités indésirables) grâce aux outils anti-espions.",
    points: [
      'Identification des failles liées aux firmwares non maintenus.',
      'Segmentation des équipements IoT sur un réseau dédié.',
      'Prévention contre les spywares et adwares indésirables.',
    ],
  },
  {
    id: '02',
    meta: 'Module 02 · Identité numérique & Cloud',
    title: '02. Protection des comptes',
    image: PORTFOLIO_IMAGES.auth,
    alt: 'Smartphone et clé de sécurité matérielle bleue illustrant la double authentification',
    description:
      "Maîtrise des réflexes essentiels du quotidien : navigation privée sur un poste partagé, authentification à deux facteurs (mot de passe + empreinte digitale) et gestion des applications approuvées dans le cloud.",
    points: [
      'Déploiement de la 2FA combinant connaissance et biométrie.',
      'Hygiène de session sur les terminaux publics ou partagés.',
      "Audit régulier des permissions d'accès aux comptes cloud.",
    ],
  },
  {
    id: '03',
    meta: 'Module 03 · Chiffrement & Infrastructure',
    title: '03. Réseaux sans fil (Wi-Fi)',
    image: PORTFOLIO_IMAGES.wifi,
    alt: "Point d'accès Wi-Fi blanc associé à des ondes concentriques en verre bleu",
    description:
      "Compréhension que masquer le nom du réseau (SSID) ne suffit pas à le sécuriser. Il est indispensable de modifier les identifiants par défaut et d'activer un chiffrement robuste comme le WPA2.",
    points: [
      "Pourquoi le masquage SSID n'offre pas une protection suffisante.",
      "Remplacement systématique des identifiants d'administration par défaut.",
      'Configuration du chiffrement WPA2/WPA3 pour protéger le trafic local.',
    ],
  },
  {
    id: '04',
    meta: 'Module 04 · Surveillance & Réponse SOC',
    title: '04. Gestion des incidents',
    image: PORTFOLIO_IMAGES.soc,
    alt: "Centre opérationnel de sécurité lumineux avec postes d'analyse réseau",
    description:
      "Découverte du rôle clé des équipes de gestion des incidents (SOC) chargées d'enquêter, de détecter les anomalies et d'intervenir rapidement pour protéger l'entreprise et ses données.",
    points: [
      "Lecture et corrélation des journaux d'événements système.",
      'Confinement rapide des postes compromis pour stopper la propagation.',
      "Restauration contrôlée des services et retour d'expérience.",
    ],
  },
] as const;

const PILLARS = [
  {
    category: 'reseau',
    domain: 'Réseau & IoT',
    title: 'Objets connectés (IoT)',
    text: "Les équipements domestiques et professionnels connectés manquent souvent de suivi logiciel. Une mise à jour régulière et un réseau segmenté réduisent drastiquement les risques d'intrusion.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="w-5 h-5" aria-hidden="true">
        <rect x="4" y="4" width="6" height="6" rx="1.5" stroke="currentColor" strokeWidth="1.7" />
        <rect x="14" y="4" width="6" height="6" rx="1.5" stroke="currentColor" strokeWidth="1.7" />
        <rect x="9" y="14" width="6" height="6" rx="1.5" stroke="currentColor" strokeWidth="1.7" />
        <path
          d="M10 7H14M7 10V12.5C7 13.3 7.7 14 8.5 14H9M17 10V12.5C17 13.3 16.3 14 15.5 14H15"
          stroke="currentColor"
          strokeWidth="1.7"
        />
      </svg>
    ),
  },
  {
    category: 'identite',
    domain: 'Identité & Cloud',
    title: 'Authentification forte (2FA)',
    text: "Combiner ce que l'on sait (un mot de passe) avec ce que l'on est (une empreinte digitale) ou ce que l'on possède bloque la grande majorité des tentatives de piratage de compte.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="w-5 h-5" aria-hidden="true">
        <rect x="5" y="11" width="14" height="9" rx="2" stroke="currentColor" strokeWidth="1.7" />
        <path
          d="M8.5 11V7.8C8.5 5.9 10.1 4.3 12 4.3C13.9 4.3 15.5 5.9 15.5 7.8V11"
          stroke="currentColor"
          strokeWidth="1.7"
        />
        <circle cx="12" cy="15.5" r="1.3" fill="currentColor" />
      </svg>
    ),
  },
  {
    category: 'reseau',
    domain: 'Réseau & IoT',
    title: 'Sécurité Wi-Fi & WPA2',
    text: "Changer le mot de passe d'administration du routeur, désactiver les protocoles obsolètes et utiliser le chiffrement WPA2/WPA3 assurent la confidentialité des échanges sur le réseau local.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="w-5 h-5" aria-hidden="true">
        <path d="M4 9.5C8.5 5.5 15.5 5.5 20 9.5" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
        <path d="M7.2 13C9.9 10.5 14.1 10.5 16.8 13" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
        <path d="M10.4 16.3C11.3 15.5 12.7 15.5 13.6 16.3" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
        <circle cx="12" cy="19" r="1.2" fill="currentColor" />
      </svg>
    ),
  },
  {
    category: 'defense',
    domain: 'Défense & SOC',
    title: 'Protection anti-espions',
    text: "Les logiciels espions et publicitaires malveillants s'infiltrent discrètement. Des outils de détection dédiés et une navigation prudente protègent l'intégrité du système.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="w-5 h-5" aria-hidden="true">
        <path
          d="M12 3L5 6V11.5C5 16 8 20 12 21.5C16 20 19 16 19 11.5V6L12 3Z"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinejoin="round"
        />
        <path
          d="M9.5 12.2L11.2 13.9L14.8 10.2"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    category: 'identite',
    domain: 'Identité & Cloud',
    title: 'Vie privée & Cloud',
    text: "Sur un ordinateur partagé, la navigation privée évite de laisser des traces de session. Vérifier les autorisations accordées aux applications cloud garde vos données sous contrôle.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="w-5 h-5" aria-hidden="true">
        <path
          d="M7.5 18H17C19.2 18 21 16.3 21 14.2C21 12.2 19.5 10.6 17.5 10.4C16.8 7.6 14.3 5.5 11.3 5.5C7.9 5.5 5.2 8.2 5.2 11.6C3.9 12.1 3 13.4 3 14.9C3 16.6 4.4 18 6.2 18H7.5Z"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    category: 'defense',
    domain: 'Défense & SOC',
    title: 'Réponse aux incidents',
    text: "Lorsqu'une menace survient, une équipe dédiée analyse les journaux système, isole les machines touchées et restaure les services pour limiter l'impact sur l'organisation.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="w-5 h-5" aria-hidden="true">
        <circle cx="12" cy="12" r="8.5" stroke="currentColor" strokeWidth="1.7" />
        <path d="M12 7.5V12L15 14" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
      </svg>
    ),
  },
] as const;

const CHECKLIST_ITEMS = [
  {
    label: "Activer l'authentification à deux facteurs (2FA) sur mes comptes principaux.",
    defaultChecked: true,
  },
  {
    label: 'Mettre à jour régulièrement mes appareils et objets connectés (IoT).',
    defaultChecked: false,
  },
  {
    label: 'Utiliser le chiffrement WPA2/WPA3 et changer les identifiants par défaut du routeur.',
    defaultChecked: false,
  },
  {
    label: 'Utiliser la navigation privée sur tout ordinateur public ou partagé.',
    defaultChecked: false,
  },
  {
    label: 'Vérifier les autorisations des applications connectées à mon cloud.',
    defaultChecked: false,
  },
] as const;

export default function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div id="haut" className="min-h-screen bg-white text-[#0B192C]">
      {/* =========================================================
          BARRE DE NAVIGATION PRINCIPALE (Contrat 3 zones strict)
         ========================================================= */}
      <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-[#DBEAFE]">
        <div className="max-w-[1200px] mx-auto px-6 h-[72px] flex items-center justify-between gap-8">
          {/* Zone 1 : Marque sur une ligne */}
          <a
            href="#haut"
            className="text-lg font-bold tracking-tight text-[#0B1F4B] whitespace-nowrap shrink-0 hover:text-[#1D4ED8] transition-colors"
          >
            Emile Yves Junior
          </a>

          {/* Zone 2 : 4 liens de navigation épurés */}
          <nav aria-label="Navigation principale" className="hidden md:flex items-center gap-8">
            <a
              href="#parcours"
              className="text-sm font-medium text-[#334E7A] hover:text-[#1D4ED8] transition-colors whitespace-nowrap shrink-0"
            >
              Parcours
            </a>
            <a
              href="#piliers"
              className="text-sm font-medium text-[#334E7A] hover:text-[#1D4ED8] transition-colors whitespace-nowrap shrink-0"
            >
              Piliers
            </a>
            <a
              href="#checklist"
              className="text-sm font-medium text-[#334E7A] hover:text-[#1D4ED8] transition-colors whitespace-nowrap shrink-0"
            >
              Check-list
            </a>
            <a
              href="#contact"
              className="text-sm font-medium text-[#334E7A] hover:text-[#1D4ED8] transition-colors whitespace-nowrap shrink-0"
            >
              Contact
            </a>
          </nav>

          {/* Zone 3 : 1 action principale */}
          <div className="flex items-center gap-3 shrink-0">
            <a
              href="#contact"
              className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 min-h-[42px] text-sm font-semibold text-white bg-[#1D4ED8] rounded-lg hover:bg-[#1E3A8A] transition-colors whitespace-nowrap shrink-0"
            >
              Me contacter
            </a>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label={mobileMenuOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
              aria-expanded={mobileMenuOpen}
              className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg border border-[#DBEAFE] text-[#0B1F4B] hover:bg-[#EFF6FF] transition-colors cursor-pointer"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Menu mobile déroulant */}
        {mobileMenuOpen && (
          <nav
            aria-label="Navigation mobile"
            className="md:hidden bg-white border-t border-[#DBEAFE] px-6 py-4 flex flex-col gap-2"
          >
            {[
              { href: '#parcours', label: 'Parcours' },
              { href: '#piliers', label: 'Piliers' },
              { href: '#checklist', label: 'Check-list' },
              { href: '#contact', label: 'Contact' },
            ].map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className="py-2.5 text-sm font-medium text-[#0B1F4B] hover:text-[#1D4ED8] border-b border-slate-100 last:border-b-0"
              >
                {item.label}
              </a>
            ))}
            <a
              href="#contact"
              onClick={() => setMobileMenuOpen(false)}
              className="mt-2 inline-flex items-center justify-center px-5 py-3 min-h-[44px] text-sm font-semibold text-white bg-[#1D4ED8] rounded-lg hover:bg-[#1E3A8A] transition-colors"
            >
              Me contacter
            </a>
          </nav>
        )}
      </header>

      <main>
        {/* =========================================================
            SECTION 1 : IDENTITÉ & ACCUEIL (Base blanche + accents bleu royal)
           ========================================================= */}
        <section className="relative bg-gradient-to-b from-[#EFF6FF] via-[#F6FAFF] to-white pt-14 pb-20 lg:pt-20 lg:pb-24">
          <div className="max-w-[1200px] mx-auto px-6">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
              {/* Colonne gauche : Hiérarchie éditoriale */}
              <div className="lg:col-span-6 flex flex-col justify-center gap-5">
                <h1 className="text-4xl sm:text-5xl lg:text-[3.5rem] font-bold tracking-tight text-[#0A1B40] leading-[1.06] text-balance">
                  Emile Yves Junior
                </h1>

                <p className="font-serif-editorial text-xl sm:text-2xl font-medium text-[#1D4ED8] leading-snug">
                  Introduction à la cybersécurité — Cisco NetAcad
                </p>

                <p className="text-base text-[#3B5070] leading-relaxed max-w-[54ch]">
                  Un parcours passionnant pour comprendre comment protéger efficacement les données,
                  les appareils et les réseaux dans un monde hyperconnecté.
                </p>

                <div className="flex flex-wrap items-center gap-4 pt-2">
                  <a
                    href="#parcours"
                    className="inline-flex items-center justify-center gap-2 px-6 py-3.5 min-h-[46px] text-sm font-semibold text-white bg-[#1D4ED8] rounded-lg hover:bg-[#1E3A8A] transition-colors whitespace-nowrap"
                  >
                    Découvrir mon parcours
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                  <a
                    href="#checklist"
                    className="inline-flex items-center justify-center px-5 py-3.5 min-h-[46px] text-sm font-semibold text-[#1D4ED8] bg-white border border-[#BFDBFE] rounded-lg hover:bg-[#EFF6FF] hover:border-[#93C5FD] transition-colors whitespace-nowrap"
                  >
                    Check-list au quotidien
                  </a>
                </div>
              </div>

              {/* Colonne droite : Nouvelle image héro bleu saphir */}
              <figure className="lg:col-span-6 rounded-2xl overflow-hidden border border-[#BFDBFE] bg-[#0F265C] min-h-[340px] lg:min-h-[420px] shadow-sm">
                <img
                  src={PORTFOLIO_IMAGES.hero}
                  alt="Architecture en verre bleu saphir symbolisant la sécurité des réseaux et la protection des données"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </figure>
            </div>

            {/* Bandeau de synthèse bleu saphir pleine largeur sous le split */}
            <dl className="mt-14 grid grid-cols-2 md:grid-cols-4 gap-6 p-7 sm:p-8 rounded-2xl bg-gradient-to-r from-[#0B1F4B] via-[#133175] to-[#1D4ED8] text-white">
              <div className="flex flex-col-reverse gap-1">
                <dt className="text-xs sm:text-sm text-[#BFDBFE]">Modules Cisco NetAcad</dt>
                <dd className="text-2xl sm:text-3xl font-bold tracking-tight tabular-nums">04</dd>
              </div>
              <div className="flex flex-col-reverse gap-1 md:pl-6 md:border-l md:border-white/15">
                <dt className="text-xs sm:text-sm text-[#BFDBFE]">Piliers cybersécurité</dt>
                <dd className="text-2xl sm:text-3xl font-bold tracking-tight tabular-nums">06</dd>
              </div>
              <div className="flex flex-col-reverse gap-1 md:pl-6 md:border-l md:border-white/15">
                <dt className="text-xs sm:text-sm text-[#BFDBFE]">Réflexes quotidiens</dt>
                <dd className="text-2xl sm:text-3xl font-bold tracking-tight tabular-nums">05</dd>
              </div>
              <div className="flex flex-col-reverse gap-1 md:pl-6 md:border-l md:border-white/15">
                <dt className="text-xs sm:text-sm text-[#BFDBFE]">Programme suivi</dt>
                <dd className="text-xl sm:text-2xl font-bold tracking-tight">Cisco NetAcad</dd>
              </div>
            </dl>
          </div>
        </section>

        {/* =========================================================
            SECTION 2 : MON PARCOURS DE FORMATION (Cisco NetAcad)
           ========================================================= */}
        <section id="parcours" className="py-20 lg:py-24 bg-white scroll-mt-20">
          <div className="max-w-[1200px] mx-auto px-6">
            <div className="max-w-2xl mb-12 space-y-3">
              <p className="text-sm font-semibold text-[#1D4ED8]">
                Formation certifiante · Cisco NetAcad
              </p>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#0A1B40] text-balance">
                Mon parcours de formation
              </h2>
              <p className="text-[15px] sm:text-base text-[#475569] leading-relaxed">
                Quatre domaines fondamentaux explorés pour appréhender les vulnérabilités actuelles,
                sécuriser les accès quotidiens et comprendre la réponse opérationnelle face aux cybermenaces.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {MODULES.map((mod) => (
                <article
                  key={mod.id}
                  className="group bg-white border border-[#DBEAFE] rounded-2xl overflow-hidden flex flex-col hover:border-[#60A5FA] transition-colors"
                >
                  <div className="aspect-[16/10] bg-gradient-to-br from-[#EFF6FF] to-[#DBEAFE] overflow-hidden border-b border-[#DBEAFE]">
                    <img
                      src={mod.image}
                      alt={mod.alt}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-300"
                    />
                  </div>

                  <div className="p-7 flex flex-col gap-3 flex-1">
                    <p className="text-xs font-semibold text-[#1D4ED8]">{mod.meta}</p>
                    <h3 className="text-xl font-bold tracking-tight text-[#0A1B40]">
                      {mod.title}
                    </h3>
                    <p className="text-[15px] text-[#475569] leading-relaxed">{mod.description}</p>

                    <details className="pf-module-details mt-auto pt-4 border-t border-[#E2E8F0]">
                      <summary className="cursor-pointer text-sm font-semibold text-[#1D4ED8] hover:text-[#1E3A8A] flex items-center justify-between min-h-[38px] select-none">
                        Voir les compétences acquises
                      </summary>
                      <ul className="mt-3 p-4 pl-8 rounded-xl bg-[#F4F8FF] list-disc space-y-1.5 text-sm text-[#334E7A]">
                        {mod.points.map((pt) => (
                          <li key={pt}>{pt}</li>
                        ))}
                      </ul>
                    </details>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* =========================================================
            SECTION 3 : LES PILIERS DE LA CYBERSÉCURITÉ (Surface azur + bleu royal)
           ========================================================= */}
        <section
          id="piliers"
          className="py-20 lg:py-24 bg-[#EFF6FF] border-y border-[#DBEAFE] scroll-mt-20"
        >
          <div className="max-w-[1200px] mx-auto px-6">
            <div className="max-w-2xl mb-10 space-y-3">
              <p className="text-sm font-semibold text-[#1D4ED8]">
                Référentiel essentiel · 6 domaines clés
              </p>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#0A1B40] text-balance">
                Les piliers de la cybersécurité
              </h2>
              <p className="text-[15px] sm:text-base text-[#3B5070] leading-relaxed">
                Filtrez les grands principes de défense par domaine pour explorer comment chaque couche
                protège les utilisateurs, les réseaux et les organisations.
              </p>
            </div>

            <div className="relative">
              <input
                type="radio"
                name="pf-pilier-filter"
                id="pf-filter-tous"
                className="pf-filter-input"
                defaultChecked
              />
              <input
                type="radio"
                name="pf-pilier-filter"
                id="pf-filter-reseau"
                className="pf-filter-input"
              />
              <input
                type="radio"
                name="pf-pilier-filter"
                id="pf-filter-identite"
                className="pf-filter-input"
              />
              <input
                type="radio"
                name="pf-pilier-filter"
                id="pf-filter-defense"
                className="pf-filter-input"
              />

              <div
                className="pf-filter-bar inline-flex flex-wrap gap-1.5 p-1.5 bg-white border border-[#BFDBFE] rounded-xl mb-9"
                role="group"
                aria-label="Filtrer les piliers par domaine"
              >
                <label
                  htmlFor="pf-filter-tous"
                  className="px-4 py-2 min-h-[40px] inline-flex items-center text-xs sm:text-sm font-semibold text-[#334E7A] hover:text-[#1D4ED8] rounded-lg cursor-pointer whitespace-nowrap transition-colors"
                >
                  Tous les piliers (6)
                </label>
                <label
                  htmlFor="pf-filter-reseau"
                  className="px-4 py-2 min-h-[40px] inline-flex items-center text-xs sm:text-sm font-semibold text-[#334E7A] hover:text-[#1D4ED8] rounded-lg cursor-pointer whitespace-nowrap transition-colors"
                >
                  Réseau &amp; IoT (2)
                </label>
                <label
                  htmlFor="pf-filter-identite"
                  className="px-4 py-2 min-h-[40px] inline-flex items-center text-xs sm:text-sm font-semibold text-[#334E7A] hover:text-[#1D4ED8] rounded-lg cursor-pointer whitespace-nowrap transition-colors"
                >
                  Identité &amp; Cloud (2)
                </label>
                <label
                  htmlFor="pf-filter-defense"
                  className="px-4 py-2 min-h-[40px] inline-flex items-center text-xs sm:text-sm font-semibold text-[#334E7A] hover:text-[#1D4ED8] rounded-lg cursor-pointer whitespace-nowrap transition-colors"
                >
                  Défense &amp; SOC (2)
                </label>
              </div>

              <div className="pf-piliers-grid grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {PILLARS.map((pillar) => (
                  <article
                    key={pillar.title}
                    data-category={pillar.category}
                    className="pf-pilier-card p-7 bg-white border border-[#DBEAFE] rounded-2xl flex flex-col gap-4 hover:border-[#3B82F6] transition-colors"
                  >
                    <div className="flex items-center justify-between gap-3">
                      <div className="w-11 h-11 rounded-xl bg-[#1D4ED8] text-white inline-flex items-center justify-center shrink-0">
                        {pillar.icon}
                      </div>
                      <span className="text-xs font-semibold text-[#1D4ED8]">{pillar.domain}</span>
                    </div>
                    <h3 className="text-lg font-bold tracking-tight text-[#0A1B40]">
                      {pillar.title}
                    </h3>
                    <p className="text-sm text-[#475569] leading-relaxed">{pillar.text}</p>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* =========================================================
            SECTION 4 : CHECK-LIST DES BONNES PRATIQUES AU QUOTIDIEN
           ========================================================= */}
        <section id="checklist" className="py-20 lg:py-24 bg-white scroll-mt-20">
          <div className="max-w-[1200px] mx-auto px-6">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
              <div className="lg:col-span-5 space-y-4">
                <p className="text-sm font-semibold text-[#1D4ED8]">
                  Hygiène numérique · Réflexes essentiels
                </p>
                <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#0A1B40] text-balance">
                  Check-list des bonnes pratiques au quotidien
                </h2>
                <p className="text-[15px] sm:text-base text-[#475569] leading-relaxed">
                  Cochez chaque action que vous appliquez déjà pour évaluer votre niveau de
                  protection personnelle et renforcer durablement la sécurité de vos appareils.
                </p>

                <div className="mt-6 p-6 rounded-2xl bg-gradient-to-br from-[#0B1F4B] to-[#1E3A8A] text-white space-y-2">
                  <p className="text-xs font-semibold text-[#93C5FD]">Principe de défense</p>
                  <p className="text-sm text-white/90 leading-relaxed">
                    La sécurité repose sur la constance : combiner la double authentification, des
                    mises à jour régulières et un Wi-Fi chiffré bloque la grande majorité des
                    intrusions courantes.
                  </p>
                </div>
              </div>

              <div className="lg:col-span-7 bg-white border border-[#BFDBFE] rounded-2xl px-6 sm:px-8 py-4 pb-7">
                <div className="pf-checklist-list flex flex-col">
                  {CHECKLIST_ITEMS.map((item) => (
                    <label
                      key={item.label}
                      className="pf-check-item relative grid grid-cols-[24px_minmax(0,1fr)_auto] items-center gap-4 py-4 px-3 -mx-3 min-h-[60px] border-b border-[#E2E8F0] rounded-lg cursor-pointer hover:bg-[#F4F8FF] transition-colors"
                    >
                      <input
                        type="checkbox"
                        className="pf-check-input"
                        defaultChecked={item.defaultChecked}
                      />
                      <span
                        className="pf-check-box w-[22px] h-[22px] rounded-md border-2 border-[#93C5FD] bg-white inline-flex items-center justify-center transition-colors"
                        aria-hidden="true"
                      />
                      <span className="pf-check-copy text-sm sm:text-[15px] font-medium text-[#0A1B40]">
                        {item.label}
                      </span>
                      <span className="pf-check-state text-xs font-semibold text-slate-500 whitespace-nowrap" />
                    </label>
                  ))}

                  <div className="pt-5 mt-1">
                    <div className="flex items-center justify-between gap-4">
                      <span className="text-sm font-semibold text-[#334E7A]">
                        Pratiques validées
                      </span>
                      <span className="pf-summary-counter font-mono-code text-lg font-bold text-[#1D4ED8] tabular-nums" />
                    </div>
                    <p className="pf-summary-complete mt-3 px-4 py-3 bg-[#EFF6FF] border border-[#93C5FD] rounded-xl text-sm font-semibold text-[#1E3A8A]">
                      Parfait — les 5 bonnes pratiques essentielles sont activées.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* =========================================================
            SECTION 5 : CONTACT (Carte architecturale bleu saphir)
           ========================================================= */}
        <section id="contact" className="pb-20 lg:pb-24 pt-4 bg-white scroll-mt-20">
          <div className="max-w-[1200px] mx-auto px-6">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 p-8 sm:p-12 rounded-3xl bg-gradient-to-br from-[#0A1B40] via-[#13327A] to-[#1D4ED8] text-white items-center">
              <div className="lg:col-span-7 space-y-5">
                <div className="inline-flex items-center gap-2.5 px-4 py-2 w-fit rounded-lg border border-white/25 bg-white/10 text-xs font-semibold text-white">
                  <ShieldCheck className="w-4 h-4 text-[#93C5FD] shrink-0" />
                  <span>Portfolio Cybersécurité</span>
                  <span className="text-[#93C5FD]" aria-hidden="true">
                    ·
                  </span>
                  <span className="font-medium text-[#DBEAFE]">Cisco NetAcad</span>
                </div>

                <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white text-balance">
                  Échanger autour de la cybersécurité
                </h2>

                <p className="text-[15px] sm:text-base text-[#DBEAFE] max-w-[48ch] leading-relaxed">
                  Vous souhaitez discuter de mon parcours Introduction à la cybersécurité, d’un
                  projet ou d’une opportunité en sécurité informatique ? Écrivez-moi directement.
                </p>
              </div>

              <div className="lg:col-span-5 lg:pl-10 lg:border-l lg:border-white/20 pt-8 lg:pt-0 border-t lg:border-t-0 border-white/20 flex flex-col gap-6">
                <dl className="space-y-4">
                  <div className="pb-4 border-b border-white/15">
                    <dt className="text-xs font-semibold text-[#93C5FD]">Nom</dt>
                    <dd className="text-base font-semibold text-white mt-0.5">
                      Emile Yves Junior
                    </dd>
                  </div>
                  <div className="pb-4 border-b border-white/15">
                    <dt className="text-xs font-semibold text-[#93C5FD]">E-mail</dt>
                    <dd className="text-base font-semibold mt-0.5">
                      <a
                        href={`mailto:${CONTACT_EMAIL}`}
                        className="text-white underline underline-offset-4 decoration-[#93C5FD] hover:text-[#DBEAFE] transition-colors"
                      >
                        {CONTACT_EMAIL}
                      </a>
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs font-semibold text-[#93C5FD]">Formation</dt>
                    <dd className="text-base font-semibold text-white mt-0.5">
                      Introduction à la cybersécurité — Cisco NetAcad
                    </dd>
                  </div>
                </dl>

                <a
                  href={`mailto:${CONTACT_EMAIL}`}
                  className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 min-h-[48px] text-sm font-bold text-[#0B1F4B] bg-white rounded-xl hover:bg-[#EFF6FF] transition-colors"
                >
                  <Mail className="w-4 h-4 text-[#1D4ED8]" />
                  Envoyer un e-mail
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* =========================================================
          PIED DE PAGE
         ========================================================= */}
      <footer className="border-t border-[#DBEAFE] bg-[#F8FBFF] py-8">
        <div className="max-w-[1200px] mx-auto px-6 flex flex-wrap items-center justify-between gap-4">
          <p className="text-sm text-[#475569]">
            &copy; Emile Yves Junior — Portfolio Cybersécurité · Cisco NetAcad
          </p>
          <a
            href="#haut"
            className="text-sm font-semibold text-[#1D4ED8] hover:text-[#1E3A8A] transition-colors"
          >
            Haut de page &uarr;
          </a>
        </div>
      </footer>
    </div>
  );
}

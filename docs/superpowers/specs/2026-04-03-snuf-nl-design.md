# Snuf.nl — Design Specification

**Datum**: 3 april 2026
**Project**: snuf.nl — Dé hondenwebsite van Nederland
**Stack**: Next.js 16 + TypeScript + Tailwind CSS + Vercel
**Domein**: snuf.nl (TransIP, later koppelen)

---

## 1. Visie & Positionering

Snuf.nl wordt dé hondenwebsite van Nederland: een modern, visueel aantrekkelijk online magazine voor hondenliefhebbers en toekomstige hondenbezitters. De site vult een duidelijk gat in de Nederlandse markt — bestaande sites (HondenPage, Hond.nl, HondenWereld) zijn ofwel verouderd qua design, ofwel puur commercieel, ofwel versnipperd.

**Doelgroep**:
- Huidige hondenbezitters die betrouwbaar advies zoeken
- Mensen die overwegen een hond te nemen
- Mensen die honden gewoon leuk/schattig vinden (inspiratie)

**Strategie**: Content-first. Eerst autoriteit en traffic opbouwen via SEO-geoptimaliseerde content. Monetisatie (affiliate, advertenties, lead generation) komt in een latere fase.

**Toon**: Warm, toegankelijk, betrouwbaar. Alsof je advies krijgt van een ervaren hondenliefhebber. Niet te formeel, niet te kinderachtig.

---

## 2. Merkidentiteit & Visueel Ontwerp

### 2.1 Naam & Logo
- **Naam**: Snuf — kort, speels, verwijst naar het snuffelen van honden
- **Logo**: Woordmerk "Snuf" met een subtiel hondenvoetje (paw print) geïntegreerd, bijv. als punt op de letter of naast het woord
- **Favicon**: Een enkel hondenvoetje in de primaire bruintint

### 2.2 Kleurenpalet

| Rol | Kleur | Hex | Gebruik |
|-----|-------|-----|---------|
| Primair | Warm bruin | #8B5E3C | Logo, headers, actieve elementen |
| Achtergrond | Zacht crème | #FFF8F0 | Pagina-achtergrond |
| Accent | Warm oranje | #E8883C | CTA-knoppen, highlights, tags |
| Tekst | Chocoladebruin | #3D2B1F | Body text, headers |
| Subtiel | Mosgroen | #5A7247 | Gezondheid-sectie, natuur-accenten |
| Kaarten | Wit | #FFFFFF | Kaartachtergronden |
| Licht accent | Lichtbruin | #F5E6D3 | Hover states, subtiele achtergronden |

### 2.3 Typografie
- **Headers**: Fraunces (Google Fonts) — rond, warm, vriendelijk serif
- **Body**: DM Sans (Google Fonts) — modern, leesbaar sans-serif
- **Fallback**: system-ui serif / sans-serif

### 2.4 Visuele elementen
- Hondenvoetje subtiel in de header naast het logo
- Zachte decoratieve elementen: pootafdrukken, botjes als sectiescheiders
- Warme fotografie met honden in natuurlijke settings (Unsplash/Pexels)
- Afgeronde hoeken (border-radius: 12px) op kaarten en knoppen
- Subtiele schaduwen voor diepte
- Categorie-iconen per pijler (gestileerde lijn-iconen)

### 2.5 Responsief ontwerp
- Mobile-first design
- Breakpoints: 640px (sm), 768px (md), 1024px (lg), 1280px (xl)
- Hamburger-menu op mobiel met volledige navigatie
- Touch-vriendelijke kaarten en knoppen (min 44px tap targets)

---

## 3. Technische Architectuur

### 3.1 Stack
- **Framework**: Next.js 16 (App Router)
- **Taal**: TypeScript
- **Styling**: Tailwind CSS 4
- **Hosting**: Vercel
- **Content**: MDX bestanden in het project (geen CMS bij lancering)
- **Domein**: snuf.nl via TransIP (later koppelen)
- **Git**: GitHub repository

### 3.2 Projectstructuur
```
snuf-nl/
├── src/
│   ├── app/
│   │   ├── layout.tsx              # Root layout met header/footer
│   │   ├── page.tsx                # Homepage
│   │   ├── over/page.tsx           # Over Snuf
│   │   ├── contact/page.tsx        # Contactpagina
│   │   ├── privacy/page.tsx        # Privacy & disclaimer
│   │   ├── [category]/
│   │   │   ├── page.tsx            # Categorie-overzichtpagina
│   │   │   └── [slug]/page.tsx     # Individueel artikel
│   │   └── blog/
│   │       └── page.tsx            # Alle artikelen chronologisch
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Header.tsx
│   │   │   ├── Footer.tsx
│   │   │   ├── Navigation.tsx
│   │   │   └── MobileMenu.tsx
│   │   ├── home/
│   │   │   ├── Hero.tsx
│   │   │   ├── CategoryCards.tsx
│   │   │   ├── FeaturedArticles.tsx
│   │   │   ├── DidYouKnow.tsx
│   │   │   ├── LatestArticles.tsx
│   │   │   └── NewsletterCTA.tsx
│   │   ├── articles/
│   │   │   ├── ArticleCard.tsx
│   │   │   ├── ArticleGrid.tsx
│   │   │   └── ArticleContent.tsx
│   │   └── ui/
│   │       ├── Button.tsx
│   │       ├── Card.tsx
│   │       ├── Tag.tsx
│   │       └── PawDivider.tsx
│   ├── content/
│   │   ├── hondenrassen/
│   │   │   ├── populairste-hondenrassen-nederland.mdx
│   │   │   ├── kleine-hondenrassen.mdx
│   │   │   └── hypoallergene-honden.mdx
│   │   ├── training/
│   │   │   ├── puppy-opvoeden-complete-gids.mdx
│   │   │   ├── hond-blaffen-afleren.mdx
│   │   │   └── hond-alleen-thuis-laten.mdx
│   │   ├── gezondheid/
│   │   │   ├── beste-hondenvoer.mdx
│   │   │   ├── vaccinaties-hond.mdx
│   │   │   └── veelvoorkomende-ziektes-honden.mdx
│   │   ├── hondenleven/
│   │   │   ├── vakantie-met-hond-nederland.mdx
│   │   │   └── kosten-hond-per-maand.mdx
│   │   └── puppys/
│   │       ├── puppy-kopen-waar-op-letten.mdx
│   │       └── puppy-checklist.mdx
│   ├── lib/
│   │   ├── content.ts              # MDX loading & parsing utilities
│   │   └── metadata.ts             # SEO metadata helpers
│   └── styles/
│       └── globals.css             # Tailwind imports + custom styles
├── public/
│   ├── images/
│   │   ├── hero/                   # Hero afbeeldingen
│   │   ├── categories/             # Categorie-iconen/afbeeldingen
│   │   └── articles/               # Artikel-thumbnails
│   ├── favicon.ico
│   └── paw-icon.svg
├── docs/
│   └── superpowers/
│       └── specs/
├── tailwind.config.ts
├── next.config.ts
├── tsconfig.json
├── package.json
└── .gitignore
```

### 3.3 Content Management
- MDX bestanden met frontmatter voor metadata:
  ```mdx
  ---
  title: "Puppy opvoeden: de complete gids voor beginners"
  description: "Leer stap voor stap hoe je jouw puppy opvoedt. Van zindelijkheidstraining tot socialisatie — alles wat je moet weten."
  category: "training"
  tags: ["puppy", "opvoeding", "training", "beginners"]
  image: "/images/articles/puppy-opvoeden.jpg"
  author: "Snuf Redactie"
  publishedAt: "2026-04-03"
  updatedAt: "2026-04-03"
  readingTime: 12
  featured: false
  ---
  ```
- Statische generatie via Next.js `generateStaticParams`
- Geen extern CMS — content leeft in de repo (schaalbaar naar CMS later)

### 3.4 SEO Strategie
- **Technisch**:
  - Semantische HTML (article, nav, main, section, aside)
  - Gestructureerde data (JSON-LD): Article, BreadcrumbList, WebSite, Organization
  - Open Graph & Twitter Card meta tags per pagina
  - Sitemap.xml (auto-generated)
  - Robots.txt
  - Canonical URLs
  - Optimale Core Web Vitals (< 2.5s LCP, < 100ms INP, 0 CLS)

- **Content SEO**:
  - Focus keywords per artikel in frontmatter
  - H1-H2-H3 hiërarchie per artikel
  - Interne linking tussen gerelateerde artikelen
  - Beschrijvende alt-teksten op alle afbeeldingen
  - Nederlandse taal (lang="nl")
  - Breadcrumbs op elke pagina

- **Target keywords bij lancering**:
  | Keyword | Volume (est.) | Prioriteit |
  |---------|---------------|------------|
  | populairste hondenrassen | Hoog | Hoog |
  | puppy opvoeden | Hoog | Hoog |
  | beste hondenvoer | Hoog | Hoog |
  | kleine hondenrassen | Medium | Hoog |
  | hond blaffen afleren | Medium | Hoog |
  | puppy kopen waar op letten | Medium | Medium |
  | hypoallergene honden | Medium | Medium |
  | kosten hond per maand | Medium | Medium |
  | vaccinaties hond | Medium | Medium |
  | vakantie met hond nederland | Laag-Medium | Medium |

---

## 4. Pagina-ontwerpen

### 4.1 Homepage

```
┌─────────────────────────────────────────────────┐
│  🐾 Snuf    Rassen  Training  Gezondheid  ...   │  ← Header (sticky)
├─────────────────────────────────────────────────┤
│                                                 │
│  ┌─────────────────────────────────────────┐    │
│  │         [Grote hondenfoto]               │    │
│  │                                          │    │
│  │   Alles over honden.                     │    │
│  │   Van ras tot opvoeding.                 │    │
│  │                                          │    │
│  │   Dé hondenwebsite van Nederland         │    │
│  │                                          │    │
│  │   [ Ontdek hondenrassen ]                │    │  ← Hero
│  └─────────────────────────────────────────┘    │
│                                                 │
│  Ontdek Snuf                                    │
│  ┌─────┐ ┌─────┐ ┌─────┐ ┌─────┐ ┌─────┐     │
│  │ 🐕  │ │ 🎓  │ │ ❤️  │ │ 🏡  │ │ 🐶  │     │
│  │Rass.│ │Train│ │Gezo.│ │Leven│ │Puppy│     │  ← Categoriekaarten
│  └─────┘ └─────┘ └─────┘ └─────┘ └─────┘     │
│                                                 │
│  Populaire artikelen                            │
│  ┌───────────┐ ┌───────────┐ ┌───────────┐    │
│  │  [thumb]   │ │  [thumb]   │ │  [thumb]   │    │
│  │  Training  │ │  Rassen    │ │  Gezondh.  │    │
│  │  Puppy op- │ │  20 popul. │ │  Beste     │    │
│  │  voeden    │ │  rassen NL │ │  hondenvoer│    │  ← Featured articles
│  └───────────┘ └───────────┘ └───────────┘    │
│                                                 │
│  ┌─────────────────────────────────────────┐    │
│  │  🐾 Wist je dat...                       │    │
│  │  Een hond heeft 300 miljoen geur-        │    │
│  │  receptoren. Mensen maar 6 miljoen.      │    │  ← Fun fact
│  └─────────────────────────────────────────┘    │
│                                                 │
│  Nieuwste artikelen                             │
│  ┌─────────────────┐ ┌─────────────────┐       │
│  │ [thumb] Titel    │ │ [thumb] Titel    │       │
│  ├─────────────────┤ ├─────────────────┤       │
│  │ [thumb] Titel    │ │ [thumb] Titel    │       │  ← Latest articles grid
│  └─────────────────┘ └─────────────────┘       │
│                                                 │
│  ┌─────────────────────────────────────────┐    │
│  │  Blijf op de hoogte!                     │    │
│  │  [email@voorbeeld.nl     ] [Aanmelden]   │    │  ← Newsletter CTA
│  └─────────────────────────────────────────┘    │
│                                                 │
│  ┌─────────────────────────────────────────┐    │
│  │  🐾 Snuf.nl                              │    │
│  │  Rassen · Training · Gezondheid · ...    │    │
│  │  Instagram · TikTok · Pinterest          │    │
│  │  © 2026 Snuf.nl                          │    │  ← Footer
│  └─────────────────────────────────────────┘    │
└─────────────────────────────────────────────────┘
```

### 4.2 Categorie-overzichtpagina

- Breadcrumb: Home > [Categorie]
- Categorie-titel + korte introductietekst
- Artikelgrid: kaarten met thumbnail, titel, intro, leestijd
- Gesorteerd op datum (nieuwste eerst)

### 4.3 Artikelpagina

- Breadcrumb: Home > [Categorie] > [Artikel]
- Artikel-header: titel, auteur, datum, leestijd, categorie-tag
- Hero-afbeelding (full-width)
- Inhoudsopgave (sticky sidebar op desktop, toggle op mobiel)
- MDX content met gestileerde componenten (koppen, lijsten, afbeeldingen, callout boxes)
- "Gerelateerde artikelen" blok onderaan (3 kaarten)
- Social sharing knoppen

### 4.4 Over Snuf
- Korte intro over de missie van Snuf.nl
- Waarom deze site bestaat
- Wat bezoekers kunnen verwachten
- Eventueel een foto/illustratie

### 4.5 Contactpagina
- Eenvoudig contactformulier (naam, email, bericht)
- Social media links

---

## 5. Contentpijlers — Detail

### 5.1 Hondenrassen
**Doel**: Evergreen referentiecontent die goed rankt op rassengerelateerde zoekopdrachten.
**Artikelstructuur**: Inleiding → Rasoverzicht (per ras: foto, karakter, grootte, bewegingsbehoefte, geschikt voor) → Conclusie
**SEO-focus**: "hondenrassen", "kleine hondenrassen", "hypoallergene honden"

### 5.2 Training & Opvoeding
**Doel**: Praktische how-to content voor hondenbezitters.
**Artikelstructuur**: Probleem → Waarom dit gebeurt → Stap-voor-stap oplossing → Tips → FAQ
**SEO-focus**: "puppy opvoeden", "hond blaffen afleren", "hond alleen thuis laten"

### 5.3 Gezondheid & Voeding
**Doel**: Betrouwbare, feitelijke gezondheidsinformatie. Trust-building.
**Artikelstructuur**: Overzicht → Gedetailleerde info → Wanneer naar de dierenarts → FAQ
**SEO-focus**: "beste hondenvoer", "vaccinaties hond"
**Disclaimer**: Altijd verwijzen naar dierenarts voor medisch advies.

### 5.4 Hondenleven (Lifestyle/Inspiratie)
**Doel**: Brede, deelbare content. Goed voor social traffic.
**Artikelstructuur**: Variabel — lijstjes, gidsen, calculaties
**SEO-focus**: "vakantie met hond", "kosten hond per maand"

### 5.5 Puppy's
**Doel**: High-intent content voor mensen die overwegen een hond te nemen.
**Artikelstructuur**: Overwegingen → Checklist → Praktische tips → Veelgemaakte fouten
**SEO-focus**: "puppy kopen", "puppy checklist"

---

## 6. Componentenbibliotheek

### UI Componenten
| Component | Beschrijving |
|-----------|-------------|
| `Button` | Primair (oranje), secundair (bruin outline), ghost |
| `Card` | Artikelkaart met thumbnail, tag, titel, intro |
| `Tag` | Categorie-label met kleurcodering per pijler |
| `PawDivider` | Decoratieve sectie-scheider met pootafdrukken |
| `CalloutBox` | Tip/waarschuwing/info box in artikelen |
| `TableOfContents` | Sticky inhoudsopgave op artikelpagina's |
| `NewsletterForm` | E-mail capture formulier |
| `Breadcrumbs` | Navigatie-trail |
| `ArticleCard` | Kaart voor artikel in grid/lijst |
| `ArticleGrid` | Responsive grid van ArticleCards |
| `FunFact` | "Wist je dat?" component met random feit |

### Layout Componenten
| Component | Beschrijving |
|-----------|-------------|
| `Header` | Sticky header met logo, navigatie, mobiel menu |
| `Footer` | Site footer met links en socials |
| `MobileMenu` | Slide-in menu voor mobiel |
| `ArticleLayout` | Layout wrapper voor MDX artikelen |

---

## 7. Performance & Kwaliteit

- **Afbeeldingen**: Next.js Image component met lazy loading, WebP/AVIF, responsive sizes
- **Fonts**: Google Fonts met `display: swap`, preload voor primaire fonts
- **Bundle**: Minimale JavaScript, geen onnodige bibliotheken
- **Lighthouse targets**: Performance 95+, Accessibility 100, Best Practices 100, SEO 100
- **Core Web Vitals**: LCP < 2.5s, INP < 100ms, CLS = 0

---

## 8. Toekomstige uitbreidingen (buiten scope v1)

- Hondenras-kiezer quiz ("Welk ras past bij mij?")
- CMS-integratie (Notion, Sanity, of Contentlayer)
- Affiliate integratie (hondenvoer, producten)
- Nieuwsbrief-backend (Resend, Mailchimp)
- Hondenvoer vergelijker
- Community features
- Advertenties
- Hondenwandeling finder

---

## 9. Deployment & Infrastructuur

- **Repository**: GitHub (nickvelten/snuf-nl)
- **Hosting**: Vercel (auto-deploy vanuit main branch)
- **Domein**: snuf.nl via TransIP (DNS later koppelen naar Vercel)
- **Branch strategie**: main = productie, feature branches voor nieuwe content/features

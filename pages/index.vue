<template>
  <v-app dark class="cv-app">
    <div class="cv-page">
      <nav class="nav" aria-label="Page sections">
        <div class="wrap nav-inner">
          <a class="mark" href="#top" aria-label="Benjamin Tan, home"><i>BT</i>Benjamin Tan</a>
          <ul>
            <li v-for="item in navItems" :key="item.id">
              <a :href="'#' + item.id">{{ item.label }}</a>
            </li>
          </ul>
          <span class="lang-mark" aria-label="Page language">EN</span>
        </div>
      </nav>

      <header id="top" class="hero">
        <div class="hero-lattice" aria-hidden="true"></div>
        <div class="wrap hero-content">
          <div class="eyebrow">CIO Advisory · Capgemini Invent · Business Technology</div>
          <h1>Secure transformation, from cloud to <span>quantum-safe.</span></h1>
          <div class="who">
            <strong>Benjamin Tan</strong>
            <span>Consultant, CIO Advisory</span>
            <span class="mono">Paris · FR</span>
          </div>
          <p class="lead">
            I help CIOs and technology leaders shape cybersecurity and cloud strategies, then turn
            them into roadmaps their teams can deliver.
          </p>
          <div class="cta">
            <a class="btn btn-primary" href="#missions">Explore missions <span aria-hidden="true">↓</span></a>
            <a class="btn" href="mailto:bentanpro@gmail.com">bentanpro@gmail.com</a>
            <a class="btn" href="https://www.linkedin.com/in/bentanpro/" target="_blank" rel="noopener noreferrer">
              LinkedIn ↗
            </a>
          </div>
        </div>
      </header>

      <main>
        <section id="profile">
          <div class="wrap">
            <div class="figures">
              <div v-for="figure in figures" :key="figure.value + figure.label" class="fig">
                <div class="fig-number">{{ figure.value }}<small>{{ figure.suffix }}</small></div>
                <div class="fig-label">{{ figure.label }}</div>
              </div>
            </div>

            <div class="about">
              <div class="sec-head">
                <div class="eyebrow">Profile</div>
                <h2>Engineer by training. Consultant by craft.</h2>
              </div>
              <div class="about-copy">
                <p>
                  With a background in <strong>cybersecurity engineering</strong> and software
                  development, I joined Capgemini Invent’s Business Technology team in 2023. I work
                  with IT leadership from the strategic definition of master plans through to the
                  implementation of target operating models.
                </p>
                <p>
                  My missions span <strong>cybersecurity strategy, risk and awareness</strong>,
                  <strong>cloud and IT transformation</strong>, governance and change management,
                  across banking, luxury, energy, infrastructure, defence and the public sector.
                </p>
                <p>
                  I am also exploring how <strong>AI reshapes cyber defence</strong>, from anomaly
                  detection to deceptive security, and build AI agents and data tools where they
                  help teams work better.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section id="focus" class="focus-section">
          <div class="wrap">
            <div class="sec-head">
              <div class="eyebrow">Current focus · Post-Quantum Cryptography</div>
              <h2>Getting organisations quantum-safe before Q-day.</h2>
              <p class="lead">
                I am the France point of contact for Capgemini Invent’s Post-Quantum Cryptography
                initiatives: awareness, capability building and client roadmaps. With my team, I
                developed the L2 PQC strategy offering, built in five stages.
              </p>
            </div>
            <div class="pqc-grid">
              <article v-for="step in pqcSteps" :key="step.number" class="step">
                <div class="step-number">{{ step.number }} · {{ step.label }}</div>
                <h3>{{ step.title }}</h3>
                <p>{{ step.description }}</p>
              </article>
            </div>
            <div class="fips">
              <span><b>FIPS 203</b> · ML-KEM</span>
              <span><b>FIPS 204</b> · ML-DSA</span>
              <span><b>FIPS 205</b> · SLH-DSA</span>
              <span>Crypto-agility by design</span>
            </div>
          </div>
        </section>

        <section id="missions">
          <div class="wrap">
            <div class="sec-head">
              <div class="eyebrow">Missions · 2023 → today</div>
              <h2>Nine missions, ten clients, six sectors.</h2>
              <p class="lead">
                Filter by skill, select a timeline segment or open a mission for the detail. Clients
                are described by sector.
              </p>
            </div>

            <div class="filters" role="group" aria-label="Filter missions by skill">
              <button
                type="button"
                class="chip"
                :aria-pressed="activeFilter === 'all'"
                @click="setFilter('all')"
              >
                All <span class="chip-count">{{ missions.length }}</span>
              </button>
              <button
                v-for="tag in tags"
                :key="tag.id"
                type="button"
                class="chip"
                :aria-pressed="activeFilter === tag.id"
                @click="setFilter(tag.id)"
              >
                <i class="dot" :style="{ backgroundColor: groupColor(tag.group) }"></i>
                {{ tag.label }}
                <span class="chip-count">{{ tagCount(tag.id) }}</span>
              </button>
            </div>
            <div class="legend" aria-label="Mission categories">
              <span v-for="group in groups" :key="group.id">
                <i class="dot" :style="{ backgroundColor: group.color }"></i>{{ group.label }}
              </span>
            </div>

            <div class="gantt-box" aria-label="Mission timeline, 2023 to 2026">
              <div class="gantt">
                <div></div>
                <div class="g-axis">
                  <span v-for="year in years" :key="year">{{ year }}</span>
                </div>
                <template v-for="mission in reverseMissions">
                  <div
                    :key="mission.id + '-label'"
                    class="g-label"
                    :class="{ dimmed: !matchesMission(mission) }"
                  >
                    {{ mission.client }}
                  </div>
                  <div :key="mission.id + '-track'" class="g-track">
                    <button
                      v-for="(segment, index) in mission.segments"
                      :key="mission.id + '-segment-' + index"
                      type="button"
                      class="g-bar"
                      :class="{ dimmed: !matchesMission(mission) }"
                      :style="segmentStyle(segment, mission)"
                      :aria-label="mission.client + ', ' + segmentLabel(segment)"
                      @click="showMission(mission.id)"
                    ></button>
                    <span class="g-now" :style="{ left: nowPosition + '%' }"></span>
                  </div>
                </template>
              </div>
            </div>

            <div v-if="filteredMissions.length" class="missions">
              <article
                v-for="mission in filteredMissions"
                :id="'m-' + mission.id"
                :key="mission.id"
                class="mission"
                :class="{ open: isOpen(mission.id), flash: flashingMission === mission.id }"
              >
                <button
                  type="button"
                  class="mission-head"
                  :aria-expanded="isOpen(mission.id)"
                  :aria-controls="'mb-' + mission.id"
                  @click="toggleMission(mission.id)"
                >
                  <span class="mission-dates">
                    <span v-for="(segment, index) in mission.segments" :key="index">
                      {{ segmentLabel(segment) }}<br v-if="index < mission.segments.length - 1">
                    </span>
                  </span>
                  <span class="mission-main">
                    <span class="mission-title">{{ mission.client }}</span>
                    <span class="mission-role">{{ mission.role }}</span>
                    <span class="tags">
                      <span v-for="tagId in mission.tags" :key="tagId" class="tag">
                        <i class="dot" :style="{ backgroundColor: groupColor(tagById(tagId).group) }"></i>
                        {{ tagById(tagId).label }}
                      </span>
                    </span>
                  </span>
                  <span class="mission-metric">
                    <b>{{ mission.metric.value }}</b>
                    <span>{{ mission.metric.label }}</span>
                    <i class="mission-plus" aria-hidden="true">+</i>
                  </span>
                </button>
                <div :id="'mb-' + mission.id" class="mission-body">
                  <div>
                    <ul>
                      <li v-for="detail in mission.details" :key="detail">{{ detail }}</li>
                      <li v-if="mission.note" class="mission-note">↻ {{ mission.note }}</li>
                    </ul>
                  </div>
                </div>
              </article>
            </div>
            <div v-else class="empty">No mission matches this skill.</div>

            <div class="earlier">
              <div class="eyebrow">Before Capgemini Invent</div>
              <div class="earlier-grid">
                <article v-for="job in earlierExperience" :key="job.company" class="card">
                  <div class="date-label">{{ job.dates }} · {{ job.location }}</div>
                  <h3>{{ job.company }}</h3>
                  <p class="earlier-role">{{ job.role }}</p>
                  <ul>
                    <li v-for="detail in job.details" :key="detail">{{ detail }}</li>
                  </ul>
                </article>
              </div>
            </div>
          </div>
        </section>

        <section id="skills">
          <div class="wrap">
            <div class="sec-head">
              <div class="eyebrow">Skills</div>
              <h2>What I bring to a programme.</h2>
              <p class="lead">Select a domain to see the missions where I applied it.</p>
            </div>
            <div class="skills">
              <div v-for="column in skillColumns" :key="column.title" class="skill-column">
                <h3>{{ column.title }}</h3>
                <div class="skill-list">
                  <template v-for="skill in column.items">
                    <button
                      v-if="skill.tag"
                      :key="skill.tag"
                      type="button"
                      class="chip"
                      :aria-pressed="activeFilter === skill.tag"
                      @click="toggleSkill(skill.tag)"
                    >
                      <i class="dot" :style="{ backgroundColor: groupColor(tagById(skill.tag).group) }"></i>
                      {{ tagById(skill.tag).label }}
                    </button>
                    <span v-else :key="skill.label" class="plain-skill">{{ skill.label }}</span>
                  </template>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="education">
          <div class="wrap">
            <div class="sec-head">
              <div class="eyebrow">Education</div>
              <h2>Engineering, management and a few prizes.</h2>
            </div>
            <div class="education-grid">
              <ul class="education-list">
                <li v-for="item in education" :key="item.dates + item.school">
                  <span class="date-label">{{ item.dates }}</span>
                  <span>
                    <b>{{ item.school }}</b>
                    <span class="education-detail">{{ item.detail }}</span>
                  </span>
                </li>
              </ul>
              <div class="education-side">
                <div>
                  <h3>Languages</h3>
                  <div class="language-list">
                    <div v-for="language in languages" :key="language.name" class="language">
                      <div>{{ language.name }}<span>{{ language.level }}</span></div>
                      <div class="meter"><i :style="{ width: language.proficiency + '%' }"></i></div>
                    </div>
                  </div>
                </div>
                <div>
                  <h3>Awards &amp; certifications</h3>
                  <ul class="awards">
                    <li v-for="award in awards" :key="award">{{ award }}</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="contact" class="contact-section">
          <div class="wrap">
            <div class="eyebrow">Contact</div>
            <h2>Let’s talk about your next transformation.</h2>
            <div class="contact-row">
              <span class="email">
                <a href="mailto:bentanpro@gmail.com">bentanpro@gmail.com</a>
                <button type="button" @click="copyEmail">{{ emailStatus || 'Copy email' }}</button>
              </span>
              <a class="btn" href="https://www.linkedin.com/in/bentanpro/" target="_blank" rel="noopener noreferrer">
                LinkedIn ↗
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer>
        <div class="wrap footer-inner">
          <span>© {{ currentYear }} Benjamin Tan · Paris</span>
          <span>Client names are withheld; missions are described by sector.</span>
        </div>
      </footer>
    </div>
    <button
      v-if="scrolled"
      type="button"
      class="scroll-top"
      aria-label="Scroll to top"
      @click="scrollToTop"
    >
      <span aria-hidden="true">↑</span>
    </button>
  </v-app>
</template>

<script>
const groups = [
  { id: 'cyber', label: 'Cybersecurity', color: '#6cb6ff' },
  { id: 'cloud', label: 'Cloud & IT', color: '#5fd4c0' },
  { id: 'trans', label: 'Transformation & governance', color: '#f0b46a' }
];

const tags = [
  { id: 'cyber', group: 'cyber', label: 'Cybersecurity' },
  { id: 'risk', group: 'cyber', label: 'Cyber risk' },
  { id: 'aware', group: 'cyber', label: 'Awareness & phishing' },
  { id: 'cloud', group: 'cloud', label: 'Cloud & IT ops' },
  { id: 'bid', group: 'cloud', label: 'Bids & proposals' },
  { id: 'gov', group: 'trans', label: 'Governance & PMO' },
  { id: 'change', group: 'trans', label: 'Change management' },
  { id: 'ai', group: 'trans', label: 'AI & data' }
];

const missions = [
  {
    id: 'utility',
    group: 'trans',
    segments: [{ start: '2025-05', end: '2026-02' }, { start: '2026-06', end: null }],
    tags: ['change', 'ai', 'cloud'],
    client: 'Major European Energy Utility',
    role: 'Change management · IT operating-model transformation',
    metric: { value: '600+', label: 'applications in scope' },
    note: 'Back on the programme since June 2026 to build a business cockpit',
    details: [
      'Executed change management for an IT operating-model transformation covering 600+ applications.',
      'Co-led the impact analysis that identified 13+ role groups (OMOC method) to qualify and measure change, internally and on the client side.',
      'Ran 5 on-site workshops and 10+ awareness sessions and webinars, and kept change plans up to date for 6 entities.',
      'Designed a communication kit for teams, managers and change ambassadors.',
      'Built a Copilot AI agent for knowledge management and a Power BI hypercare reporting solution.'
    ]
  },
  {
    id: 'defence',
    group: 'cloud',
    segments: [{ start: '2025-02', end: '2025-05' }, { start: '2026-02', end: '2026-05' }],
    tags: ['bid', 'cloud', 'change'],
    client: 'Defence & Security Organisation',
    role: 'Protected Cloud transformation bid · Phases 1, 3 & 4',
    metric: { value: '7-yr', label: 'Cloud transformation programme' },
    details: [
      'Contributed to the response to a 7-year protected Cloud transformation tender.',
      'Co-wrote the sections on Cloud Operating Model, cloud migration leadership, tech trends, change management, exit strategy and FinOps.',
      'Coordinated 10+ contributors on pricing, the technical offer and task orders, working with 20+ senior leaders from 3 Capgemini entities and partners.',
      'Prepared executive presentations for Capgemini Invent France leadership.'
    ]
  },
  {
    id: 'agency',
    group: 'cyber',
    segments: [{ start: '2025-01', end: '2025-02' }],
    tags: ['aware', 'cyber'],
    client: 'French Public Agency',
    role: 'Cybersecurity awareness training for managers',
    metric: { value: '4 wks', label: 'from brief to delivery' },
    details: [
      'Designed in 4 weeks a 3-hour cybersecurity workshop for managers, with interactive exercises, self-assessment and action planning.',
      'Wrote a step-by-step train-the-trainer guide for future internal trainers.',
      'Produced a tutorial video on the 3 golden rules of cybersecurity for managers and on building a yearly action plan.'
    ]
  },
  {
    id: 'gcs',
    group: 'cyber',
    segments: [{ start: '2024-11', end: '2024-12' }],
    tags: ['aware', 'cyber'],
    client: 'Global Technology & Consulting Group',
    role: 'Energy & Utilities cybersecurity training',
    metric: { value: 'E&U', label: 'sector-specific curriculum' },
    details: [
      'Developed a cybersecurity training for the Energy & Utilities sector covering industry risks, regulations and secure practices across the project lifecycle.',
      'Interviewed account CISOs of major energy companies to frame content needs.',
      'Led weekly reviews with an international client team, in English.'
    ]
  },
  {
    id: 'partnership',
    group: 'trans',
    segments: [{ start: '2024-06', end: '2024-10' }],
    tags: ['gov'],
    client: 'Banking IT Services Provider',
    role: 'Strategic partnership governance',
    metric: { value: 'SteerCo', label: 'partnership committees' },
    details: [
      'Prepared decks and reports for partnership committees (SteerCo, programme meetings).',
      'Designed and ran a workshop with sales, delivery and financial-services leaders, including VPs, to co-build account action plans.',
      'Tracked committee decisions and analysed partnership satisfaction surveys.'
    ]
  },
  {
    id: 'concessions',
    group: 'cyber',
    segments: [{ start: '2024-01', end: '2024-05' }],
    tags: ['aware', 'cyber', 'gov'],
    client: 'Global Infrastructure & Concessions Group',
    role: 'Cyber culture, awareness & phishing programme',
    metric: { value: '180k', label: 'users across 7 entities' },
    details: [
      'Assessed maturity across cyber-awareness drivers and co-developed a 2025–2027 roadmap of priority risks, target behaviours and KPIs.',
      'Supported a 16-week awareness and phishing programme: 200+ campaign admins, 180k users, 7 entities; analysed around 90k user records.',
      'Hosted 3 onboarding sessions (EN, FR, ES) for the new phishing platform and acted as PMO for the heads of cyber awareness.'
    ]
  },
  {
    id: 'publicfin',
    group: 'trans',
    segments: [{ start: '2023-06', end: '2023-07' }],
    tags: ['gov', 'change', 'cloud'],
    client: 'French Public Administration',
    role: 'Cloud programme governance',
    metric: { value: 'RACI', label: 'for future cloud committees' },
    details: [
      'Prepared steering and operational committee decks and wrote the minutes.',
      'Defined the RACI for future cloud committees.',
      'Built a client-feedback deck to support a change-management proposal.'
    ]
  },
  {
    id: 'luxury',
    group: 'cyber',
    segments: [{ start: '2023-04', end: '2023-06' }],
    tags: ['risk', 'cyber', 'aware'],
    client: 'Global Luxury Group',
    role: 'Group-wide cyber-risk framework',
    metric: { value: '3-yr', label: 'maturity roadmap' },
    details: [
      'Supported the design and roll-out of a Group-wide cyber-risk framework aligned with ISO 31000, ISO 27005 and FAIR: governance, training, monitoring tools and a 3-year maturity roadmap.',
      'Automated KPI and KRI monitoring for cyber-risk analysis (risk appetite) with Power Automate.',
      'Prepared training for cyber professions and decks for multi-level risk governance committees.'
    ]
  },
  {
    id: 'bank',
    group: 'cloud',
    segments: [{ start: '2023-01', end: '2023-04' }],
    tags: ['cloud', 'gov'],
    client: 'Leading European Bank',
    role: 'PMO · Cloud migration programme',
    metric: { value: '~140', label: 'apps on the roadmap' },
    details: [
      'Acted as PMO on a large-scale on-premise-to-Cloud migration programme; the roadmap covered around 140 applications.',
      'Followed stream steering: committee decks and budget consumption monitoring.',
      'Took part in operational bodies tracking KPIs, incidents and risks.'
    ]
  }
];

export default {
  name: 'IndexPage',
  layout: false,
  data() {
    return {
      groups,
      tags,
      missions,
      years: [2023, 2024, 2025, 2026],
      activeFilter: 'all',
      openMissions: ['utility'],
      flashingMission: null,
      emailStatus: '',
      scrolled: false,
      pqcSteps: [
        {
          number: '01',
          label: 'DISCOVER',
          title: 'Cryptographic inventory',
          description: 'Map where and how cryptography is used across applications, protocols and suppliers.'
        },
        {
          number: '02',
          label: 'ASSESS',
          title: 'Quantum risk assessment',
          description: 'Prioritise assets by data shelf-life and “harvest now, decrypt later” exposure.'
        },
        {
          number: '03',
          label: 'DESIGN',
          title: 'Crypto-agility',
          description: 'Design architectures that can swap algorithms without rebuilding systems.'
        },
        {
          number: '04',
          label: 'GOVERN',
          title: 'Governance & roadmap',
          description: 'Set ownership, policies and a migration roadmap aligned with regulators.'
        },
        {
          number: '05',
          label: 'PILOT',
          title: 'Pilot implementations',
          description: 'Prove the path with pilots built on NIST-selected algorithms.'
        }
      ],
      earlierExperience: [
        {
          dates: '2021-04 → 2021-08',
          company: 'Mantu',
          location: 'Vienna, AT',
          role: 'Associate Software Architecture Engineer',
          details: [
            'Developed internal ERP/IS tools in an Agile team; main point of contact within a 4-engineer production team.',
            'Wrote an article on test automation with Postman and Azure DevOps CI/CD pipelines.',
            'C#, ASP.NET Core, SQL Server, Vue.js, Blazor, Docker, Azure DevOps.'
          ]
        },
        {
          dates: '2020-03 → 2021-04',
          company: 'ECE International',
          location: 'Paris, FR',
          role: 'Secretary-General',
          details: [
            'Planned activities with the President, managers and the international office.',
            'Coordinated 4+ activities for 11 exchange students and kept 20 members informed through COVID-19.',
            'Handled legal and administrative follow-up.'
          ]
        }
      ],
      skillColumns: [
        {
          title: 'Domains',
          items: tags.map(tag => ({ tag: tag.id }))
        },
        {
          title: 'Frameworks & methods',
          items: [
            { label: 'NIST PQC (FIPS 203–205)' }, { label: 'ISO 27005' }, { label: 'ISO 31000' },
            { label: 'FAIR' }, { label: 'OMOC' }, { label: 'RACI' }, { label: 'Agile' },
            { label: 'Design Thinking' }, { label: 'FinOps' }
          ]
        },
        {
          title: 'Tools & technology',
          items: [
            { label: 'Microsoft 365' }, { label: 'Power BI' }, { label: 'Power Automate' },
            { label: 'Copilot agents' }, { label: 'OutThink' }, { label: 'Azure DevOps' },
            { label: 'Postman' }, { label: 'C# / .NET' }, { label: 'Vue.js' }, { label: 'Blazor' },
            { label: 'Docker' }, { label: 'SQL Server' }
          ]
        }
      ],
      education: [
        { dates: '2022 → 2023', school: 'Audencia', detail: 'MSc in Management-Engineering · Management & Consulting' },
        { dates: '2022', school: 'Harvard Division of Continuing Education', detail: 'Professional Development · Management & Cybersecurity' },
        { dates: '2018 → 2022', school: 'ECE Paris, Engineering School', detail: 'Engineer’s degree · Information Systems & Cybersecurity' },
        { dates: '2019', school: 'Bangor University (UK)', detail: 'Exchange semester · Electronic Engineering' },
        { dates: '2017', school: 'Lycée Français de Saint-Domingue', detail: 'French Scientific Baccalaureate · Biology & Geology major' }
      ],
      languages: [
        { name: 'English', level: 'Native / bilingual', proficiency: 100 },
        { name: 'French', level: 'Native / bilingual', proficiency: 100 },
        { name: 'Spanish', level: 'Professional working', proficiency: 80 },
        { name: 'Haitian Creole', level: 'Professional working', proficiency: 75 }
      ],
      awards: [
        '1st place, C’Génial science competition, team “Spectrofacile”',
        '3rd place, Olympiades de Physique, team “Spectrofacile”',
        'Excellence-Major Scholarship',
        'Certified Design Thinker',
        'Occupational Risk Prevention Basics'
      ]
    };
  },
  computed: {
    navItems() {
      return [
        { id: 'profile', label: 'Profile' },
        { id: 'focus', label: 'PQC focus' },
        { id: 'missions', label: 'Missions' },
        { id: 'skills', label: 'Skills' },
        { id: 'education', label: 'Education' },
        { id: 'contact', label: 'Contact' }
      ];
    },
    figures() {
      return [
        { value: '3', suffix: '+', label: 'years at Capgemini Invent' },
        { value: '9', suffix: '', label: 'missions' },
        { value: '10', suffix: '', label: 'clients' },
        { value: '6', suffix: '', label: 'sectors' },
        { value: '180', suffix: 'k', label: 'users reached by awareness programmes' },
        { value: '4', suffix: '', label: 'working languages' }
      ];
    },
    currentYear() {
      return new Date().getFullYear();
    },
    filteredMissions() {
      return this.missions.filter(mission => this.matchesMission(mission));
    },
    reverseMissions() {
      return this.missions.slice().reverse();
    },
    nowPosition() {
      const now = new Date();
      const month = (now.getFullYear() - 2023) * 12 + now.getMonth();
      return Math.max(0, Math.min(100, (month + now.getDate() / 31) / 48 * 100));
    }
  },
  mounted() {
    window.addEventListener('scroll', this.onScroll, { passive: true });
    this.onScroll();
  },
  beforeDestroy() {
    window.removeEventListener('scroll', this.onScroll);
  },
  methods: {
    groupColor(groupId) {
      const group = this.groups.find(item => item.id === groupId);
      return group ? group.color : '#6cb6ff';
    },
    tagById(tagId) {
      return this.tags.find(tag => tag.id === tagId) || { label: tagId, group: 'cyber' };
    },
    tagCount(tagId) {
      return this.missions.filter(mission => mission.tags.includes(tagId)).length;
    },
    matchesMission(mission) {
      return this.activeFilter === 'all' || mission.tags.includes(this.activeFilter);
    },
    setFilter(filter) {
      this.activeFilter = filter;
    },
    toggleSkill(tagId) {
      this.setFilter(this.activeFilter === tagId ? 'all' : tagId);
      if (this.activeFilter !== 'all') {
        this.$nextTick(() => document.getElementById('missions').scrollIntoView({ behavior: 'smooth' }));
      }
    },
    isOpen(missionId) {
      return this.openMissions.includes(missionId);
    },
    toggleMission(missionId) {
      if (this.isOpen(missionId)) {
        this.openMissions = this.openMissions.filter(id => id !== missionId);
      } else {
        this.openMissions.push(missionId);
      }
    },
    monthIndex(date) {
      const parts = date.split('-').map(Number);
      return (parts[0] - 2023) * 12 + parts[1] - 1;
    },
    segmentStyle(segment, mission) {
      const start = this.monthIndex(segment.start);
      let end;
      if (segment.end) {
        end = this.monthIndex(segment.end) + 1;
      } else {
        const now = new Date();
        end = Math.min(48, (now.getFullYear() - 2023) * 12 + now.getMonth() + 1);
      }
      return {
        left: (start / 48 * 100) + '%',
        width: (Math.max(1.2, (end - start) / 48 * 100)) + '%',
        backgroundColor: this.groupColor(mission.group)
      };
    },
    segmentLabel(segment) {
      return segment.start.replace('-', '.') + ' → ' + (segment.end ? segment.end.replace('-', '.') : 'present');
    },
    showMission(missionId) {
      const mission = this.missions.find(item => item.id === missionId);
      if (!mission) return;
      if (!this.matchesMission(mission)) this.activeFilter = 'all';
      if (!this.isOpen(missionId)) this.openMissions.push(missionId);
      this.$nextTick(() => {
        const element = document.getElementById('m-' + missionId);
        if (!element) return;
        element.scrollIntoView({ behavior: 'smooth', block: 'center' });
        this.flashingMission = missionId;
        window.setTimeout(() => {
          if (this.flashingMission === missionId) this.flashingMission = null;
        }, 1200);
      });
    },
    onScroll() {
      this.scrolled = window.pageYOffset > 500;
    },
    scrollToTop() {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    async copyEmail() {
      try {
        await navigator.clipboard.writeText('bentanpro@gmail.com');
        this.emailStatus = 'Copied';
      } catch (error) {
        this.emailStatus = 'Copy unavailable';
      }
      window.setTimeout(() => {
        this.emailStatus = '';
      }, 1800);
    }
  }
};
</script>

<style lang="scss">
html {
  scroll-behavior: smooth;
}

.cv-app {
  --bg: #07090d;
  --surface: #0d1219;
  --surface-2: #121a24;
  --line: rgba(160, 190, 230, .12);
  --line-strong: rgba(160, 190, 230, .24);
  --fg: #eef2f7;
  --muted: #8e9aad;
  --dim: #5d6878;
  --accent: #6cb6ff;
  --cyber: #6cb6ff;
  --cloud: #5fd4c0;
  --trans: #f0b46a;
  --f-display: "Inter Tight", "Inter", system-ui, -apple-system, "Segoe UI", sans-serif;
  --f-body: "Inter", system-ui, -apple-system, "Segoe UI", sans-serif;
  --f-mono: "JetBrains Mono", ui-monospace, "SFMono-Regular", Consolas, monospace;
  background: var(--bg) !important;
  color: var(--fg);
  min-height: 100vh;
}

.cv-page {
  background: var(--bg);
  color: var(--fg);
  font-family: var(--f-body);
  font-size: 16px;
  line-height: 1.6;
  -webkit-font-smoothing: antialiased;
  overflow: clip;
}

.cv-page *,
.cv-page *::before,
.cv-page *::after {
  box-sizing: border-box;
}

.cv-page a {
  color: inherit;
}

.cv-page :focus-visible {
  outline: 2px solid var(--accent);
  outline-offset: 3px;
  border-radius: 6px;
}

.cv-page .wrap {
  width: min(1120px, 100%);
  margin: 0 auto;
  padding-right: max(24px, env(safe-area-inset-right, 0px));
  padding-left: max(24px, env(safe-area-inset-left, 0px));
}

.cv-page .mono,
.cv-page .eyebrow,
.cv-page .date-label,
.cv-page .mission-dates,
.cv-page .step-number {
  font-family: var(--f-mono);
}

.cv-page .eyebrow {
  color: var(--accent);
  font-size: 12px;
  letter-spacing: .14em;
  text-transform: uppercase;
}

.cv-page h1,
.cv-page h2,
.cv-page h3,
.cv-page p {
  margin: 0;
}

.cv-page h1,
.cv-page h2,
.cv-page h3 {
  font-family: var(--f-display);
  letter-spacing: -.025em;
  text-wrap: balance;
}

.cv-page h2 {
  font-size: clamp(32px, 5vw, 56px);
  font-weight: 600;
  line-height: 1.04;
}

.cv-page h3 {
  font-size: 20px;
  font-weight: 600;
  line-height: 1.3;
}

.cv-page .lead {
  max-width: 62ch;
  color: var(--muted);
  font-size: clamp(17px, 1.6vw, 20px);
}

.cv-page section {
  padding-block: clamp(72px, 11vw, 140px);
  scroll-margin-top: 70px;
}

.cv-page .sec-head {
  display: grid;
  gap: 16px;
  margin-bottom: clamp(36px, 5vw, 56px);
}

.cv-page .nav {
  position: sticky;
  z-index: 20;
  top: 0;
  border-bottom: 1px solid var(--line);
  background: rgba(7, 9, 13, .82);
  backdrop-filter: saturate(1.4) blur(14px);
  -webkit-backdrop-filter: saturate(1.4) blur(14px);
}

.cv-page .nav-inner {
  display: flex;
  height: 60px;
  align-items: center;
  gap: 20px;
}

.cv-page .mark {
  display: flex;
  align-items: center;
  gap: 10px;
  color: var(--fg);
  font-size: 15px;
  font-weight: 600;
  text-decoration: none;
  white-space: nowrap;
}

.cv-page .mark i {
  display: grid;
  width: 28px;
  height: 28px;
  place-items: center;
  border: 1px solid var(--line-strong);
  border-radius: 8px;
  color: var(--accent);
  font-family: var(--f-mono);
  font-size: 11px;
  font-style: normal;
}

.cv-page .nav ul {
  display: flex;
  gap: 20px;
  margin: 0 0 0 auto;
  padding: 0;
  list-style: none;
}

.cv-page .nav ul a {
  color: var(--muted);
  font-size: 13px;
  text-decoration: none;
  transition: color .2s ease;
}

.cv-page .nav ul a:hover {
  color: var(--fg);
}

.cv-page .lang-mark {
  flex-shrink: 0;
  padding: 3px 10px;
  border: 1px solid var(--line-strong);
  border-radius: 999px;
  color: var(--muted);
  font-family: var(--f-mono);
  font-size: 11px;
}

.cv-page .hero {
  position: relative;
  overflow: hidden;
  border-bottom: 1px solid var(--line);
}

.cv-page .hero-lattice {
  position: absolute;
  inset: 0;
  background:
    radial-gradient(70% 80% at 20% 40%, rgba(108, 182, 255, .09), transparent 70%),
    radial-gradient(circle at 74% 40%, rgba(95, 212, 192, .45) 1px, transparent 2px),
    linear-gradient(30deg, transparent 49.7%, rgba(108, 182, 255, .08) 50%, transparent 50.3%),
    linear-gradient(150deg, transparent 49.7%, rgba(108, 182, 255, .08) 50%, transparent 50.3%);
  background-size: auto, 54px 54px, 54px 54px, 54px 54px;
  mask-image: linear-gradient(90deg, transparent 5%, #000 45%, #000);
  pointer-events: none;
}

.cv-page .hero::after {
  position: absolute;
  inset: 0;
  background: radial-gradient(80% 75% at 15% 40%, rgba(7, 9, 13, .93) 20%, rgba(7, 9, 13, .6) 65%, rgba(7, 9, 13, .2));
  content: "";
  pointer-events: none;
}

.cv-page .hero-content {
  position: relative;
  z-index: 1;
  display: grid;
  gap: 26px;
  padding-top: clamp(88px, 14vw, 170px);
  padding-bottom: clamp(64px, 9vw, 110px);
}

.cv-page .hero h1 {
  max-width: 13ch;
  font-size: clamp(44px, 8.2vw, 104px);
  font-weight: 700;
  letter-spacing: -.04em;
  line-height: .98;
}

.cv-page .hero h1 span {
  background: linear-gradient(100deg, var(--fg) 10%, var(--accent) 60%, var(--cloud));
  background-clip: text;
  color: transparent;
  -webkit-background-clip: text;
}

.cv-page .who {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px 18px;
  color: var(--muted);
  font-size: 15px;
}

.cv-page .who strong {
  color: var(--fg);
  font-size: 18px;
}

.cv-page .who .mono {
  font-size: 12px;
}

.cv-page .cta,
.cv-page .contact-row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 12px;
}

.cv-page .btn {
  display: inline-flex;
  min-height: 44px;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: 10px 19px;
  border: 1px solid var(--line-strong);
  border-radius: 999px;
  background: rgba(255, 255, 255, .02);
  color: var(--fg);
  font-size: 14px;
  font-weight: 500;
  text-decoration: none;
  transition: border-color .2s, background .2s;
}

.cv-page .btn:hover {
  border-color: var(--accent);
}

.cv-page .btn-primary {
  border-color: var(--fg);
  background: var(--fg);
  color: var(--bg);
}

.cv-page .btn-primary:hover {
  border-color: var(--accent);
  background: var(--accent);
}

.cv-page .figures {
  display: grid;
  grid-template-columns: repeat(6, minmax(0, 1fr));
  border-top: 1px solid var(--line);
  border-bottom: 1px solid var(--line);
}

.cv-page .fig {
  display: grid;
  align-content: start;
  gap: 7px;
  min-width: 0;
  padding: 28px 18px;
  border-left: 1px solid var(--line);
}

.cv-page .fig:first-child {
  padding-left: 0;
  border-left: 0;
}

.cv-page .fig-number {
  font-size: clamp(34px, 4.4vw, 52px);
  font-variant-numeric: tabular-nums;
  font-weight: 600;
  letter-spacing: -.04em;
  line-height: 1;
}

.cv-page .fig-number small {
  margin-left: 2px;
  color: var(--accent);
  font-size: .5em;
}

.cv-page .fig-label {
  color: var(--muted);
  font-size: 13px;
  line-height: 1.4;
}

.cv-page .about {
  display: grid;
  grid-template-columns: 1.1fr 1fr;
  align-items: start;
  gap: clamp(32px, 6vw, 80px);
  margin-top: clamp(48px, 7vw, 80px);
}

.cv-page .about .sec-head {
  margin: 0;
}

.cv-page .about-copy {
  color: var(--muted);
  font-size: 17px;
}

.cv-page .about-copy p + p {
  margin-top: 16px;
}

.cv-page .about-copy strong {
  color: var(--fg);
  font-weight: 500;
}

.cv-page .focus-section {
  border-block: 1px solid var(--line);
  background: linear-gradient(180deg, var(--bg), var(--surface) 40%, var(--bg));
}

.cv-page .pqc-grid {
  display: grid;
  grid-template-columns: repeat(5, minmax(0, 1fr));
  gap: 1px;
  overflow: hidden;
  border: 1px solid var(--line);
  border-radius: 14px;
  background: var(--line);
}

.cv-page .step {
  display: grid;
  align-content: start;
  gap: 10px;
  min-width: 0;
  padding: 24px 20px 26px;
  background: var(--surface);
}

.cv-page .step-number {
  color: var(--accent);
  font-size: 11px;
  letter-spacing: .08em;
}

.cv-page .step h3 {
  font-size: 17px;
}

.cv-page .step p {
  color: var(--muted);
  font-size: 14px;
  line-height: 1.5;
}

.cv-page .fips {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  margin-top: 28px;
}

.cv-page .fips span {
  padding: 7px 12px;
  border: 1px solid var(--line-strong);
  border-radius: 999px;
  color: var(--muted);
  font-family: var(--f-mono);
  font-size: 12px;
}

.cv-page .fips b {
  color: var(--fg);
  font-weight: 500;
}

.cv-page .filters {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: 24px;
}

.cv-page .chip {
  display: inline-flex;
  min-height: 38px;
  align-items: center;
  gap: 8px;
  padding: 7px 13px;
  border: 1px solid var(--line-strong);
  border-radius: 999px;
  background: transparent;
  color: var(--muted);
  cursor: pointer;
  font: inherit;
  font-size: 13px;
  transition: color .2s, border-color .2s, background .2s;
}

.cv-page .chip:hover {
  border-color: var(--fg);
  color: var(--fg);
}

.cv-page .chip[aria-pressed="true"] {
  border-color: var(--fg);
  background: var(--fg);
  color: var(--bg);
}

.cv-page .chip-count {
  opacity: .7;
  font-family: var(--f-mono);
  font-size: 11px;
}

.cv-page .dot {
  display: inline-block;
  width: 7px;
  height: 7px;
  flex: 0 0 7px;
  border-radius: 50%;
}

.cv-page .legend {
  display: flex;
  flex-wrap: wrap;
  gap: 18px;
  margin-bottom: 14px;
  color: var(--muted);
  font-size: 12px;
}

.cv-page .legend span {
  display: inline-flex;
  align-items: center;
  gap: 8px;
}

.cv-page .gantt-box {
  overflow-x: auto;
  margin-bottom: 40px;
  border: 1px solid var(--line);
  border-radius: 14px;
  background: var(--surface);
}

.cv-page .gantt {
  display: grid;
  min-width: 760px;
  grid-template-columns: 190px minmax(0, 1fr);
  gap: 6px 0;
  padding: 18px 20px 14px;
  font-size: 12px;
}

.cv-page .g-axis {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  margin-bottom: 6px;
  padding-bottom: 8px;
  border-bottom: 1px solid var(--line);
  color: var(--dim);
  font-family: var(--f-mono);
  font-size: 11px;
}

.cv-page .g-axis span {
  padding-left: 6px;
  border-left: 1px solid var(--line);
}

.cv-page .g-label {
  overflow: hidden;
  align-self: center;
  padding-right: 12px;
  color: var(--muted);
  text-overflow: ellipsis;
  transition: opacity .25s;
  white-space: nowrap;
}

.cv-page .g-track {
  position: relative;
  height: 22px;
  background: repeating-linear-gradient(90deg, transparent 0 calc(25% - 1px), var(--line) calc(25% - 1px) 25%);
}

.cv-page .g-bar {
  position: absolute;
  top: 4px;
  height: 14px;
  padding: 0;
  border: 0;
  border-radius: 4px;
  cursor: pointer;
  transition: opacity .25s, transform .2s, box-shadow .2s;
}

.cv-page .g-bar:hover {
  box-shadow: 0 0 18px currentColor;
  transform: scaleY(1.25);
}

.cv-page .g-now {
  position: absolute;
  top: 0;
  bottom: 0;
  width: 1px;
  background: var(--fg);
  opacity: .5;
}

.cv-page .dimmed {
  opacity: .16;
}

.cv-page .missions {
  display: grid;
  gap: 10px;
}

.cv-page .mission {
  scroll-margin-top: 90px;
  border: 1px solid var(--line);
  border-radius: 14px;
  background: var(--surface);
  transition: border-color .25s, background .25s;
}

.cv-page .mission.open {
  border-color: var(--line-strong);
  background: var(--surface-2);
}

.cv-page .mission.flash {
  border-color: var(--accent);
}

.cv-page .mission-head {
  display: grid;
  width: 100%;
  grid-template-columns: 130px minmax(0, 1fr) auto;
  align-items: center;
  gap: 20px;
  padding: 20px 22px;
  border: 0;
  background: transparent;
  color: inherit;
  cursor: pointer;
  font: inherit;
  text-align: left;
}

.cv-page .mission-dates {
  color: var(--dim);
  font-size: 12px;
  line-height: 1.6;
}

.cv-page .mission-main {
  display: grid;
  min-width: 0;
  gap: 8px;
}

.cv-page .mission-title {
  font-size: 19px;
  font-weight: 600;
  letter-spacing: -.01em;
  line-height: 1.25;
}

.cv-page .mission-role {
  color: var(--muted);
  font-size: 14px;
}

.cv-page .tags {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}

.cv-page .tag {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 3px 9px;
  border: 1px solid var(--line);
  border-radius: 999px;
  color: var(--muted);
  font-size: 11.5px;
}

.cv-page .mission-metric {
  display: grid;
  justify-items: end;
  gap: 2px;
  text-align: right;
}

.cv-page .mission-metric b {
  font-size: 22px;
  font-weight: 600;
  letter-spacing: -.02em;
  white-space: nowrap;
}

.cv-page .mission-metric > span {
  max-width: 16ch;
  color: var(--dim);
  font-size: 11.5px;
  line-height: 1.3;
}

.cv-page .mission-plus {
  display: grid;
  width: 28px;
  height: 28px;
  margin-top: 8px;
  place-items: center;
  border: 1px solid var(--line-strong);
  border-radius: 50%;
  color: var(--muted);
  font-style: normal;
  transition: transform .3s;
}

.cv-page .mission.open .mission-plus {
  color: var(--fg);
  transform: rotate(45deg);
}

.cv-page .mission-body {
  display: grid;
  grid-template-rows: 0fr;
  transition: grid-template-rows .35s ease;
}

.cv-page .mission.open .mission-body {
  grid-template-rows: 1fr;
}

.cv-page .mission-body > div {
  overflow: hidden;
}

.cv-page .mission-body ul {
  display: grid;
  gap: 10px;
  margin: 0;
  padding: 0 22px 24px calc(22px + 130px + 20px);
  color: var(--muted);
  font-size: 15px;
  list-style: none;
}

.cv-page .mission-body li {
  position: relative;
  padding-left: 18px;
}

.cv-page .mission-body li::before {
  position: absolute;
  top: .7em;
  left: 0;
  width: 8px;
  height: 1px;
  background: var(--accent);
  content: "";
}

.cv-page .mission-body li.mission-note {
  color: var(--accent);
  font-family: var(--f-mono);
  font-size: 12px;
}

.cv-page .mission-body li.mission-note::before {
  display: none;
}

.cv-page .empty {
  padding: 28px;
  border: 1px dashed var(--line-strong);
  border-radius: 14px;
  color: var(--muted);
  text-align: center;
}

.cv-page .earlier {
  display: grid;
  gap: 20px;
  margin-top: 72px;
}

.cv-page .earlier-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 16px;
}

.cv-page .card {
  display: grid;
  align-content: start;
  gap: 10px;
  min-width: 0;
  padding: 24px;
  border: 1px solid var(--line);
  border-radius: 14px;
}

.cv-page .date-label {
  color: var(--dim);
  font-size: 12px;
}

.cv-page .earlier-role {
  color: var(--fg);
  font-size: 14px;
}

.cv-page .card ul {
  display: grid;
  gap: 6px;
  margin: 4px 0 0;
  padding-left: 18px;
  color: var(--muted);
  font-size: 14.5px;
}

.cv-page .skills {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 1px;
  overflow: hidden;
  border: 1px solid var(--line);
  border-radius: 14px;
  background: var(--line);
}

.cv-page .skill-column {
  display: grid;
  align-content: start;
  gap: 18px;
  min-width: 0;
  padding: 28px 24px;
  background: var(--bg);
}

.cv-page .skill-column h3 {
  color: var(--dim);
  font-family: var(--f-mono);
  font-size: 13px;
  font-weight: 500;
  letter-spacing: .08em;
  text-transform: uppercase;
}

.cv-page .skill-list {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.cv-page .skill-list .plain-skill {
  padding: 7px 12px;
  border: 1px solid var(--line);
  border-radius: 999px;
  color: var(--fg);
  font-size: 13px;
}

.cv-page .education-grid {
  display: grid;
  grid-template-columns: 1.4fr 1fr;
  gap: clamp(32px, 5vw, 64px);
}

.cv-page .education-list {
  display: grid;
  margin: 0;
  padding: 0;
  list-style: none;
}

.cv-page .education-list li {
  display: grid;
  grid-template-columns: 110px minmax(0, 1fr);
  gap: 20px;
  padding: 20px 0;
  border-top: 1px solid var(--line);
}

.cv-page .education-list li:last-child {
  border-bottom: 1px solid var(--line);
}

.cv-page .education-list .date-label {
  padding-top: 3px;
}

.cv-page .education-list b {
  display: block;
  font-size: 17px;
  font-weight: 600;
}

.cv-page .education-detail {
  display: block;
  color: var(--muted);
  font-size: 14.5px;
}

.cv-page .education-side {
  display: grid;
  align-content: start;
  gap: 36px;
}

.cv-page .education-side h3 {
  margin-bottom: 14px;
}

.cv-page .language-list {
  display: grid;
  gap: 14px;
}

.cv-page .language {
  display: grid;
  gap: 6px;
}

.cv-page .language > div:first-child {
  display: flex;
  justify-content: space-between;
  gap: 12px;
  font-size: 14.5px;
}

.cv-page .language > div:first-child span {
  color: var(--dim);
  font-size: 12.5px;
  text-align: right;
}

.cv-page .meter {
  overflow: hidden;
  height: 3px;
  border-radius: 3px;
  background: var(--line);
}

.cv-page .meter i {
  display: block;
  height: 100%;
  background: linear-gradient(90deg, var(--accent), var(--cloud));
}

.cv-page .awards {
  display: grid;
  gap: 10px;
  margin: 0;
  padding: 0;
  color: var(--muted);
  font-size: 14.5px;
  list-style: none;
}

.cv-page .awards li {
  display: flex;
  gap: 12px;
}

.cv-page .awards li::before {
  padding-top: 6px;
  color: var(--accent);
  content: "◆";
  font-size: 9px;
}

.cv-page .contact-section {
  border-top: 1px solid var(--line);
}

.cv-page .contact-section h2 {
  max-width: 14ch;
  margin-top: 18px;
  font-size: clamp(40px, 7vw, 88px);
  letter-spacing: -.04em;
}

.cv-page .contact-row {
  margin-top: 36px;
}

.cv-page .email {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  padding: 8px 8px 8px 18px;
  border: 1px solid var(--line-strong);
  border-radius: 999px;
  font-family: var(--f-mono);
  font-size: 14px;
}

.cv-page .email a {
  color: var(--fg);
  text-decoration: none;
}

.cv-page .email button {
  padding: 6px 12px;
  border: 1px solid var(--line-strong);
  border-radius: 999px;
  background: var(--surface-2);
  color: var(--fg);
  cursor: pointer;
  font: inherit;
  font-family: var(--f-body);
  font-size: 12px;
}

.cv-app .scroll-top {
  position: fixed;
  z-index: 25;
  right: max(24px, env(safe-area-inset-right, 0px));
  bottom: max(24px, env(safe-area-inset-bottom, 0px));
  display: grid;
  width: 48px;
  height: 48px;
  place-items: center;
  border: 1px solid var(--accent);
  border-radius: 50%;
  background: var(--accent);
  box-shadow: 0 6px 20px rgba(0, 0, 0, .35);
  color: var(--bg);
  cursor: pointer;
  font: 600 24px/1 var(--f-body);
  transition: background .2s, transform .2s;
}

.cv-app .scroll-top:hover {
  background: var(--cloud);
  transform: translateY(-2px);
}

.cv-page footer {
  border-top: 1px solid var(--line);
  color: var(--dim);
  font-size: 12.5px;
}

.cv-page .footer-inner {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: 12px;
  padding-top: 28px;
  padding-bottom: 28px;
}

@media (max-width: 900px) {
  .cv-page .figures {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }

  .cv-page .fig:nth-child(4) {
    padding-left: 0;
    border-left: 0;
  }

  .cv-page .fig:nth-child(n + 4) {
    border-top: 1px solid var(--line);
  }

  .cv-page .pqc-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .cv-page .step:last-child {
    grid-column: 1 / -1;
  }

  .cv-page .skills {
    grid-template-columns: 1fr;
  }

  .cv-page .education-grid {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 820px) {
  .cv-page .nav ul {
    display: none;
  }

  .cv-page .lang-mark {
    margin-left: auto;
  }

  .cv-page .about {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 720px) {
  .cv-page .mission-head {
    grid-template-columns: minmax(0, 1fr) auto;
    gap: 12px;
  }

  .cv-page .mission-dates {
    grid-column: 1 / -1;
  }

  .cv-page .mission-body ul {
    padding: 0 22px 22px;
  }

  .cv-page .mission-metric b {
    font-size: 18px;
  }

  .cv-page .earlier-grid {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 520px) {
  .cv-page .wrap {
    padding-right: max(20px, env(safe-area-inset-right, 0px));
    padding-left: max(20px, env(safe-area-inset-left, 0px));
  }

  .cv-page .figures {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .cv-page .fig {
    padding-left: 18px !important;
    border-top: 1px solid var(--line);
    border-left: 1px solid var(--line) !important;
  }

  .cv-page .fig:nth-child(odd) {
    padding-left: 0 !important;
    border-left: 0 !important;
  }

  .cv-page .fig:nth-child(-n + 2) {
    border-top: 0;
  }

  .cv-page .pqc-grid {
    grid-template-columns: 1fr;
  }

  .cv-page .step:last-child {
    grid-column: auto;
  }

  .cv-page .education-list li {
    grid-template-columns: 1fr;
    gap: 6px;
  }

  .cv-page .email {
    max-width: 100%;
    font-size: 12px;
  }

  .cv-page .email a {
    overflow-wrap: anywhere;
  }
}

@media (prefers-reduced-motion: reduce) {
  html {
    scroll-behavior: auto;
  }

  .cv-page *,
  .cv-page *::before,
  .cv-page *::after {
    scroll-behavior: auto !important;
    transition-duration: .01ms !important;
  }
}

@media print {
  .cv-app,
  .cv-page {
    --bg: #fff;
    --surface: #fff;
    --surface-2: #fff;
    --fg: #111;
    --muted: #333;
    --dim: #666;
    --line: #ddd;
    --line-strong: #bbb;
    --accent: #0b5cad;
    background: #fff !important;
    color: #111;
    font-size: 11pt;
  }

  .cv-page .nav,
  .cv-page .hero-lattice,
  .cv-page .cta,
  .cv-page .filters,
  .cv-page .gantt-box,
  .cv-page .legend,
  .cv-page .mission-plus,
  .cv-page .email button,
  .cv-app .scroll-top,
  .cv-page .hero::after {
    display: none !important;
  }

  .cv-page section {
    padding-block: 18pt;
  }

  .cv-page .hero-content {
    padding-block: 0 12pt;
  }

  .cv-page .hero h1 {
    font-size: 28pt;
  }

  .cv-page .hero h1 span {
    background: none;
    color: #0b5cad;
  }

  .cv-page h2 {
    font-size: 18pt;
  }

  .cv-page .mission {
    break-inside: avoid;
    border-color: #ddd;
  }

  .cv-page .mission-body {
    grid-template-rows: 1fr !important;
  }

  .cv-page .dimmed {
    opacity: 1 !important;
  }

  .cv-page .mission-head {
    padding: 10pt 12pt;
  }

  .cv-page .mission-body ul {
    padding-bottom: 10pt;
  }

  .cv-page .focus-section {
    background: #fff;
  }
}
</style>

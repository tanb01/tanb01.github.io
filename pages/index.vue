<template>
  <v-app dark class="cv-app">
    <div class="cv-page">
      <nav class="nav" :aria-label="$t('cv.aria.sections')">
        <div class="wrap nav-inner">
          <a class="mark" href="#top" :aria-label="$t('cv.aria.home')"><i>BT</i>Benjamin Tan</a>
          <ul>
            <li v-for="item in navItems" :key="item.id">
              <a :href="'#' + item.id">{{ item.label }}</a>
            </li>
          </ul>
          <div class="lang-switch" ref="langSwitch" @keydown.esc="closeLang">
            <button
              type="button"
              class="lang-mark lang-toggle"
              aria-haspopup="listbox"
              :aria-expanded="langOpen ? 'true' : 'false'"
              :aria-label="$t('cv.aria.language')"
              @click="langOpen = !langOpen"
            >
              {{ currentLocaleLabel }}<span class="lang-caret" aria-hidden="true">▾</span>
            </button>
            <ul v-show="langOpen" class="lang-menu" role="listbox" :aria-label="$t('cv.aria.language')">
              <li v-for="item in localeLinks" :key="item.code" role="none">
                <nuxt-link
                  role="option"
                  :aria-selected="item.code === $i18n.locale ? 'true' : 'false'"
                  :class="{ active: item.code === $i18n.locale }"
                  :to="switchLocalePath(item.code)"
                  :hreflang="item.code"
                  :lang="item.code"
                  @click.native="closeLang"
                >
                  <b>{{ item.label }}</b>{{ item.name }}
                </nuxt-link>
              </li>
            </ul>
          </div>
        </div>
      </nav>

      <header id="top" class="hero">
        <div class="hero-lattice" aria-hidden="true"></div>
        <div class="wrap hero-content">
          <div class="eyebrow">{{ $t('cv.hero.eyebrow') }}</div>
          <h1>{{ $t('cv.hero.titleStart') }}<span>{{ $t('cv.hero.titleAccent') }}</span></h1>
          <div class="who">
            <strong>Benjamin Tan</strong>
            <span>{{ $t('cv.hero.role') }}</span>
            <span class="mono">Paris · FR</span>
          </div>
          <p class="lead">{{ $t('cv.hero.lead') }}</p>
          <div class="cta">
            <a class="btn btn-primary" href="#missions">{{ $t('cv.hero.explore') }} <span aria-hidden="true">↓</span></a>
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
                <div class="eyebrow">{{ $t('cv.profile.eyebrow') }}</div>
                <h2>{{ $t('cv.profile.title') }}</h2>
              </div>
              <div class="about-copy">
                <p v-html="$t('cv.profile.p1')"></p>
                <p v-html="$t('cv.profile.p2')"></p>
                <p v-html="$t('cv.profile.p3')"></p>
              </div>
            </div>
          </div>
        </section>

        <section id="focus" class="focus-section">
          <div class="wrap">
            <div class="sec-head">
              <div class="eyebrow">{{ $t('cv.focus.eyebrow') }}</div>
              <h2>{{ $t('cv.focus.title') }}</h2>
              <p class="lead">{{ $t('cv.focus.lead') }}</p>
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
              <span>{{ $t('cv.focus.agility') }}</span>
            </div>
          </div>
        </section>

        <section id="missions">
          <div class="wrap">
            <div class="sec-head">
              <div class="eyebrow">{{ $t('cv.missionsSection.eyebrow') }}</div>
              <h2>{{ $t('cv.missionsSection.title') }}</h2>
              <p class="lead">{{ $t('cv.missionsSection.lead') }}</p>
            </div>

            <div class="filters" role="group" :aria-label="$t('cv.aria.filter')">
              <button
                type="button"
                class="chip"
                :aria-pressed="activeFilter === 'all'"
                @click="setFilter('all')"
              >
                {{ $t('cv.missionsSection.all') }} <span class="chip-count">{{ missions.length }}</span>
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
                {{ tagLabel(tag.id) }}
                <span class="chip-count">{{ tagCount(tag.id) }}</span>
              </button>
            </div>
            <div class="legend" :aria-label="$t('cv.aria.categories')">
              <span v-for="group in groups" :key="group.id">
                <i class="dot" :style="{ backgroundColor: group.color }"></i>{{ $t('cv.groups.' + group.id) }}
              </span>
            </div>

            <div class="gantt-box" :aria-label="$t('cv.aria.timeline')">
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
                    {{ mt(mission, 'client') }}
                  </div>
                  <div :key="mission.id + '-track'" class="g-track">
                    <button
                      v-for="(segment, index) in mission.segments"
                      :key="mission.id + '-segment-' + index"
                      type="button"
                      class="g-bar"
                      :class="{ dimmed: !matchesMission(mission) }"
                      :style="segmentStyle(segment, mission)"
                      :aria-label="mt(mission, 'client') + ', ' + segmentLabel(segment)"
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
                    <span class="mission-title">{{ mt(mission, 'client') }}</span>
                    <span class="mission-role">{{ mt(mission, 'role') }}</span>
                    <span class="tags">
                      <span v-for="tagId in mission.tags" :key="tagId" class="tag">
                        <i class="dot" :style="{ backgroundColor: groupColor(tagById(tagId).group) }"></i>
                        {{ tagLabel(tagId) }}
                      </span>
                    </span>
                  </span>
                  <span class="mission-metric">
                    <b>{{ mt(mission, 'metricValue') }}</b>
                    <span>{{ mt(mission, 'metricLabel') }}</span>
                    <i class="mission-plus" aria-hidden="true">+</i>
                  </span>
                </button>
                <div :id="'mb-' + mission.id" class="mission-body">
                  <div>
                    <ul>
                      <li v-for="detail in mt(mission, 'details')" :key="detail">{{ detail }}</li>
                      <li v-if="mission.hasNote" class="mission-note">↻ {{ mt(mission, 'note') }}</li>
                    </ul>
                  </div>
                </div>
              </article>
            </div>
            <div v-else class="empty">{{ $t('cv.missionsSection.empty') }}</div>

            <div class="earlier">
              <div class="eyebrow">{{ $t('cv.missionsSection.earlier') }}</div>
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
              <div class="eyebrow">{{ $t('cv.skills.eyebrow') }}</div>
              <h2>{{ $t('cv.skills.title') }}</h2>
              <p class="lead">{{ $t('cv.skills.lead') }}</p>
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
                      {{ tagLabel(skill.tag) }}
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
              <div class="eyebrow">{{ $t('cv.education.eyebrow') }}</div>
              <h2>{{ $t('cv.education.title') }}</h2>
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
                  <h3>{{ $t('cv.education.languagesTitle') }}</h3>
                  <div class="language-list">
                    <div v-for="language in languages" :key="language.name" class="language">
                      <div>{{ language.name }}<span>{{ language.level }}</span></div>
                      <div class="meter"><i :style="{ width: language.proficiency + '%' }"></i></div>
                    </div>
                  </div>
                </div>
                <div>
                  <h3>{{ $t('cv.education.awardsTitle') }}</h3>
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
            <div class="eyebrow">{{ $t('cv.contact.eyebrow') }}</div>
            <h2>{{ $t('cv.contact.title') }}</h2>
            <div class="contact-row">
              <span class="email">
                <a href="mailto:bentanpro@gmail.com">bentanpro@gmail.com</a>
                <button type="button" @click="copyEmail">{{ emailStatus || $t('cv.contact.copy') }}</button>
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
          <span>{{ $t('cv.footer.note') }}</span>
        </div>
      </footer>
    </div>
    <button
      v-if="scrolled"
      type="button"
      class="scroll-top"
      :aria-label="$t('cv.aria.scrollTop')"
      @click="scrollToTop"
    >
      <span aria-hidden="true">↑</span>
    </button>
  </v-app>
</template>

<script>
const groups = [
  { id: 'cyber', color: '#6cb6ff' },
  { id: 'cloud', color: '#5fd4c0' },
  { id: 'trans', color: '#f0b46a' }
];

const tags = [
  { id: 'cyber', group: 'cyber' },
  { id: 'risk', group: 'cyber' },
  { id: 'aware', group: 'cyber' },
  { id: 'cloud', group: 'cloud' },
  { id: 'bid', group: 'cloud' },
  { id: 'gov', group: 'trans' },
  { id: 'change', group: 'trans' },
  { id: 'ai', group: 'trans' }
];

const missions = [
  {
    id: 'utility',
    group: 'trans',
    segments: [{ start: '2025-05', end: '2026-02' }, { start: '2026-06', end: null }],
    tags: ['change', 'ai', 'cloud'],
    hasNote: true
  },
  {
    id: 'defence',
    group: 'cloud',
    segments: [{ start: '2025-02', end: '2025-05' }, { start: '2026-02', end: '2026-05' }],
    tags: ['bid', 'cloud', 'change']
  },
  {
    id: 'agency',
    group: 'cyber',
    segments: [{ start: '2025-01', end: '2025-02' }],
    tags: ['aware', 'cyber']
  },
  {
    id: 'gcs',
    group: 'cyber',
    segments: [{ start: '2024-11', end: '2024-12' }],
    tags: ['aware', 'cyber']
  },
  {
    id: 'partnership',
    group: 'trans',
    segments: [{ start: '2024-06', end: '2024-10' }],
    tags: ['gov']
  },
  {
    id: 'concessions',
    group: 'cyber',
    segments: [{ start: '2024-01', end: '2024-05' }],
    tags: ['aware', 'cyber', 'gov']
  },
  {
    id: 'publicfin',
    group: 'trans',
    segments: [{ start: '2023-06', end: '2023-07' }],
    tags: ['gov', 'change', 'cloud']
  },
  {
    id: 'luxury',
    group: 'cyber',
    segments: [{ start: '2023-04', end: '2023-06' }],
    tags: ['risk', 'cyber', 'aware']
  },
  {
    id: 'bank',
    group: 'cloud',
    segments: [{ start: '2023-01', end: '2023-04' }],
    tags: ['cloud', 'gov']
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
      langOpen: false
    };
  },
  computed: {
    localeLinks() {
      return [
        { code: 'en', label: 'EN', name: 'English' },
        { code: 'fr', label: 'FR', name: 'Français' },
        { code: 'es', label: 'ES', name: 'Español' }
      ];
    },
    currentLocaleLabel() {
      return this.$i18n.locale.toUpperCase();
    },
    navItems() {
      return ['profile', 'focus', 'missions', 'skills', 'education', 'contact'].map(id => ({
        id: id === 'focus' ? 'focus' : id,
        label: this.$t('cv.nav.' + id)
      }));
    },
    figures() {
      return [
        { value: '3', suffix: '+', label: this.$t('cv.figures.years') },
        { value: '9', suffix: '', label: this.$t('cv.figures.missions') },
        { value: '10', suffix: '', label: this.$t('cv.figures.clients') },
        { value: '6', suffix: '', label: this.$t('cv.figures.sectors') },
        { value: '180', suffix: 'k', label: this.$t('cv.figures.users') },
        { value: '4', suffix: '', label: this.$t('cv.figures.languages') }
      ];
    },
    pqcSteps() {
      return ['discover', 'assess', 'design', 'govern', 'pilot'].map((id, index) => ({
        number: '0' + (index + 1),
        label: this.$t('cv.focus.steps.' + id + '.label'),
        title: this.$t('cv.focus.steps.' + id + '.title'),
        description: this.$t('cv.focus.steps.' + id + '.description')
      }));
    },
    earlierExperience() {
      return [
        {
          dates: '2021-04 → 2021-08',
          company: 'Mantu',
          location: 'Vienna, AT',
          role: this.$t('cv.earlier.mantu.role'),
          details: this.$t('cv.earlier.mantu.details')
        },
        {
          dates: '2020-03 → 2021-04',
          company: 'ECE International',
          location: 'Paris, FR',
          role: this.$t('cv.earlier.ece.role'),
          details: this.$t('cv.earlier.ece.details')
        }
      ];
    },
    skillColumns() {
      return [
        {
          title: this.$t('cv.skills.domains'),
          items: this.tags.map(tag => ({ tag: tag.id }))
        },
        {
          title: this.$t('cv.skills.frameworks'),
          items: [
            { label: 'NIST PQC (FIPS 203–205)' }, { label: 'ISO 27005' }, { label: 'ISO 31000' },
            { label: 'FAIR' }, { label: 'OMOC' }, { label: 'RACI' }, { label: 'Agile' },
            { label: 'Design Thinking' }, { label: 'FinOps' }
          ]
        },
        {
          title: this.$t('cv.skills.tools'),
          items: [
            { label: 'Microsoft 365' }, { label: 'Power BI' }, { label: 'Power Automate' },
            { label: 'Copilot agents' }, { label: 'OutThink' }, { label: 'Azure DevOps' },
            { label: 'Postman' }, { label: 'C# / .NET' }, { label: 'Vue.js' }, { label: 'Blazor' },
            { label: 'Docker' }, { label: 'SQL Server' }
          ]
        }
      ];
    },
    education() {
      return [
        { dates: '2022 → 2023', school: 'Audencia', detail: this.$t('cv.education.items.audencia') },
        { dates: '2022', school: 'Harvard Division of Continuing Education', detail: this.$t('cv.education.items.harvard') },
        { dates: '2018 → 2022', school: 'ECE Paris, Engineering School', detail: this.$t('cv.education.items.ece') },
        { dates: '2019', school: 'Bangor University (UK)', detail: this.$t('cv.education.items.bangor') },
        { dates: '2017', school: 'Lycée Français de Saint-Domingue', detail: this.$t('cv.education.items.lycee') }
      ];
    },
    languages() {
      return [
        { id: 'english', proficiency: 100 },
        { id: 'french', proficiency: 100 },
        { id: 'spanish', proficiency: 80 },
        { id: 'creole', proficiency: 75 }
      ].map(language => ({
        name: this.$t('cv.languages.' + language.id + '.name'),
        level: this.$t('cv.languages.' + language.id + '.level'),
        proficiency: language.proficiency
      }));
    },
    awards() {
      return this.$t('cv.awards');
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
  head() {
    return {
      htmlAttrs: { lang: this.$i18n.locale },
      meta: [{ hid: 'description', name: 'description', content: this.$t('cv.meta.description') }]
    };
  },
  mounted() {
    window.addEventListener('scroll', this.onScroll, { passive: true });
    document.addEventListener('click', this.onDocumentClick);
    this.onScroll();
  },
  beforeDestroy() {
    window.removeEventListener('scroll', this.onScroll);
    document.removeEventListener('click', this.onDocumentClick);
  },
  methods: {
    groupColor(groupId) {
      const group = this.groups.find(item => item.id === groupId);
      return group ? group.color : '#6cb6ff';
    },
    tagById(tagId) {
      return this.tags.find(tag => tag.id === tagId) || { id: tagId, group: 'cyber' };
    },
    tagLabel(tagId) {
      return this.$t('cv.tags.' + tagId);
    },
    mt(mission, field) {
      return this.$t('cv.missions.' + mission.id + '.' + field);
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
      return segment.start.replace('-', '.') + ' → ' + (segment.end ? segment.end.replace('-', '.') : this.$t('cv.missionsSection.present'));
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
    closeLang() {
      this.langOpen = false;
    },
    onDocumentClick(event) {
      const root = this.$refs.langSwitch;
      if (this.langOpen && root && !root.contains(event.target)) this.closeLang();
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
        this.emailStatus = this.$t('cv.contact.copied');
      } catch (error) {
        this.emailStatus = this.$t('cv.contact.copyUnavailable');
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

.cv-page .lang-switch {
  position: relative;
  flex-shrink: 0;
}

.cv-page .lang-toggle {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  background: transparent;
  cursor: pointer;
}

.cv-page .lang-caret {
  font-size: 10px;
}

.cv-page .lang-menu {
  position: absolute;
  top: calc(100% + 8px);
  right: 0;
  z-index: 60;
  min-width: 150px;
  margin: 0;
  padding: 6px;
  list-style: none;
  border: 1px solid var(--line-strong);
  border-radius: 10px;
  background: var(--surface-2);
  box-shadow: 0 12px 32px rgba(0, 0, 0, .45);
}

.cv-page .lang-menu a {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 8px 10px;
  border-radius: 6px;
  color: var(--muted);
  font-size: 13px;
  text-decoration: none;
}

.cv-page .lang-menu a b {
  min-width: 22px;
  font-family: var(--f-mono);
  font-size: 11px;
  font-weight: 500;
}

.cv-page .lang-menu a:hover,
.cv-page .lang-menu a:focus-visible {
  background: var(--line);
  color: var(--fg);
}

.cv-page .lang-menu a.active {
  color: var(--accent);
}

.cv-page .lang-mark {
  flex-shrink: 0;
  padding: 3px 10px;
  border: 1px solid var(--line-strong);
  border-radius: 999px;
  color: var(--muted);
  font-family: var(--f-mono);
  font-size: 11px;
  text-decoration: none;
}

.cv-page .lang-mark:hover {
  color: var(--fg);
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

  .cv-page .lang-switch {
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

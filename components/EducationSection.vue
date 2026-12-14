<template>
  <section id="education">
    <div class="wrap">
      <SectionHead :eyebrow="$t('education.eyebrow')" :title="$t('education.title')" />
      <div class="education-grid">
        <ul v-reveal.stagger class="education-list">
          <li v-for="item in schools" :key="item.id">
            <span class="date-label">{{ item.dates }}</span>
            <span>
              <b>{{ item.school }}</b>
              <span class="education-detail">{{ $t('education.items.' + item.id) }}</span>
            </span>
          </li>
        </ul>
        <div v-reveal class="education-side">
          <div>
            <h3>{{ $t('education.languagesTitle') }}</h3>
            <div class="language-list">
              <div v-for="language in languages" :key="language.id" class="language">
                <div>{{ $t('languages.' + language.id + '.name') }}<span>{{ $t('languages.' + language.id + '.level') }}</span></div>
                <div class="meter"><i :style="{ width: language.proficiency + '%' }"></i></div>
              </div>
            </div>
          </div>
          <div>
            <h3>{{ $t('education.awardsTitle') }}</h3>
            <ul class="awards">
              <li v-for="award in $t('awards')" :key="award">{{ award }}</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script>
import SectionHead from '@/components/SectionHead';

// Names of schools are proper nouns; only the degree line is translated.
const SCHOOLS = [
  { id: 'audencia', dates: '2022 → 2023', school: 'Audencia' },
  { id: 'harvard', dates: '2022', school: 'Harvard Division of Continuing Education' },
  { id: 'ece', dates: '2018 → 2022', school: 'ECE Paris, Engineering School' },
  { id: 'bangor', dates: '2019', school: 'Bangor University (UK)' },
  { id: 'lycee', dates: '2017', school: 'Lycée Français de Saint-Domingue' }
];

const LANGUAGES = [
  { id: 'english', proficiency: 100 },
  { id: 'french', proficiency: 100 },
  { id: 'spanish', proficiency: 80 },
  { id: 'creole', proficiency: 75 }
];

export default {
  name: 'EducationSection',
  components: { SectionHead },
  data() {
    return { schools: SCHOOLS, languages: LANGUAGES };
  }
};
</script>

<style lang="scss">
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

@media (max-width: 900px) {
  .cv-page .education-grid {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 520px) {
  .cv-page .education-list li {
    grid-template-columns: 1fr;
    gap: 6px;
  }
}

@keyframes cv-fill {
  from {
    width: 0;
  }
}

.cv-page .education-side:not([data-in]) .meter i {
  width: 0 !important;
}

.cv-page .education-side[data-in] .meter i {
  animation: cv-fill 1.1s cubic-bezier(.2, .7, .2, 1) .35s backwards;
}

@media (prefers-reduced-motion: reduce) {
  .cv-page .education-side:not([data-in]) .meter i {
    width: auto !important;
  }
}
</style>

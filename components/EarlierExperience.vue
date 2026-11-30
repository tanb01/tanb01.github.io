<template>
  <div class="earlier">
    <div class="eyebrow">{{ $t('missionsSection.earlier') }}</div>
    <div v-reveal.stagger class="earlier-grid">
      <article v-for="job in jobs" :key="job.id" class="card">
        <div class="date-label">{{ job.dates }} · {{ job.location }}</div>
        <h3>{{ job.company }}</h3>
        <p class="earlier-role">{{ $t('earlier.' + job.id + '.role') }}</p>
        <ul>
          <li v-for="detail in $t('earlier.' + job.id + '.details')" :key="detail">{{ detail }}</li>
        </ul>
      </article>
    </div>
  </div>
</template>

<script>
const JOBS = [
  { id: 'mantu', company: 'Mantu', dates: '2021-04 → 2021-08', location: 'Vienna, AT' },
  { id: 'ece', company: 'ECE International', dates: '2020-03 → 2021-04', location: 'Paris, FR' }
];

export default {
  name: 'EarlierExperience',
  data() {
    return { jobs: JOBS };
  }
};
</script>

<style lang="scss">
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

@media (max-width: 720px) {
  .cv-page .earlier-grid {
    grid-template-columns: 1fr;
  }
}

.cv-page .card {
  transition: border-color .2s, background .2s, transform .25s cubic-bezier(.2, .7, .2, 1), box-shadow .25s;
}

.cv-page .card:hover {
  transform: translateY(-3px);
}
</style>

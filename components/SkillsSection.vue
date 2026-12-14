<template>
  <section id="skills">
    <div class="wrap">
      <SectionHead :eyebrow="$t('skills.eyebrow')" :title="$t('skills.title')" :lead="$t('skills.lead')" />
      <div v-reveal.stagger class="skills">
        <div v-for="column in columns" :key="column.id" class="skill-column">
          <h3>{{ $t('skills.' + column.id) }}</h3>
          <div class="skill-list">
            <button
              v-for="tag in column.tags"
              :key="tag.id"
              type="button"
              class="chip"
              :aria-pressed="activeFilter === tag.id"
              @click="$emit('toggle', tag.id)"
            >
              <i class="dot" :style="{ backgroundColor: groupColor(tag.group) }"></i>
              {{ $t('tags.' + tag.id) }}
            </button>
            <span v-for="label in column.labels" :key="label" class="plain-skill">{{ label }}</span>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script>
import SectionHead from '@/components/SectionHead';
import { groupColor, tags } from '@/data/cv';

// Skill domains are clickable filters for the missions list; the rest are plain labels.
const COLUMNS = [
  { id: 'domains', tags, labels: [] },
  {
    id: 'frameworks',
    tags: [],
    labels: [
      'NIST PQC (FIPS 203–205)', 'ISO 27005', 'ISO 31000', 'FAIR', 'OMOC', 'RACI', 'Agile',
      'Design Thinking', 'FinOps'
    ]
  },
  {
    id: 'tools',
    tags: [],
    labels: [
      'Microsoft 365', 'Power BI', 'Power Automate', 'Copilot agents', 'OutThink', 'Azure DevOps',
      'Postman', 'C# / .NET', 'Vue.js', 'Blazor', 'Docker', 'SQL Server'
    ]
  }
];

export default {
  name: 'SkillsSection',
  components: { SectionHead },
  props: {
    activeFilter: { type: String, required: true }
  },
  data() {
    return { columns: COLUMNS };
  },
  methods: { groupColor }
};
</script>

<style lang="scss">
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

@media (max-width: 900px) {
  .cv-page .skills {
    grid-template-columns: 1fr;
  }
}
</style>

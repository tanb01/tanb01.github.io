<template>
  <section id="profile">
    <div class="wrap">
      <div v-reveal.stagger="startCounters" class="figures">
        <div v-for="figure in figures" :key="figure.key" class="fig">
          <div class="fig-number">{{ count(figure.target) }}<small>{{ figure.suffix }}</small></div>
          <div class="fig-label">{{ $t('figures.' + figure.key) }}</div>
        </div>
      </div>

      <div class="about">
        <SectionHead :eyebrow="$t('profile.eyebrow')" :title="$t('profile.title')" />
        <div v-reveal.stagger class="about-copy">
          <p v-html="$t('profile.p1')"></p>
          <p v-html="$t('profile.p2')"></p>
          <p v-html="$t('profile.p3')"></p>
        </div>
      </div>
    </div>
  </section>
</template>

<script>
import SectionHead from '@/components/SectionHead';
import { prefersReducedMotion } from '@/utils/dom';

const FIGURES = [
  { key: 'years', target: 3, suffix: '+' },
  { key: 'missions', target: 9, suffix: '' },
  { key: 'clients', target: 10, suffix: '' },
  { key: 'sectors', target: 6, suffix: '' },
  { key: 'users', target: 180, suffix: 'k' },
  { key: 'languages', target: 4, suffix: '' }
];
const COUNT_DURATION = 1500;

export default {
  name: 'ProfileSection',
  components: { SectionHead },
  data() {
    return { figures: FIGURES, progress: 0 };
  },
  beforeDestroy() {
    if (this.frame) window.cancelAnimationFrame(this.frame);
  },
  methods: {
    count(target) {
      return String(Math.round(target * this.progress));
    },
    // Called once, when the figures first scroll into view: counts every number up from zero.
    startCounters() {
      if (prefersReducedMotion()) {
        this.progress = 1;
        return;
      }
      const startedAt = performance.now();
      const tick = now => {
        const t = Math.min(1, (now - startedAt) / COUNT_DURATION);
        this.progress = 1 - Math.pow(1 - t, 3);
        if (t < 1) this.frame = window.requestAnimationFrame(tick);
      };
      this.frame = window.requestAnimationFrame(tick);
    }
  }
};
</script>

<style lang="scss">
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
}

@media (max-width: 820px) {
  .cv-page .about {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 520px) {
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
}
</style>

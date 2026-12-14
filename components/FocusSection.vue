<template>
  <section id="focus" class="focus-section">
    <div class="wrap">
      <SectionHead :eyebrow="$t('focus.eyebrow')" :title="$t('focus.title')" :lead="$t('focus.lead')" />
      <div v-reveal.stagger class="pqc-grid">
        <article v-for="(step, index) in steps" :key="step" class="step">
          <div class="step-number">0{{ index + 1 }} · {{ $t('focus.steps.' + step + '.label') }}</div>
          <h3>{{ $t('focus.steps.' + step + '.title') }}</h3>
          <p>{{ $t('focus.steps.' + step + '.description') }}</p>
        </article>
      </div>
      <div v-reveal.stagger class="fips">
        <span><b>FIPS 203</b> · ML-KEM</span>
        <span><b>FIPS 204</b> · ML-DSA</span>
        <span><b>FIPS 205</b> · SLH-DSA</span>
        <span>{{ $t('focus.agility') }}</span>
      </div>
    </div>
  </section>
</template>

<script>
import SectionHead from '@/components/SectionHead';

export default {
  name: 'FocusSection',
  components: { SectionHead },
  data() {
    return { steps: ['discover', 'assess', 'design', 'govern', 'pilot'] };
  }
};
</script>

<style lang="scss">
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

@media (max-width: 900px) {
  .cv-page .pqc-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .cv-page .step:last-child {
    grid-column: 1 / -1;
  }
}

@media (max-width: 520px) {
  .cv-page .pqc-grid {
    grid-template-columns: 1fr;
  }

  .cv-page .step:last-child {
    grid-column: auto;
  }
}

.cv-page .step {
  transition: border-color .2s, background .2s, transform .25s cubic-bezier(.2, .7, .2, 1), box-shadow .25s;
}

.cv-page .step:hover {
  transform: translateY(-3px);
}

@media print {
  .cv-page .focus-section {
    background: #fff;
  }
}
</style>

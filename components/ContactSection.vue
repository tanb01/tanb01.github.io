<template>
  <section id="contact" class="contact-section">
    <div v-reveal.stagger class="wrap">
      <div class="eyebrow">{{ $t('contact.eyebrow') }}</div>
      <h2>{{ $t('contact.title') }}</h2>
      <div class="contact-row">
        <span class="email">
          <a :href="'mailto:' + email">{{ email }}</a>
          <button type="button" @click="copyEmail">{{ status || $t('contact.copy') }}</button>
        </span>
        <a class="btn" :href="linkedin" target="_blank" rel="noopener noreferrer">LinkedIn ↗</a>
      </div>
    </div>
  </section>
</template>

<script>
import { EMAIL, LINKEDIN_URL } from '@/data/cv';

const STATUS_DURATION = 1800;

export default {
  name: 'ContactSection',
  data() {
    return { email: EMAIL, linkedin: LINKEDIN_URL, status: '' };
  },
  beforeDestroy() {
    window.clearTimeout(this.timer);
  },
  methods: {
    async copyEmail() {
      try {
        await navigator.clipboard.writeText(this.email);
        this.status = this.$t('contact.copied');
      } catch (error) {
        this.status = this.$t('contact.copyUnavailable');
      }
      window.clearTimeout(this.timer);
      this.timer = window.setTimeout(() => {
        this.status = '';
      }, STATUS_DURATION);
    }
  }
};
</script>

<style lang="scss">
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

@media (max-width: 520px) {
  .cv-page .email {
    max-width: 100%;
    font-size: 12px;
  }

  .cv-page .email a {
    overflow-wrap: anywhere;
  }
}
</style>

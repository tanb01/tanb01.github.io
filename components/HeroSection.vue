<template>
  <header id="top" class="hero">
    <div class="hero-lattice" aria-hidden="true"></div>
    <div class="wrap hero-content">
      <div class="eyebrow">{{ $t('hero.eyebrow') }}</div>
      <h1>{{ $t('hero.titleStart') }}<span>{{ $t('hero.titleAccent') }}</span></h1>
      <div class="who">
        <strong>Benjamin Tan</strong>
        <span>{{ $t('hero.role') }}</span>
        <span class="mono">Paris · FR</span>
      </div>
      <p class="lead">{{ $t('hero.lead') }}</p>
      <div class="cta">
        <a class="btn btn-primary" href="#missions">{{ $t('hero.explore') }} <span aria-hidden="true">↓</span></a>
        <a class="btn" :href="'mailto:' + email">{{ email }}</a>
        <a class="btn" :href="linkedin" target="_blank" rel="noopener noreferrer">LinkedIn ↗</a>
      </div>
    </div>
  </header>
</template>

<script>
import { EMAIL, LINKEDIN_URL } from '@/data/cv';

export default {
  name: 'HeroSection',
  data() {
    return { email: EMAIL, linkedin: LINKEDIN_URL };
  }
};
</script>

<style lang="scss">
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

@keyframes cv-drift {
  to {
    background-position: 0 0, 54px 54px, 54px 54px, 54px 54px;
  }
}

@keyframes cv-shimmer {
  from {
    background-position: 0% 50%;
  }

  to {
    background-position: 100% 50%;
  }
}

.cv-page .hero-lattice {
  animation: cv-fade 1.6s ease backwards, cv-drift 28s linear infinite;
}

.cv-page .hero h1 span {
  background-size: 170% 100%;
  animation: cv-shimmer 9s ease-in-out infinite alternate;
}

.cv-page .hero-content > * {
  animation: cv-rise .8s cubic-bezier(.2, .7, .2, 1) backwards;
}

@for $i from 1 through 6 {
  .cv-page .hero-content > :nth-child(#{$i}) {
    animation-delay: #{.1 + ($i - 1) * .1}s;
  }
}

@media print {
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
}
</style>

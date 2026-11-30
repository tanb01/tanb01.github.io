<template>
  <article :id="'m-' + mission.id" class="mission" :class="{ open, flash: flashing }">
    <button
      type="button"
      class="mission-head"
      :aria-expanded="open"
      :aria-controls="'mb-' + mission.id"
      @click="$emit('toggle', mission.id)"
    >
      <span class="mission-dates">
        <span v-for="(segment, index) in mission.segments" :key="index">
          {{ segmentLabel(segment) }}<br v-if="index < mission.segments.length - 1">
        </span>
      </span>
      <span class="mission-main">
        <span class="mission-title">{{ text('client') }}</span>
        <span class="mission-role">{{ text('role') }}</span>
        <span class="tags">
          <span v-for="tagId in mission.tags" :key="tagId" class="tag">
            <i class="dot" :style="{ backgroundColor: tagColor(tagId) }"></i>
            {{ $t('tags.' + tagId) }}
          </span>
        </span>
      </span>
      <span class="mission-metric">
        <b>{{ text('metricValue') }}</b>
        <span>{{ text('metricLabel') }}</span>
        <i class="mission-plus" aria-hidden="true">+</i>
      </span>
    </button>
    <div :id="'mb-' + mission.id" class="mission-body">
      <div>
        <ul>
          <li v-for="detail in text('details')" :key="detail">{{ detail }}</li>
          <li v-if="mission.hasNote" class="mission-note">↻ {{ text('note') }}</li>
        </ul>
      </div>
    </div>
  </article>
</template>

<script>
import { tagColor } from '@/data/cv';
import { segmentLabel } from '@/utils/missions';

export default {
  name: 'MissionCard',
  props: {
    mission: { type: Object, required: true },
    open: { type: Boolean, default: false },
    flashing: { type: Boolean, default: false }
  },
  methods: {
    tagColor,
    text(field) {
      return this.$t('missions.' + this.mission.id + '.' + field);
    },
    segmentLabel(segment) {
      return segmentLabel(segment, this.$t('missionsSection.present'));
    }
  }
};
</script>

<style lang="scss">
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
}

.cv-page .mission.open .mission-body li {
  animation: cv-rise .45s cubic-bezier(.2, .7, .2, 1) backwards;
}

@for $i from 1 through 8 {
  .cv-page .mission.open .mission-body li:nth-child(#{$i}) {
    animation-delay: #{.08 + ($i - 1) * .06}s;
  }
}

@media print {
  .cv-page .mission {
    break-inside: avoid;
    border-color: #ddd;
  }

  .cv-page .mission-body {
    grid-template-rows: 1fr !important;
  }

  .cv-page .mission-head {
    padding: 10pt 12pt;
  }

  .cv-page .mission-body ul {
    padding-bottom: 10pt;
  }
}
</style>

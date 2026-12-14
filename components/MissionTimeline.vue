<template>
  <div v-reveal class="gantt-box" :aria-label="$t('aria.timeline')">
    <div class="gantt">
      <div></div>
      <div class="g-axis">
        <span v-for="year in years" :key="year">{{ year }}</span>
      </div>
      <template v-for="(mission, row) in rows">
        <div
          :key="mission.id + '-label'"
          class="g-label"
          :class="{ dimmed: !matches(mission) }"
        >
          {{ $t('missions.' + mission.id + '.client') }}
        </div>
        <div :key="mission.id + '-track'" class="g-track">
          <button
            v-for="(segment, index) in mission.segments"
            :key="mission.id + '-segment-' + index"
            type="button"
            class="g-bar"
            :class="{ dimmed: !matches(mission) }"
            :style="barStyle(segment, mission, row)"
            :aria-label="$t('missions.' + mission.id + '.client') + ', ' + segmentLabel(segment)"
            @click="$emit('select', mission.id)"
          ></button>
          <span class="g-now" :style="{ left: nowPosition + '%' }"></span>
        </div>
      </template>
    </div>
  </div>
</template>

<script>
import { groupColor, missionMatches, missions, TIMELINE_MONTHS, TIMELINE_START_YEAR, TIMELINE_YEARS } from '@/data/cv';
import { segmentLabel } from '@/utils/missions';

const monthIndex = date => {
  const [year, month] = date.split('-').map(Number);
  return (year - TIMELINE_START_YEAR) * 12 + month - 1;
};

const currentMonthIndex = () => {
  const now = new Date();
  return (now.getFullYear() - TIMELINE_START_YEAR) * 12 + now.getMonth();
};

export default {
  name: 'MissionTimeline',
  props: {
    activeFilter: { type: String, required: true }
  },
  data() {
    // Oldest mission at the top, matching the chronological reading order.
    return { years: TIMELINE_YEARS, rows: missions.slice().reverse() };
  },
  computed: {
    nowPosition() {
      const progress = (currentMonthIndex() + new Date().getDate() / 31) / TIMELINE_MONTHS * 100;
      return Math.max(0, Math.min(100, progress));
    }
  },
  methods: {
    matches(mission) {
      return missionMatches(mission, this.activeFilter);
    },
    segmentLabel(segment) {
      return segmentLabel(segment, this.$t('missionsSection.present'));
    },
    barStyle(segment, mission, row) {
      const start = monthIndex(segment.start);
      // An open-ended segment runs up to the end of the current month.
      const end = segment.end ? monthIndex(segment.end) + 1 : Math.min(TIMELINE_MONTHS, currentMonthIndex() + 1);
      return {
        left: (start / TIMELINE_MONTHS * 100) + '%',
        width: Math.max(1.2, (end - start) / TIMELINE_MONTHS * 100) + '%',
        backgroundColor: groupColor(mission.group),
        '--row': row
      };
    }
  }
};
</script>

<style lang="scss">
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

@keyframes cv-bar {
  from {
    transform: scaleX(0);
  }
}

.cv-page .g-bar {
  transform-origin: left center;
}

.cv-page .gantt-box:not([data-in]) .g-bar {
  transform: scaleX(0);
}

.cv-page .gantt-box[data-in] .g-bar {
  animation: cv-bar .8s cubic-bezier(.2, .7, .2, 1) backwards;
  animation-delay: calc(var(--row, 0) * 70ms + 250ms);
}

.cv-page .gantt-box[data-in] .g-now {
  animation: cv-fade .6s ease 1.2s backwards;
}

@media (prefers-reduced-motion: reduce) {
  .cv-page .gantt-box:not([data-in]) .g-bar {
    transform: none;
  }
}
</style>

<template>
  <section id="missions">
    <div class="wrap">
      <SectionHead
        :eyebrow="$t('missionsSection.eyebrow')"
        :title="$t('missionsSection.title')"
        :lead="$t('missionsSection.lead')"
      />

      <div v-reveal class="filters" role="group" :aria-label="$t('aria.filter')">
        <button
          type="button"
          class="chip"
          :aria-pressed="activeFilter === 'all'"
          @click="$emit('filter', 'all')"
        >
          {{ $t('missionsSection.all') }} <span class="chip-count">{{ missions.length }}</span>
        </button>
        <button
          v-for="tag in tags"
          :key="tag.id"
          type="button"
          class="chip"
          :aria-pressed="activeFilter === tag.id"
          @click="$emit('filter', tag.id)"
        >
          <i class="dot" :style="{ backgroundColor: groupColor(tag.group) }"></i>
          {{ $t('tags.' + tag.id) }}
          <span class="chip-count">{{ tagCount(tag.id) }}</span>
        </button>
      </div>
      <div v-reveal class="legend" :aria-label="$t('aria.categories')">
        <span v-for="group in groups" :key="group.id">
          <i class="dot" :style="{ backgroundColor: group.color }"></i>{{ $t('groups.' + group.id) }}
        </span>
      </div>

      <MissionTimeline :active-filter="activeFilter" @select="showMission" />

      <transition-group
        v-if="visibleMissions.length"
        v-reveal.stagger
        name="cv-list"
        tag="div"
        class="missions"
      >
        <MissionCard
          v-for="mission in visibleMissions"
          :key="mission.id"
          :mission="mission"
          :open="openIds.includes(mission.id)"
          :flashing="flashingId === mission.id"
          @toggle="toggle"
        />
      </transition-group>
      <div v-else class="empty">{{ $t('missionsSection.empty') }}</div>

      <EarlierExperience />
    </div>
  </section>
</template>

<script>
import EarlierExperience from '@/components/EarlierExperience';
import MissionCard from '@/components/MissionCard';
import MissionTimeline from '@/components/MissionTimeline';
import SectionHead from '@/components/SectionHead';
import { groupColor, groups, missionMatches, missions, tagCount, tags } from '@/data/cv';

const FLASH_DURATION = 1200;

export default {
  name: 'MissionsSection',
  components: { EarlierExperience, MissionCard, MissionTimeline, SectionHead },
  props: {
    activeFilter: { type: String, required: true }
  },
  data() {
    return {
      groups,
      tags,
      missions,
      openIds: ['utility'],
      flashingId: null
    };
  },
  computed: {
    visibleMissions() {
      return missions.filter(mission => missionMatches(mission, this.activeFilter));
    }
  },
  beforeDestroy() {
    window.clearTimeout(this.flashTimer);
  },
  methods: {
    groupColor,
    tagCount,
    toggle(id) {
      this.openIds = this.openIds.includes(id) ? this.openIds.filter(openId => openId !== id) : [...this.openIds, id];
    },
    // Opens a mission, clearing the filter first if it would hide it, then scrolls to it and flashes its border.
    showMission(id) {
      const mission = missions.find(item => item.id === id);
      if (!mission) return;
      if (!missionMatches(mission, this.activeFilter)) this.$emit('filter', 'all');
      if (!this.openIds.includes(id)) this.openIds = [...this.openIds, id];
      this.$nextTick(() => {
        const element = document.getElementById('m-' + id);
        if (!element) return;
        element.scrollIntoView({ behavior: 'smooth', block: 'center' });
        this.flashingId = id;
        window.clearTimeout(this.flashTimer);
        this.flashTimer = window.setTimeout(() => {
          this.flashingId = null;
        }, FLASH_DURATION);
      });
    }
  }
};
</script>

<style lang="scss">
.cv-page .filters {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: 24px;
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

.cv-page .missions {
  display: grid;
  gap: 10px;
}

.cv-page .empty {
  padding: 28px;
  border: 1px dashed var(--line-strong);
  border-radius: 14px;
  color: var(--muted);
  text-align: center;
}

.cv-page .missions {
  position: relative;
}

.cv-page .cv-list-move {
  transition: transform .45s cubic-bezier(.2, .7, .2, 1);
}

.cv-page .cv-list-leave-active {
  position: absolute;
  right: 0;
  left: 0;
  transition: opacity .2s ease;
}

.cv-page .cv-list-leave-to {
  opacity: 0;
}
</style>

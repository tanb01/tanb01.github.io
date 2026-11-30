<template>
  <div class="cv-app">
    <div class="cv-page">
      <SiteNav />
      <HeroSection />
      <main>
        <ProfileSection />
        <FocusSection />
        <MissionsSection :active-filter="activeFilter" @filter="setFilter" />
        <SkillsSection :active-filter="activeFilter" @toggle="toggleSkill" />
        <EducationSection />
        <ContactSection />
      </main>
      <SiteFooter />
    </div>
    <ScrollTopButton />
  </div>
</template>

<script>
import ContactSection from '@/components/ContactSection';
import EducationSection from '@/components/EducationSection';
import FocusSection from '@/components/FocusSection';
import HeroSection from '@/components/HeroSection';
import MissionsSection from '@/components/MissionsSection';
import ProfileSection from '@/components/ProfileSection';
import ScrollTopButton from '@/components/ScrollTopButton';
import SiteFooter from '@/components/SiteFooter';
import SiteNav from '@/components/SiteNav';
import SkillsSection from '@/components/SkillsSection';

export default {
  name: 'IndexPage',
  components: {
    ContactSection,
    EducationSection,
    FocusSection,
    HeroSection,
    MissionsSection,
    ProfileSection,
    ScrollTopButton,
    SiteFooter,
    SiteNav,
    SkillsSection
  },
  layout: false,
  data() {
    // 'all' or a skill tag id; shared by the missions list, the timeline and the skills chips.
    return { activeFilter: 'all' };
  },
  head() {
    return {
      htmlAttrs: { lang: this.$i18n.locale },
      meta: [
        { hid: 'description', name: 'description', content: this.$t('meta.description') },
        { hid: 'og:description', property: 'og:description', content: this.$t('meta.description') }
      ]
    };
  },
  methods: {
    setFilter(filter) {
      this.activeFilter = filter;
    },
    // Clicking the active skill again clears the filter; otherwise jump to the filtered missions.
    toggleSkill(tagId) {
      this.activeFilter = this.activeFilter === tagId ? 'all' : tagId;
      if (this.activeFilter !== 'all') {
        this.$nextTick(() => document.getElementById('missions').scrollIntoView({ behavior: 'smooth' }));
      }
    }
  }
};
</script>

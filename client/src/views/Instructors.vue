<template>
  <div>
    <PageHeader title="Instructors" />
   
    <TeamSection/>
     <AboutSection />
  </div>
</template>

<script setup>
import PageHeader from '../components/common/PageHeader.vue';
import AboutSection from '../components/sections/AboutSection.vue';
import TeamSection from '../components/sections/TeamSection.vue';
</script>
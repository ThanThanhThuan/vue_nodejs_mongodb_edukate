<template>
  <div>
    <PageHeader title="Features" />
   
    <FeatureSection />
     <AboutSection />
  </div>
</template>

<script setup>
import PageHeader from '../components/common/PageHeader.vue';
import AboutSection from '../components/sections/AboutSection.vue';
import FeatureSection from '../components/sections/FeatureSection.vue';
</script>
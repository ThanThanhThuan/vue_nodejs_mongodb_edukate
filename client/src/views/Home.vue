<template>
  <div>
    <!-- Hero Header -->
    <div class="jumbotron jumbotron-fluid position-relative overlay-bottom" style="margin-bottom: 90px;">
        <div class="container text-center my-5 py-5">
            <h1 class="text-white mt-4 mb-4">Learn From Home</h1>
            <h1 class="text-white display-1 mb-5">Education Courses</h1>
            <div class="mx-auto mb-5" style="width: 100%; max-width: 600px;">
                <div class="input-group">
                    <input v-model="keyword" class="form-control border-light" style="padding: 30px 25px;" placeholder="Keyword">
                    <div class="input-group-append">
                        <button @click="$router.push({name: 'Courses', query: {keyword}})" class="btn btn-secondary px-4 px-lg-5">Search</button>
                    </div>
                </div>
            </div>
        </div>
    </div>

    <!-- Sections -->
    <AboutSection />
    <FeatureSection />
    <!-- Mini Course List (Static for Home, or fetch 6 items) -->
    <div class="container-fluid px-0 py-5">
        <div class="row mx-0 justify-content-center pt-5">
            <div class="col-lg-6">
                <div class="section-title text-center position-relative mb-4">
                    <h6 class="d-inline-block position-relative text-secondary text-uppercase pb-2">Our Courses</h6>
                    <h1 class="display-4">Checkout New Releases</h1>
                </div>
            </div>
        </div>
        <!-- We link to Courses page for full list -->
        <div class="text-center">
             <router-link to="/courses" class="btn btn-primary py-3 px-5">View All Courses</router-link>
        </div>
    </div>
    <SignUpSection />
    <TeamSection />
    <TestimonialSection />
    <ContactSection />
  </div>
</template>

<script setup>
import { ref } from 'vue';
import AboutSection from '../components/sections/AboutSection.vue';
import FeatureSection from '../components/sections/FeatureSection.vue';
import TeamSection from '../components/sections/TeamSection.vue';
import TestimonialSection from '../components/sections/TestimonialSection.vue';
import ContactSection from '../components/sections/ContactSection.vue';
import SignUpSection from '../components/sections/SignUpSection.vue';

const keyword = ref('');
</script>
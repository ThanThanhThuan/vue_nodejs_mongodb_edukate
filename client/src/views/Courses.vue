<template>
  <div>
    <PageHeader title="Courses" />
    <div class="container-fluid py-5">
        <div class="container py-5">
            <div class="row mx-0 justify-content-center">
                <div class="col-lg-8">
                    <div class="section-title text-center position-relative mb-5">
                        <h6 class="d-inline-block position-relative text-secondary text-uppercase pb-2">Our Courses</h6>
                        <h1 class="display-4">Checkout New Releases</h1>
                    </div>
                </div>
            </div>
            <!-- Search Bar in Page -->
            <div class="row mb-5 justify-content-center">
                <div class="col-md-6">
                     <div class="input-group">
                        <input v-model="localKeyword" @keyup.enter="search" type="text" class="form-control" placeholder="Search Courses...">
                        <div class="input-group-append">
                            <button @click="search" class="btn btn-primary">Search</button>
                        </div>
                    </div>
                </div>
            </div>
            
            <div class="row">
                <div v-for="course in courses" :key="course._id" class="col-lg-4 col-md-6 pb-4">
                    <!-- Link to Detail Page -->
                    <router-link :to="{name: 'CourseDetail', params: {id: course._id}}" class="courses-list-item position-relative d-block overflow-hidden mb-2">
                        <img class="img-fluid" :src="course.image" alt="">
                        <div class="courses-text">
                            <h4 class="text-center text-white px-3">{{ course.title }}</h4>
                            <div class="border-top w-100 mt-3">
                                <div class="d-flex justify-content-between p-4">
                                    <span class="text-white"><i class="fa fa-user mr-2"></i>{{ course.instructor }}</span>
                                    <span class="text-white"><i class="fa fa-star mr-2"></i>{{ course.rating }} <small>({{ course.students }})</small></span>
                                </div>
                            </div>
                        </div>
                    </router-link>
                </div>
            </div>
        </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import { useRoute } from 'vue-router';
import axios from 'axios';
import PageHeader from '../components/common/PageHeader.vue';

const courses = ref([]);
const localKeyword = ref('');
const route = useRoute();

const search = async () => {
  try {
    const res = await axios.get('http://localhost:5000/api/courses', {
      params: { keyword: localKeyword.value }
    });
    courses.value = res.data;
  } catch(e) { console.error(e); }
};

onMounted(() => {
    if(route.query.keyword) localKeyword.value = route.query.keyword;
    search();
});
</script>
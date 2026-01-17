<template>
  <div>
    <PageHeader title="Course Detail" />
    <div class="container-fluid py-5" v-if="course">
        <div class="container py-5">
            <div class="row">
                <div class="col-lg-8">
                    <div class="mb-5">
                        <div class="section-title position-relative mb-5">
                            <h6 class="d-inline-block position-relative text-secondary text-uppercase pb-2">Course Detail</h6>
                            <h1 class="display-4">{{ course.title }}</h1>
                        </div>
                        <img class="img-fluid rounded w-100 mb-4" :src="course.image" alt="Image">
                        <p>Tempor erat elitr at rebum at at clita aliquyam consetetur...</p>
                    </div>
                </div>
                <div class="col-lg-4 mt-5 mt-lg-0">
                    <div class="bg-primary mb-5 py-3">
                        <h3 class="text-white py-3 px-4 m-0">Course Features</h3>
                        <div class="d-flex justify-content-between border-bottom px-4">
                            <h6 class="text-white my-3">Instructor</h6>
                            <h6 class="text-white my-3">{{ course.instructor }}</h6>
                        </div>
                        <div class="d-flex justify-content-between border-bottom px-4">
                            <h6 class="text-white my-3">Rating</h6>
                            <h6 class="text-white my-3">{{ course.rating }} <small>({{ course.students }})</small></h6>
                        </div>
                        <h5 class="text-white py-3 px-4 m-0">Course Price: ${{ course.price }}</h5>
                        <div class="py-3 px-4">
                            <a class="btn btn-block btn-secondary py-3 px-5" href="">Enroll Now</a>
                        </div>
                    </div>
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

const course = ref(null);
const route = useRoute();

onMounted(async () => {
    try {
        const res = await axios.get(`http://localhost:5000/api/courses/${route.params.id}`);
        course.value = res.data;
    } catch(e) { console.error(e); }
});
</script>
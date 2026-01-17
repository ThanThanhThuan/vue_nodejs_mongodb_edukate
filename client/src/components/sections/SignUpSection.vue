<template>
  <div class="container-fluid px-0 py-5">
      <div class="row justify-content-center bg-image mx-0 mb-5">
          <div class="col-lg-6 py-5">
              <div class="bg-white p-5 my-5">
                  <h1 class="text-center mb-4">30% Off For New Students</h1>
                  
                  <form @submit.prevent="submitForm">
                      <div class="form-row">
                          <div class="col-sm-6">
                              <div class="form-group">
                                  <input v-model="formData.name" type="text" class="form-control bg-light border-0" placeholder="Your Name" style="padding: 30px 20px;" required>
                              </div>
                          </div>
                          <div class="col-sm-6">
                              <div class="form-group">
                                  <input v-model="formData.email" type="email" class="form-control bg-light border-0" placeholder="Your Email" style="padding: 30px 20px;" required>
                              </div>
                          </div>
                      </div>
                      <div class="form-row">
                          <div class="col-sm-6">
                              <div class="form-group">
                                  <select v-model="formData.courseId" class="custom-select bg-light border-0 px-3" style="height: 60px;" required>
                                      <option value="" disabled selected>Select A Course</option>
                                      <!-- Dynamic Options from DB -->
                                      <option v-for="course in courses" :key="course._id" :value="course.title">
                                          {{ course.title }}
                                      </option>
                                  </select>
                              </div>
                          </div>
                          <div class="col-sm-6">
                              <button class="btn btn-primary btn-block" type="submit" style="height: 60px;" :disabled="loading">
                                  {{ loading ? 'Signing Up...' : 'Sign Up Now' }}
                              </button>
                          </div>
                      </div>
                  </form>

                  <!-- Status Messages -->
                  <div v-if="message" :class="['alert mt-3', success ? 'alert-success' : 'alert-danger']">
                      {{ message }}
                  </div>

              </div>
          </div>
      </div>
  </div>
</template>

<script setup>
import { ref, onMounted, reactive } from 'vue';
import axios from 'axios';

const courses = ref([]);
const loading = ref(false);
const message = ref('');
const success = ref(false);

const formData = reactive({
  name: '',
  email: '',
  courseId: '' // We will store the Course Title here for simplicity
});

// 1. Fetch Courses to populate the dropdown
const fetchCourses = async () => {
  try {
      const res = await axios.get('http://localhost:5000/api/courses');
      courses.value = res.data;
  } catch (error) {
      console.error("Failed to load courses for dropdown", error);
  }
};

// 2. Handle Form Submission
const submitForm = async () => {
  loading.value = true;
  message.value = '';
  
  try {
      await axios.post('http://localhost:5000/api/signup', formData);
      success.value = true;
      message.value = "Registration successful! We will contact you soon.";
      
      // Reset form
      formData.name = '';
      formData.email = '';
      formData.courseId = '';
  } catch (error) {
      success.value = false;
      message.value = error.response?.data?.message || "Something went wrong.";
  } finally {
      loading.value = false;
  }
};

onMounted(() => {
  fetchCourses();
});
</script>
import { createRouter, createWebHistory } from 'vue-router'
import Home from './views/Home.vue'
import About from './views/About.vue'
import Courses from './views/Courses.vue'
import CourseDetail from './views/CourseDetail.vue'
import Contact from './views/Contact.vue'
import Features from './views/Features.vue'
import Instructors from './views/Instructors.vue'
import Testimonial from './views/Testimonial.vue'

const routes = [
    { path: '/', name: 'Home', component: Home },
    { path: '/about', name: 'About', component: About },
    { path: '/courses', name: 'Courses', component: Courses },
    { path: '/course/:id', name: 'CourseDetail', component: CourseDetail },
    { path: '/contact', name: 'Contact', component: Contact },
    { path: '/features', name: 'Features', component: Features },
    { path: '/instructors', name: 'Instructors', component: Instructors },
    { path: '/testimonials', name: 'Testimonials', component: Testimonial },
]

const router = createRouter({
    history: createWebHistory(),
    routes,
    scrollBehavior(to, from, savedPosition) {
        return { top: 0 }
    }
})

export default router
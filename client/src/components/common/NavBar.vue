<template>
    <div class="container-fluid p-0">
        <nav class="navbar navbar-expand-lg bg-white navbar-light py-3 py-lg-0 px-lg-5">
            <router-link to="/" class="navbar-brand ml-lg-3">
                <h1 class="m-0 text-uppercase text-primary"><i class="fa fa-book-reader mr-3"></i>Edukate- THAN THANH THUAN</h1>
            </router-link>
            <button type="button" class="navbar-toggler" data-toggle="collapse" data-target="#navbarCollapse">
                <span class="navbar-toggler-icon"></span>
            </button>
            <div class="collapse navbar-collapse justify-content-between px-lg-3" id="navbarCollapse">
                <div class="navbar-nav mx-auto py-0">
                    <router-link to="/" class="nav-item nav-link" active-class="active">Home</router-link>
                    <router-link to="/about" class="nav-item nav-link" active-class="active">About</router-link>
                    <router-link to="/courses" class="nav-item nav-link" active-class="active">Courses</router-link>
                    <div class="nav-item dropdown">
                        <a href="#" class="nav-link dropdown-toggle" data-toggle="dropdown">Pages</a>
                        <div class="dropdown-menu m-0">
                            <router-link to="/features" class="dropdown-item">Our Features</router-link>
                            <router-link to="/instructors" class="dropdown-item">Instructors</router-link>
                            <router-link to="/testimonials" class="dropdown-item">Testimonial</router-link>
                        </div>
                    </div>
                    <router-link to="/contact" class="nav-item nav-link" active-class="active">Contact</router-link>
                </div>
                <a href="" class="btn btn-primary py-2 px-4 d-none d-lg-block">Join Us</a>
            </div>
        </nav>
    </div>
</template>
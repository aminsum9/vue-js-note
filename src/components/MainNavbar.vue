<template>
  <nav class="navbar navbar-expand-lg navbar-light bg-light">
    <div class="container-fluid">
      <a class="navbar-brand" href="#">Vue Js Note</a>
      <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
        <span class="navbar-toggler-icon"></span>
      </button>
      <div class="collapse navbar-collapse" id="navbarSupportedContent">
        <ul class="navbar-nav me-auto mb-2 mb-lg-0">
          <li class="nav-item">
            <router-link class="nav-link active" to="/" title="Home" >Home</router-link>
          </li>
          <li class="nav-item dropdown">
            <router-link class="nav-link active" aria-current="page" to="/about" title="About" >About</router-link>
          </li>
        </ul>
        <div v-show="isRouteHome" >
          <div class="d-flex"  >
            <input class="form-control me-2" type="search" placeholder="Search" aria-label="Search" v-model="keyword" >
            <router-link class="btn btn-outline-success" type="button" :to="{path:  '/' + keyword}" >Search</router-link>
          </div>
        </div>
      </div>
    </div>
  </nav>
</template>

<script>
  export default {
    name: "MainNavbar",
    data(){
      return {
        submitUrl: "/:keyword",
        keyword: ""
      }
    },
    methods: {
      onSubmit: function(){
        // location.href = "/home-search/" + this.keyword;
        this.$router.push(`/${this.keyword}`);
      }
    },
    props: {
      isRouteHome: {
        type: Boolean,
        default: false
      }
    }
  };
</script>
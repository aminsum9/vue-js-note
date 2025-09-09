<template>
  <MainNavbar :isRouteHome="{ isRouteHome }" />
  <div class="home">
    <router-link
      class="align-self-start btn btn-success mt-3 ms-2 d-flex flex-row align-items-center"
      style="width: 120px"
      type="button"
      to="/add-note"
    >
      <font-awesome-icon icon="fas fa-plus" />
      <p class="mb-0 ms-1">Add Note</p>
    </router-link>
    <!--  -->
    <div class="container mt-4 row ms-2">
      <div class="col-4 p-1" v-for="item in filteredDatas != null && filteredDatas != [] ? filteredDatas : datas" v-bind:key="item">
        <div class="card">
          <div class="card-body">
            <h5 class="card-title">{{ item.title }}</h5>
            <p class="card-text">
              {{ item.content.slice(0, 50) + " ..." }}
            </p>
            <router-link
              class="btn btn-success mt-3 d-flex align-items-center justify-content-center align-self-end"
              style="width: 100px"
              type="button"
              :to="{ path: '/detail/' + item.id }"
            >
              <p class="mb-0">Buka</p>
            </router-link>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import MainNavbar from "@/components/MainNavbar.vue";
import { computed, watch, ref } from "vue";
import { useRoute } from "vue-router";

export default {
  name: "HomeView",
  components: {
    MainNavbar,
  },
  data() {
    return {
      datas: [],
    };
  },
  setup() {
    const route = useRoute();

    const filteredDatas = ref('');

    // Untuk membaca keyword dari route saat komponen pertama kali mounted
    var keyword = route.params.keyword;

    // Watch perubahan keyword agar reaktif
    watch(
      () => route.params.keyword,
      (newKeyword) => {
        var storageDatas = localStorage.getItem("datas");

        if (storageDatas && route.params.keyword) {
          var newDatas = JSON.parse(storageDatas).filter(e => {
            return e.title.indexOf(newKeyword) > 0;
          });
          filteredDatas.value = newDatas;
        } else if(storageDatas){
          filteredDatas.value = JSON.parse(storageDatas);
        }
      }
    );

    var currentPath = computed(() => route.path);
    var currentName = computed(() => route.name);
    var isRouteHome = currentName.value == "home";

    return {
      filteredDatas,
      currentPath,
      currentName,
      isRouteHome,
      keyword,
    };
  },
  methods: {
    getData: () => {
      var storageDatas = localStorage.getItem("datas");
      if (storageDatas) {
        var datas = JSON.parse(storageDatas);

        return datas;
      } else {
        return [];
      }
    },
  },
  mounted() {
    var storageDatas = this.getData();
    this.datas = storageDatas;
  },
};
</script>

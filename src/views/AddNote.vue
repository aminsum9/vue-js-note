<template>
  <MainNavbar />
  <div class="container align-items-start justify-content-start">
    <div class="mb-3 mt-4 d-flex row align-items-start justify-content-start">
      <label for="title" class="form-label align-self-start">Title</label>
      <input class="form-control" id="new-note" name="title" v-model="title" />
      <label for="new-note" class="form-label align-self-start mt-2"
        >Content</label
      >
      <textarea
        class="form-control"
        id="new-note"
        name="content"
        v-model="content"
      ></textarea>
    </div>
    <button type="button" @click="() => addNewNote()" class="btn btn-success">
      Simpan
    </button>
  </div>
</template>

<script>
import MainNavbar from "@/components/MainNavbar.vue";
import { v4 as uuidv4 } from "uuid";

export default {
  name: "AddNote",
  components: {
    MainNavbar,
  },
  data() {
    return {
      title: "",
      content: "",
    };
  },
  methods: {
    addNewNote: function () {
      if (this.title && this.content) {
        var data = {
          id: uuidv4(),
          title: this.title,
          content: this.content,
        };

        var datas = localStorage.getItem("datas");

        var newDatas = [];

        if (datas) {
          newDatas = [data, ...JSON.parse(datas)];
        } else {
          newDatas = [data];
        }

        localStorage.setItem("datas", JSON.stringify(newDatas));

        window.location = "/";
      }
    },
  },
};
</script>
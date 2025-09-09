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
    <div class="d-flex flex-row align-items-center justify-content-center">
      <button
        type="button"
        @click="() => updateNewNote()"
        class="btn btn-success"
      >
        Ubah
      </button>
      <button
        type="button"
        @click="() => handleToggleModal()"
        class="btn btn-danger ms-2"
      >
        Hapus
      </button>
    </div>
  </div>
  <ModalConfirm :showModal="showModal" @closeModal="handleCloseModal">
    <template v-slot:title>Hapus Catatan</template>
    <p>Apakah anda yakin ingin menghapus catatan ini?</p>
  </ModalConfirm>
</template>

<script>
import MainNavbar from "@/components/MainNavbar.vue";
import ModalConfirm from "@/components/ModalConfirm.vue";
import { useRoute } from "vue-router";
import { ref } from "vue";

export default {
  name: "DetailNote",
  components: {
    MainNavbar,
    ModalConfirm,
  },
  data() {
    return {
      data: {},
      id: "",
      title: "",
      content: "",
    };
  },
  methods: {
    updateNewNote: function () {
      var dataStorage = localStorage.getItem("datas");

      var dataNewNotes = JSON.parse(dataStorage).filter((e) => {
        return e.id != this.$route.params.id;
      });

      var newNote = {
        id: this.id,
        title: this.title,
        content: this.content,
      };

      localStorage.setItem("datas", JSON.stringify([newNote, ...dataNewNotes]));

      location.href = "/";
    },
    deleteNote: function () {
      var dataStorage = localStorage.getItem("datas");

      var dataNewNotes = JSON.parse(dataStorage).filter((e) => {
        return e.id != this.$route.params.id;
      });

      localStorage.setItem("datas", JSON.stringify(dataNewNotes));

      location.href = "/";
    },
  },
  mounted() {
    var dataStorage = localStorage.getItem("datas");

    var dataNote = JSON.parse(dataStorage).find((e) => {
      return e.id == this.$route.params.id;
    });

    this.data = dataNote;
    this.id = dataNote.id;
    this.title = dataNote.title;
    this.content = dataNote.content;
  },
  setup() {
    const showModal = ref(false);
    const route = useRoute();

    let products = JSON.parse(localStorage.getItem("products"));

    const handleDeleteNote = () => {
      var dataStorage = localStorage.getItem("datas");

      var dataNewNotes = JSON.parse(dataStorage).filter((e) => {
        return e.id != route.params.id;
      });

      localStorage.setItem("datas", JSON.stringify(dataNewNotes));

      location.href = "/";
    }

    const handleCloseModal = (n) => {
      showModal.value = false;
      if (n) {
        handleDeleteNote();
      }
    };

    const handleToggleModal = () => {
      showModal.value = !showModal.value;
    };

    return {
      handleDeleteNote,
      handleCloseModal,
      handleToggleModal,
      showModal,
      products,
    };
  },
};
</script>

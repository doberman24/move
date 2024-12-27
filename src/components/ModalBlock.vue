<template>
  <div class="modal">
    <section class="main-copy-modal" @click.self="$emit('closeMainModal')">
      <loading v-if="typeModal === 'load' || load"/>
      <copy-start 
        v-show="typeModal === 'copy'" 
        :copyData="copyData" 
        @closeModal="closeModal"
        @closeCopyStartModal="$emit('closeCurrentModal')"
        @loading="loading"
        @getFileSites="getFileSites"
        @showMoveProccess="showMoveProccess = true"
        @deployModal="{isDeploy = false; deployData = []; endDeploy = false}"
      />
      <copy-run 
        v-if="showMoveProccess"
        @closeRun="closeModal"
        :fSites="fSites"
        :readyCopyData="readyCopyData"
        @closeRunModal="showMoveProccess = false"
        @showQuestModal="questModal = true"
      />
      <question-modal 
        v-show="questModal"
        @closeModal="closeModal"
        :readyCopyData="readyCopyData"
        @showMoveProccess="showMoveProccess = true"
        @deployModal="isDeploy = true"
        @deployData="getDeplyData"
      />
    </section>
  </div>
</template>

<script>
import Loading from '@/components/modals/Loading';
import CopyStart from '@/components/modals/CopyStart';
import CopyRun from '@/components/modals/CopyRun';
import QuestionModal from '@/components/modals/QuestionModal.vue';
export default {
  components: {
    Loading,
    CopyStart,
    CopyRun,
    QuestionModal
  },
  props: {
    copyData: Object,
    typeModal: String,
  },
  data() {
    return {
      isDeploy: false,
      deployData: [],
      endDeploy: false,
      load: false,
      fSites: '',
      readyCopyData: {},
      showMoveProccess: false,
      questModal: false,
    }
  },
  methods: {
    closeModal() {
      this.$emit('closeMainModal');
    },

    loading(isLoad) {
      this.load = isLoad;
    },

    getFileSites(fSiteData, reqCopyData) {
      this.fSites = fSiteData;
      this.readyCopyData = reqCopyData;
    },

    getDeplyData(data) {
      this.endDeploy = false
      if (data !== 'end-transmission') {
        this.deployData = [...this.deployData, data];
      } else this.endDeploy = true;
    },

  },
}
</script>

<style scoped>
.modal {
  top: 0;
  display: flex;
  position: fixed;
  height: 100vh;
  width: 100vw;
  background-color: rgba(49, 49, 49, 0.6);
  z-index: 1;
}

.main-copy-modal {
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  font-family: "Comfortaa", sans-serif;
  align-items: center;
  color: #535886;
  width: 100%;
}
</style>

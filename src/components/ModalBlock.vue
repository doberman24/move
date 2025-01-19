<template>
  <div class="modal">
    <section class="main-copy-modal" @click.self="closeAllModal">
      <loading v-if="typeModal === 'load' || load"/>
      <copy-start 
        v-show="typeModal === 'copy'" 
        :copyData="copyData" 
        @closeModal="closeModal"
        @closeCopyStartModal="$emit('closeCurrentModal')"
        @loading="loading"
        @getFileSites="getFileSites"
        @showMoveProccess="showMoveProccess = true"
      />
      <move-start 
        v-show="typeModal === 'move'" 
        :moveData="moveData" 
        @closeModal="closeModal"
        @closeCopyStartModal="closeMoveStartModal"
      />
      <copy-run 
        v-if="showMoveProccess"
        @closeRun="closeModal"
        :fSites="fSites"
        :isCreateFileSites="isCreateFileSites"
        @createFileSites="isCreateFileSites = false"
        :readyCopyData="readyCopyData"
        :isDeployProcess="isDeployProcess"
        :isMoveProcess="isMoveProcess"
        @closeRunModal="showMoveProccess = false"
        @showQuestModal="showQuestModal"
        @getDeployData="getDeployData"
      />
      <question-modal 
        v-if="questModal"
        @closeModal="closeModal"
        :readyCopyData="readyCopyData"
        @closeQuestModal="closeQuestModal"
        :getDataForDeploy="getDataForDeploy"
        @retryGetData="getDeployData"
      />
    </section>
  </div>
</template>

<script>
import Loading from '@/components/modals/Loading';
import CopyStart from '@/components/modals/CopyStart';
import CopyRun from '@/components/modals/CopyRun';
import QuestionModal from '@/components/modals/QuestionModal.vue';
import MoveStart from '@/components/modals/MoveStart.vue';
export default {
  components: {
    Loading,
    CopyStart,
    CopyRun,
    QuestionModal,
    MoveStart
  },
  props: {
    copyData: Object,
    moveData: Object,
    typeModal: String,
  },
  data() {
    return {
      isDeployProcess: false,
      isCreateFileSites: true,
      isMoveProcess: false,
      load: false,
      fSites: '',
      readyCopyData: {},
      showMoveProccess: false,
      questModal: false,
      getDataForDeploy: [],
    }
  },
  methods: {
    closeModal() {
      this.$emit('closeMainModal');
    },

    closeAllModal() {
      if (this.typeModal !== 'load' && !this.load)
        this.$emit('closeMainModal');
    },

    loading(isLoad) {
      this.load = isLoad;
    },

    getFileSites(fSiteData, reqCopyData) {
      this.fSites = fSiteData;
      this.readyCopyData = reqCopyData;
    },

    closeQuestModal() {
      this.questModal = false; 
      this.isDeployProcess = true; 
      this.showMoveProccess = true;
      this.isCreateFileSites = false;
    },
    showQuestModal(data) {
      this.questModal = true;
      this.getDataForDeploy = data;
    },
    closeMoveStartModal(data) {
      this.$emit('closeCurrentModal');
      this.isMoveProcess = true; 
      this.showMoveProccess = true;
      this.isCreateFileSites = false;
      this.readyCopyData = data;
    },

    getDeployData() {
      this.questModal = false;
      this.load = true;

      let resData = {
        login: this.readyCopyData.login,
      };
      let params = new URLSearchParams(resData).toString();
      fetch(`${process.env.VUE_APP_URL}/info`, {
          method: 'post',
          headers: {
            'Content-Type': 'application/x-www-form-urlencoded'
          },
          body: params
      })
      .then(response => response.json())
      .then(infoData => {
        this.load = false;
        this.questModal = true;
        this.getDataForDeploy = JSON.parse(infoData);
      })
      .catch(error => {
        this.load = false;
        console.log(error);
        this.$emit('closeMainModal');
      });

    }
  },
}
</script>

<style>

.test {
  color: red;
}

</style>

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

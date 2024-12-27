<template>
  <main>
    <!-- <loading v-show="isLoad"
    /> -->
    <!-- <copy-start-modal 
      v-show="showCopyStartModal"
      :showCopyStartModal="showCopyStartModal"
      :copyData="copyData"
      @closeCopyStartModal="showCopyStartModal = false"
      @showMoveProccess="showMoveProccess = true"
      @getFileSites="getFileSites"
      @loading="loading"
      @deployModal="{isDeploy = false; deployData = []; endDeploy = false}"
    /> -->
    <!-- <move-process 
      v-if="showMoveProccess"
      @closeMoveProccess="showMoveProccess = false"
      :fSites="fSites"
      :readyCopyData="readyCopyData"
      @showQuestModal="questModal = true"
      :isDeploy="isDeploy"
      :deployData="deployData"
      :endDeploy="endDeploy"
    />
    <question-modal 
      v-show="questModal"
      @closeQuestModal="questModal = false"
      :readyCopyData="readyCopyData"
      @showMoveProccess="showMoveProccess = true"
      @deployModal="isDeploy = true"
      @deployData="getDeplyData"
    /> -->
    <modal-block 
      v-if="modal"
      :typeModal="typeModal"
      
      @closeMainModal="{modal = false; typeModal = ''}"
      @closeCurrentModal="typeModal = ''"
      @showMainModal="modal = true"

      :showCopyStartModal="showCopyStartModal"
      :copyData="copyData"
      @loading="loading"
      :logins="logins"

    />
    <form 
      @submit.prevent  
      class="main-menu"
    >
      <input-block
        @sendDomain="getSendDomainOrig"
        @sendLogin="getInputLoginOrig"
        :domain="domains[0]"
      >
        Исходный сайт
      </input-block>

      <buttons-block 
        @check="chekDomain" 
        @copy="copySite"
        :domains="domains"
        :logins="logins"
        @error="errorHandling"
        @loading="loading"
      />
      
      <input-block
        @sendDomain="getSendDomainTarg"
        @sendLogin="getInputLoginTarg"
        :domain="(domains[1])"
      >
        Целевой сайт
      </input-block>
    </form>
    <section class="main-field">
      <h1 v-if="error">ОШИБКА</h1>
      <full-domain-block v-else 
        v-for="(value, key) in result"
        :key="key"
        :isRight="key"
        :descriptionBlock="value" 
        :error="error"
        :login="logins[key]"
      />
      <empty-block v-if="result.length === 1"/>
    </section>
  </main>
</template>

<script>
import ModalBlock from '@/components/ModalBlock';
import InputBlock from '@/components/InputBlock';
import ButtonsBlock from '@/components/ButtonsBlock';
import FullDomainBlock from '@/components/FullDomainBlock';
import EmptyBlock from '@/components/EmptyBlock';
import Loading from '@/components/modals/Loading';
import CopyStartModal from '@/components/modals/CopyStartModal';
import MoveProcess from '@/components/modals/MoveProcess';
import QuestionModal from '@/components/modals/QuestionModal.vue';
export default {
  components: {
    InputBlock, 
    ButtonsBlock, 
    FullDomainBlock, 
    Loading,
    EmptyBlock,
    CopyStartModal,
    MoveProcess,
    QuestionModal,
    ModalBlock,
  },
  data() {
    return {
      result: [],
      domains: [],
      logins: [],
      error: '',
      // isLoad: false,
      showCopyStartModal: false,
      typeModal: '',
      showMoveProccess: false,
      copyData: {},
      // fSites: '',
      // readyCopyData: {},
      // questModal: false,
      // isDeploy: false,
      // deployData: [],
      // endDeploy: false,

      modal: false,
    }
  },
  methods: {
    chekDomain(data) {
      this.result = [];
      this.error ='';
      this.result = data;
    },
    loading(isLoading) {
      // this.isLoad = isLoading;
      this.modal = isLoading;
      this.modal ? this.typeModal = 'load' : this.typeModal = '';
    },
    errorHandling(itemError) {
      this.error = itemError;
      console.log(this.error);
    },


    getSendDomainOrig(domain) {
      this.domains[0] = domain;
    },
    getInputLoginOrig(login) {
      this.logins[0] = login;
    },


    getSendDomainTarg(domain) {
      this.domains[1] = domain;
      if (domain.length === 0) this.domains.pop();
    },
    getInputLoginTarg(login) {
      this.logins[1] = login
    },

    copySite() {
      this.copyData['domain'] = this.domains[1];
      this.copyData['site'] = require('punycode').toASCII(this.domains[1]);
      this.copyData['php'] = this.result[0] && !this.result[0]['in-domain']['not-found'] ? this.result[0]['in-site']['php / cgi'][0] : '';
      this.copyData['cgii'] = this.result[0] && !this.result[0]['in-domain']['not-found'] ? this.result[0]['in-site']['php / cgi'][1] ? 'да' : 'нет' : '';
      this.copyData['login'] = this.logins[1];
      this.copyData['domain-orig'] = this.domains[0];
      this.copyData['cms'] = this.result[0] && !this.result[0]['in-domain']['not-found'] ? this.result[0]['in-site']['cms'][0] : '';
      this.showCopyStartModal = true;
      this.modal = true;
      this.typeModal = 'copy';

    },
    // getFileSites(fSiteData, reqCopyData) {
    //   this.fSites = fSiteData;
    //   this.readyCopyData = reqCopyData;
    // },

    // getDeplyData(data) {
    //   this.endDeploy = false
    //   if (data !== 'end-transmission') {
    //     this.deployData = [...this.deployData, data];
    //   } else this.endDeploy = true;
    // },
  }
}
</script>

<style scoped>
main {
  display: flex;
  flex-direction: column;
  align-items: center;
  margin-top: 25px;
  gap: 25px;
  margin-bottom: 100px;
}

.main-menu {
  font-family: "Comfortaa", sans-serif;
  width: 1200px;
  height: 200px;
  display: grid;
  grid-template-columns: 2fr 1fr 2fr;
  background-color: #f3f3f3;
  border-radius: 15px;
  align-items: center;
  color: #535886;
}

.main-field {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  grid-template-rows: min-content min-content;
  width: 1200px;
  gap: 20px;
}
</style>
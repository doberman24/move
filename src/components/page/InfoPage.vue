<template>
  <main>
    <modal-block 
      v-if="modal"
      :typeModal="typeModal"
      :copyData="copyData"
      :moveData="moveData"
      @closeMainModal="{modal = false; typeModal = ''}"
      @closeCurrentModal="typeModal = ''"
      @showMainModal="modal = true"
      @loading="loading"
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
        @move="moveSite"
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
export default {
  components: {
    InputBlock, 
    ButtonsBlock, 
    FullDomainBlock, 
    EmptyBlock,
    ModalBlock,
  },
  data() {
    return {
      result: [],
      domains: [],
      logins: [],
      error: '',
      showCopyStartModal: false,
      typeModal: '',
      copyData: {},
      moveData: {},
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
      // this.showCopyStartModal = true;
      this.modal = true;
      this.typeModal = 'copy';
    },

    moveSite() {
      console.log('Перенос');
      this.moveData['domain-orig'] = this.domains[0];
      this.moveData['domain-targ'] = this.domains[1];
      this.moveData['login-orig'] = this.logins[0];
      this.moveData['login-targ'] = this.logins[1];
      this.modal = true;
      this.typeModal = 'move';
    },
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
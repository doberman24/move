<template>
  <main>
    <loading 
      :isLoad="isLoad"
    />
    <form 
      @submit.prevent  
      class="main-menu"
    >
      <input-block
        @sendDomain="getSendDomainOrig"
        @sendLogin="getInputLoginOrig"
        :domain="domainOriginal"
        :isLogin="isOriginalLogin"
      >
        Исходный сайт
      </input-block>

      <buttons-block 
        @check="chekDomain" 
        @copy="copySite"
        :domainOriginal="domainOriginal"
        :domainTarget="domainTarget"
        @error="errorHandling"
        @loading="loading"
      />
      
      <input-block
        @sendDomain="getSendDomainTarg"
        @sendLogin="getInputLoginTarg"
        :domain="domainTarget"
        :isLogin="isTargetLogin"
      >
        Целевой сайт
      </input-block>
    </form>
    <section class="response">
      <h1 v-if="error">ОШИБКА</h1>
      <response-block v-else
        @checkLogin="onCheckLogin"
        v-for="(value, key) in result"
        :key="value.id"
        :nameBlock="key"
        :info="value" 
        :loginOriginal="loginOriginal"
        :loginTarget="loginTarget"
      />
    </section>
  </main>
</template>

<script>
//ddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddd
import InputBlock from '@/components/InputBlock';
import ButtonsBlock from '@/components/ButtonsBlock';
import ResponseBlock from '@/components/ResponseBlock';
import Loading from '@/components/ui/Loading';
export default {
  components: {InputBlock, ButtonsBlock, ResponseBlock, Loading},
  data() {
    return {
      result: {},
      domainOriginal: '',
      domainTarget: '',
      loginOriginal: '',
      loginTarget: '',
      error: '',
      isOriginalLogin: false,
      isTargetLogin: false,
      isLoad: false,
    }
  },
  methods: {
    chekDomain(item) {
      this.error ='';
      this.isOriginalLogin = false;
      this.isTargetLogin = false;
      this.result = item;
    },

    loading(isLoading) {
      this.isLoad = isLoading;
    },
    
    errorHandling(itemError) {
      this.error = itemError;
      console.log(this.error);
    },

    copySite(item) {
      console.log(item);
      this.isLoad = true;
      const loading = setTimeout(() => {this.isLoad = false;}, 2000);
    },

    getSendDomainOrig(domain) {
      this.domainOriginal = domain;
    },
    getInputLoginOrig(login) {
      this.loginOriginal = login;
      this.isOriginalLogin = false;
    },

    getSendDomainTarg(domain) {
      this.domainTarget = domain;
    },
    getInputLoginTarg(login) {
      this.loginTarget = login;
      this.isTargetLogin = false;
    },

    onCheckLogin(login) {
      if (this.loginOriginal === login) this.isOriginalLogin = true;
      if (this.loginTarget === login) this.isTargetLogin = true;
    }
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

.response {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  grid-template-rows: min-content min-content;
  width: 1200px;
  gap: 20px;
}
</style>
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
        :domain="domains[0]"
      >
        Исходный сайт
      </input-block>

      <buttons-block 
        @check="chekDomain" 
        @copy="copySite"
        :domains="domains"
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
      <div class="empty-block" v-if="result.length === 1">
        <div class="empty-title">
          <div class="empty-caption">
            <div class="empty-head">-Пусто-</div>
            <div class="empty-body">Домен не указан</div>
          </div>
          <div class="empty-req">Введите название домена в поле ввода</div>
        </div>
      </div>
    </section>
  </main>
</template>

<script>
//test
import InputBlock from '@/components/InputBlock';
import ButtonsBlock from '@/components/ButtonsBlock';
import FullDomainBlock from '@/components/FullDomainBlock';
import Loading from '@/components/ui/Loading';
export default {
  components: {InputBlock, ButtonsBlock, FullDomainBlock, Loading},
  data() {
    return {
      result: [],
      domains: [],
      logins: [],
      error: '',
      isLoad: false,
      dataLength: 0
    }
  },
  methods: {
    chekDomain(data, len) {
      this.result = [];
      this.dataLength = 0;
      this.error ='';
      this.result = data;
      this.dataLength = len;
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
.empty-block {
  border: 1px solid #cacaca;
  border-radius: 15px;
  height: 100%;
}
.empty-title {
  display: flex;
  flex-direction: column;
  justify-content: space-around;
  align-items: center;
  font-family: 'Wix Madefor Display', sans-serif;
  font-size: 7rem;
  color: #bbbdd3;
  height: 100%;
  text-align: center;
  background-color: #e3e5f5;
  border-radius: 15px;
}
.empty-caption {
  display: flex;
  flex-direction: column;
  gap: 30px;
}
.empty-head {
  text-transform: uppercase;
  font-weight: 700;
  
}
.empty-body {
  font-size: 4rem;
}
.empty-req {
  width: 70%;
  font-size: 2rem;
  text-align: center;
  margin-top: 50px;
}
</style>
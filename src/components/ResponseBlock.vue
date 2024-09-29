<template>
  <div class="response-block">
    <h4 v-if="isDomain()">Информация о домене</h4>
    <h4 v-else>Информация о сайте</h4>
    <ul class="info">
      <li v-html="formatDomainInfo()" class="not-found" v-if="typeof domainInfo === 'string'" />
      <response-element v-else
        v-for="(value, key) in domainInfo"
        :key="key"
        :title="key"
        :description="value"
        :isDomain="isDomain()"
        :isLoginOriginal="isLoginOriginal()"
        :isLoginTarget="isLoginTarget()"
        :cms="cmsYes()"
      />
    </ul>
  </div>
</template>

<script>
import ResponseElement from '@/components/ui/ResponseElement'
export default {
  components: {ResponseElement},
  props: {
    info: Object | String,
    nameBlock: String,
    loginOriginal: String,
    loginTarget: String,
  },
  data() {
    return {
      domainInfo: this.info,
      currentBlock: this.nameBlock, 
    }
  },
  methods: {
    isDomain() {
      if (this.domainInfo['домен']) return true;
      return false;
    },
    isLoginOriginal() {
      if(this.currentBlock === 'in-domain' && this.loginOriginal === this.domainInfo['логин'][0]) {
        this.$emit('checkLogin', this.domainInfo['логин'][0]);
        return true;
      }
      return false;
    },
    isLoginTarget() {
      if(this.currentBlock === 'out-domain' && this.loginTarget === this.domainInfo['логин'][0]) {
        this.$emit('checkLogin', this.domainInfo['логин'][0]);
        return true;
      }
      return false;
    },
    cmsYes() {
      if((this.currentBlock === 'in-site' || this.currentBlock === 'out-site') && this.domainInfo['cms'][0]) {
        return true;
      }
      return false;
    },
    formatDomainInfo() {
      let notDomain = this.domainInfo;
      let domain = notDomain.slice(notDomain.indexOf('site_user') + 10, notDomain.indexOf('not') - 1);
      let notFound = notDomain.slice(notDomain.indexOf('not'),);
      notDomain = notDomain.replace(domain, `<br><strong style="text-transform: uppercase; white-space: nowrap">${domain}</strong>`);
      notDomain = notDomain.replace(notFound, `<b style="white-space: nowrap">${notFound}</b>`);
      return `<div">${notDomain}</div>`
    }
  },
  
}
</script>

<style scoped>
.response-block {
  font-family: 'Wix Madefor Display', sans-serif;
  border: 1px solid #cacaca;
  border-radius: 15px;
  color: #535886;
  height: fit-content;
  overflow: hidden;
}

.info {
  list-style-type: none;
  padding: 0 20px;
  margin: 0;
}

h4 {
  margin: 0;
  padding: 10px 30px;
  border-bottom: 1px solid #cacaca;
  font-size: 1.7rem;
  font-weight: 400;
  background-color: #e3e5f5;
  border-top-left-radius: 15px;
  border-top-right-radius: 15px;
}

.not-found {
  font-family: "Play", sans-serif;
  display: flex;
  padding: 50px 0 50px 0;
  align-items: center;
  font-size: 2rem;
  color: red;
}

</style>
<template>
  <section class="copy-start">
    <h2>Формирование файла <b>"sites"</b></h2>
    <form @submit.prevent class="info-copy-modal">
      <fieldset class="input-info-copy">
        <label v-for="(value, key, count) in data" 
          :key="count"
          :class="`label-${key}`"
        >
          {{ 
            key === 'domain' ? 'Целевой домен' : '' || 
            key === 'site' ? 'Целевой сайт' : '' ||
            key === 'php' ? 'Версия PHP' : '' ||
            key === 'cgii' ? 'CGI включено? Да/Нет' : '' ||
            key === 'login' ? 'Аккаунт' : '' ||
            key === 'domain-orig' ? 'Исходный домен' : ''
          }}
          <input-element
            :class="key" 
            :domain="value"
            v-model="data[key]"
            :disabled="key === 'domain-orig'"
            />
        </label>
      </fieldset>
      <fieldset class="button-copy">
        <button-element :disabled="!checkFillingFields()"
          @click="continueCopy"
        >
          Продолжить
        </button-element>
        <button-element
          @click="$emit('closeModal')"
        >
          Отмена
        </button-element>
      </fieldset>
    </form>
  </section>
</template>
    
<script>
import InputElement from '@/components/ui/InputElement.vue';
import ButtonElement from '@/components/ui/ButtonElement';
export default {
  components: {InputElement, ButtonElement},
  props: {
    copyData: Object,
  },
  data() {
    return {
      data: this.copyData,
    }
  },
  methods: {
    continueCopy() {
      this.$emit('closeCopyStartModal');
      let isLoad = true;
      this.$emit('loading', isLoad);

      let resData = {
        domain: this.data.domain,
        site: this.data.site,
        php: this.data.php,
        cgi: this.data.cgii === 'да' ? 1 : 0,
        site: this.data.site,
        login: this.data.login,
      };
      let params = new URLSearchParams(resData).toString();
      fetch(`${process.env.VUE_APP_URL}/fsites`, {
          method: 'post',
          headers: {
            'Content-Type': 'application/x-www-form-urlencoded'
          },
          body: params
      })
      .then(response => response.json())
      .then(fSiteData => {
        isLoad = false;
        this.$emit('loading', isLoad);
        this.$emit('showMoveProccess');
        this.$emit('deployModal');
        this.$emit('getFileSites', fSiteData, this.data);
      })
      .catch(error => {
        this.$emit('error', error);
        isLoad = false;
        this.$emit('loading', isLoad);
      });
    },

    checkFillingFields() {
      return Object.values(this.data).slice(0, -1).every(item => item);
    },
  },
}
</script>
  
<style scoped>
.copy-start {
  padding: 50px;
  border-radius: 15px;
  background-color: #f3f3f3;
}

label {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 20px;
  font-size: 1.2rem;
  padding-top: 10px;
  padding-bottom: 10px;
}
.domain,
.domain-orig,
.site,
.login {
  max-width: 250px;
}
.cgii,
.php {
  max-width: 100px;
}

.label-login {
  border-top: 1px solid #cacaca;
  padding-top: 20px;
}
.label-cgii {
  padding-bottom: 20px;
}
.label-cms {
  display: none;
}

.button-copy {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  margin-top: 40px;
}

h2 {
  margin-top: 0;
  margin-bottom: 40px;
  text-transform: uppercase;
}
h2 b {
  text-transform: lowercase;
}
</style>
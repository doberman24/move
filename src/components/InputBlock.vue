<template>
  <fieldset class="input-data">
  <h2><slot></slot></h2>
    <fieldset class="block-input">
      <label>
        <input-element
          placeholder="Введите домен"
          @sendRequest="getSendDomain"
          :domain="domain"
        />
      </label>
      <label class="login">
        <input-element 
          placeholder="Введите аккуант"
          @sendRequest="getInputLogin"
          :isLogin="isLogin"
        />
      </label>
    </fieldset>
  </fieldset>
</template>

<script>
import InputElement from '@/components/ui/InputElement.vue';
export default {
  components: {InputElement},
  props: {
    domain: String,
    isLogin: Boolean,
  },
  methods: {
    getSendDomain(domain) {
      this.$emit('sendDomain', domain);
    },
    getInputLogin(login) {
      this.$emit('sendLogin', login);
    }
  }
}
</script>

<style scoped>
fieldset {
  display: flex;
  flex-direction: column;
  align-items: center;
}

.block-input {
  padding: 0 20px 0 20px;
  box-sizing: border-box;
  width: 100%;
}

h2 {
  text-transform: uppercase;
}

label {
  width: 100%;
  margin: 5px;
}

.login {
  z-index: 2;
}
</style>
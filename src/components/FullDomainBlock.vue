<template>
<div :class="{'response-right': isRight === '1', 'response-left': isRight === '0'}">
  <h1 v-if="error">ОШИБКА</h1>
  <response-block v-else
    v-for="(value, key) in descriptionBlock"
    :key="value.id"
    :nameBlock="key"
    :info="value" 
    :login="login"
  />
</div>
</template>

<script>
  import ResponseBlock from '@/components/ResponseBlock';
  export default {
    components: {ResponseBlock},
    props: {
      descriptionBlock: Object,
      error: String,
      isRight: String,
      login: String,
    },
    data() {
      return {
      }
    },
    methods: {
    },
  }
</script>
  
  <style scoped>
.response-left {
  display: grid;
  grid-column: 1 / 2;
  width: 590px;
  gap: 20px;
  height: fit-content;
}
.response-right {
  display: grid;
  grid-column: 2 / 3;
  width: 590px;
  gap: 20px;
  height: fit-content;
}
</style>
<template>
<div :class="{'response-right': isRight === '1', 'response-left': isRight === '0'}">
  <loading 
    :loadModalDomain="loadDomain"
  />
  <response-block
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
  import Loading from '@/components/ui/Loading';
  export default {
    components: {ResponseBlock, Loading},
    props: {
      descriptionBlock: Object,
      isRight: String,
      login: String,
    },
    data() {
      return {
        loadDomain: false,
      }
    }
  }
</script>
  
  <style scoped>
.response-left {
  position: relative;
  display: grid;
  grid-column: 1 / 2;
  width: 590px;
  gap: 20px;
  height: fit-content;
}
.response-right {
  position: relative;
  display: grid;
  grid-column: 2 / 3;
  width: 590px;
  gap: 20px;
  height: fit-content;
}
</style>
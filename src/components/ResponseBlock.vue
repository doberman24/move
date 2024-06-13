<template>
  <div class="response-block">
    <h4 v-if="isDomain()">Информация о домене</h4>
    <h4 v-else>Информация о сайте</h4>
    <ul class="info">
      <response-element 
        v-for="(value, key) in domainInfo"
        :key="key"
        :title="key"
        :description="value"
        :isDomain="isDomain()"
      />
    </ul>
  </div>
</template>

<script>
import ResponseElement from '@/components/ui/ResponseElement'
export default {
  components: {ResponseElement},
  props: {
    info: Object,
  },
  data() {
    return {
      domainInfo: this.info,
    }
  },
  computed: {

  },
  methods: {
    getData() {
      // console.log(this.isDomain());
    },
    isDomain() {
      if (this.domainInfo['домен']) return true;
      else return false;
    }
  },
  mounted() {
    this.getData();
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


</style>
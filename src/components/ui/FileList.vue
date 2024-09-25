<template>
  <li class="file">
    <span class="title">{{ title }}:</span>
    <span class="file-list" :class="{'cms': cmsYes()}">
      <ul>
        <li 
          v-for="(item, count) in fileList"
          :key="count"
          :class="{'public-html': item === 'public_html'}"
        >
          {{ item }}
        </li>
      </ul>
    </span>
  </li>
</template>
  
<script>
export default {
  props: {
    title: String,
    fileList: Array,
    cms: Boolean,
  },
  methods: {
    cmsYes() {
      if (this.title === 'Внутри' && this.cms) return true;
      return false;
    }
  },
}
</script>
  
<style scoped>
ul {
  list-style-type: none;
  padding: 0;
}

.title {
  text-transform: uppercase;
}

.file-list {
  color: #a98cbd;
}

.cms {
  color: #00af00;
  font-weight: bold;
}
.public-html {
  color: #00af00;
}
</style>
<template>
  <li class="file">
    <span class="title">{{ title }}:</span>
    <span class="file-list">
      <ul>
        <li 
          v-for="(item, count) in fileList"
          :key="count"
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
  }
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

</style>
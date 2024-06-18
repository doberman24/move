<template>
  <li class="single" :class="{'domain': isDomain, 'site': !isDomain}">
    <span class="title">{{ title }}:</span>
    <span class="description" :class="{'files-description': title === 'структура'}">
      <ul v-if="description.length > 0">
        <li 
          v-for="(item, count) in description"
          :key="count"
        >
          {{ title !== 'структура' ? item : '' }}
          <ul class="files"
            v-if="title === 'структура'">
            <file-list 
              v-for="(value, key) in item"
              :key="key"
              :title="key"
              :fileList="value"
            />
          </ul>
        </li>
      </ul>
      <span v-else>Нет</span>
    </span>
  </li>
</template>

<script>
import FileList from '@/components/ui/FileList';
export default {
  components: {FileList},
  props: {
    title: String,
    description: Array,
    isDomain: Boolean,
    info: Object | String,
  }
}
</script>

<style scoped>
.single  {
  border-bottom: 1px solid #cacaca;
  padding: 15px 3px 10px 3px;
  display: flex;
}

.single:last-child {
  border: none;
}

.domain {
  font-size: 1.2rem;
}

.title {
  display: inline-block;
  text-transform: uppercase;
  width: 200px;
  color: #8c91bd;
}

.description ul {
  max-width: 390px;
  list-style-type: none;
  padding: 0;
}
.description li {
  padding-bottom: 5px;
  white-space: nowrap;
  overflow: auto;
}

.description {
  width: 100%;
}

.files-description > ul {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 10px;  
  white-space: nowrap;
  text-overflow: ellipsis;
}
.files-description > ul > li {
  overflow: hidden;
}
</style>
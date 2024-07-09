<template>
  <li class="single" 
    :class="{
      'domain': isDomain, 
      'site': !isDomain, 
      'normal-highlight': (isLoginOriginal || isLoginTarget) && title === 'логин' || blockList(),
    }"
  >
    <div v-if="
      (isLoginOriginal || isLoginTarget) && title === 'логин' ||
      siteNotLink() ||
      blockList()" 
      
      :class="{
        'correct-data-border': (isLoginOriginal || isLoginTarget) && title === 'логин',
        'incorrect-data-border': siteNotLink() || blockList()
      }"
    ></div>
    <span class="title">{{ title }}:</span>
    <span 
      class="description" 
      :class="{
        'files-description': title === 'структура',
        'no-beget-records': begetRecord(),
        'incorrect-data': siteNotLink(),
        'normal-highlight': title === 'домен',
        'block-list': blockList(),
      }"
    >
      <ul v-if="description.length > 0"
        :class="{'config-db': title === 'php / cgi',}"
      >
        <li 
          v-for="(item, count) in description"
          :key="count"
          :class="{ 'color-highlight': item === 'Есть'}"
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
      <span :class="{
          'no-data': title !== 'блок-лист',
        }" 
        v-else
      >Нет</span>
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
    isLoginOriginal: Boolean,
    isLoginTarget: Boolean,
  },
  methods: {
    begetRecord() {
      if (this.description[0] && this.title === 'ns-записи' && !this.description.join(',').includes('beget')) return true;
      return false;
    },
    siteNotLink() {
      if (this.description[0] && this.description[0] === 'not linked') return true;
      return false;
    },
    blockList() {
      if (this.description[0] && this.description[0] === 'В черном списке') return true;
      return false;
    }
  },
}
</script>

<style scoped>
.single  {
  position: relative;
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

.config-db {
  display: flex;
}

/* Выделение правильных параметров */
.correct-data-border,
.incorrect-data-border {
  z-index: -1;
  position: absolute;
  top: 6px;
  left: -13px;
  width: 105%;
  height: calc(100% - 12px);
  box-sizing: border-box;
  border-radius: 15px;
}

.correct-data-border {
  border: 5px solid #66dd66;
  background-color: #eaffea;
}
.normal-highlight {
  font-weight: 700;
}

.incorrect-data-border {
  border: 5px solid #dd6666;
  background-color: #ffeaea;
}
.incorrect-data {
  text-transform: uppercase;
  font-weight: 700;
}

.block-list {
  font-weight: 700;
  color: #b60000;
}

.color-highlight {
  color: #00af00;
}

.no-beget-records {
  color: #a70909;
}

.no-data {
  color: red;
}

</style>
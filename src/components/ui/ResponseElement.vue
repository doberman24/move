<template>
  <li class="single">
      <span class="title">Домен:</span>
      <span class="description">
        <ul>
          <li>lixit.ru</li>
        </ul>
      </span>
    </li>
</template>

<script>
export default {
    
}
</script>

<style scoped>
.single {
  border-bottom: 1px solid #cacaca;
  padding: 15px 3px 10px 3px;
  display: flex;
}

.single:last-child {
  border: none;
}

.title {
  display: inline-block;
  text-transform: uppercase;
  width: 150px;
  font-size: 1.2rem;
  color: #8c91bd;
}

.description {
  font-size: 1.2rem;
}

.description ul {
  list-style-type: none;
  padding: 0;
}
.description li {
  padding-bottom: 5px;
}
</style>
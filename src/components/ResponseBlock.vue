<template>
  <div class="response-block">
    <h4>Информация о домене</h4>
    <ul class="info">
      <response-element />
      <response-element />
      <response-element />
      <response-element />
      <response-element />
      <response-element />
      <!-- <li class="single">
        <span class="title">Домен:</span>
        <span class="description">
          <ul>
            <li>lixit.ru</li>
          </ul>
        </span>
      </li>
      <li class="single">
        <span class="title">Логин:</span>
        <span class="description">
          <ul>
            <li>doberman24</li>
          </ul>
        </span>
      </li>
      <li class="single">
        <span class="title">А-запись:</span>
        <span class="description">
          <ul>
            <li>168.041.202.198</li>
          </ul>
        </span>
      </li>
      <li class="single">
        <span class="title">NS-записи:</span>
        <span class="description">
          <ul>
            <li>ns1.beget.com.</li>
            <li>ns1.beget.pro.</li>
            <li>ns2.beget.com.</li>
            <li>ns2.beget.pro.</li>
          </ul>
        </span>
      </li>
      <li class="single">
        <span class="title">SSL:</span>
        <span class="description">
          <ul>
            <li>Есть</li>
          </ul>
        </span>
      </li>
      <li class="single">
        <span class="title">Блок-лист:</span>
        <span class="description">
          <ul>
            <li>Нет</li>
          </ul>
        </span>
      </li> -->
    </ul>
  </div>
</template>

<script>
import ResponseElement from '@/components/ui/ResponseElement'
export default {
  components: {ResponseElement}
}
</script>

<style scoped>
.response-block {
  font-family: 'Wix Madefor Display', sans-serif;
  border: 1px solid #cacaca;
  border-radius: 15px;
  color: #535886;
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

/* .single {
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
} */

</style>
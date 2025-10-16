<template>
  <div class="page-two">
    <h2>Page Two</h2>
    <p>This is Page Two.</p>
  <router-link to="/page-one">Go to Page One</router-link>
  <span> | </span>
  <router-link to="/">Back</router-link>
  </div>
</template>

<script>
export default {
  name: 'PageTwo'
}
</script>

<style scoped>
.page-two { padding: 20px; }
</style>

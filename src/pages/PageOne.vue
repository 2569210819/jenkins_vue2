<template>
  <div class="page-one">
    <h2>Page One</h2>
    <p>This is Page One.</p>
  <router-link to="/page-two">Go to Page Two</router-link>
  <span> | </span>
  <router-link to="/">Back</router-link>
  </div>
</template>

<script>
export default {
  name: 'PageOne'
}
</script>

<style scoped>
.page-one { padding: 20px; }
</style>

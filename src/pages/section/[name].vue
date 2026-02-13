<template>
  <div class="user-name">
    <h1>This is a section page for {{ name }}</h1>
  </div>
</template>

<style>
@media (min-width: 1024px) {
  .about {
    min-height: 100vh;
    display: flex;
    align-items: center;
  }
}
</style>

<script setup>
import { computed } from "vue";
import { useRoute } from "vue-router";

const route = useRoute();

const name = computed(() => route.params.name);
</script>

<style>
@media (min-width: 1024px) {
  .user-name {
    min-height: 100vh;
    display: flex;
    align-items: center;
  }
}
</style>

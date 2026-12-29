<script>
export default {
  name: 'Spacer',
};
</script>

<template>
  <div class="spacer-container">
    <div class="spacer up"></div>
    <div class="spacer down"></div>
  </div>
</template>

<style scoped>
.spacer-container {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
}

.spacer {
  width: 90%;
  height: 1px;
  background-color: #dee7e7;
}
</style>

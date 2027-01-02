<script>
export default {
  name: 'Spacer',
};
</script>

<template>
  <div class="spacer_container">
    <div class="spacer up"></div>
    <div class="spacer down"></div>
  </div>
</template>

<style scoped>
.spacer_container {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  height: 6px;
  width: 90%;
}

.spacer {
  width: 90%;
  height: 3px;
  background-color: #B7ADCF;
}

.spacer.up {
  border-top-left-radius: 50%;
  border-top-right-radius: 50%;
}

.spacer.down {
  border-bottom-left-radius: 50%;
  border-bottom-right-radius: 50%;
}
</style>

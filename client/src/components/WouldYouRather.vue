<script setup>
import { defineProps, defineEmits } from "vue"

const props = defineProps({
  answer1: String,
  answer2: String
})

const emit = defineEmits(["answer-selected"])

function choose(option) {
  emit("answer-selected", option)
}
</script>

<template>
  <div class="choices">
    <label>
      <input type="radio" name="wyr" @click="choose(props.answer1)" />
      {{ props.answer1 }}
    </label>

    <label style="margin-left: 25px;">
      <input type="radio" name="wyr" @click="choose(props.answer2)" />
      {{ props.answer2 }}
    </label>
  </div>
</template>

<style scoped>
.choices {
  font-size: 18px;
}
</style>

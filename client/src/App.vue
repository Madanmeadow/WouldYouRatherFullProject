<script setup>
import { ref, onMounted } from "vue"
import WouldYouRather from "./components/WouldYouRather.vue"
import { getWyrQuestion } from './services/wyrService'

// Hard-coded professor-style question:
const question = ref("Live in a house shaped like a triangle or a house shaped like a circle?")
const answer1 = ref("Triangle house")
const answer2 = ref("Circle house")

// For later labs (API fetch)
onMounted(async () => {
  // Example: when we want API
  // const data = await getWyrQuestion()
  // question.value = data.question
  // answer1.value = data.answer1
  // answer2.value = data.answer2
})

const userSelection = ref("")

function updateUserSelection(choice) {
  userSelection.value = `Thanks! You chose ${choice}`
}
</script>

<template>
  <div id="app">
    <h1>Hello! Would You Rather...</h1>

    <div class="card">
      <h2>Make your choice!</h2>

      <p class="question">{{ question }}</p>

      <WouldYouRather
        :answer1="answer1"
        :answer2="answer2"
        @answer-selected="updateUserSelection"
      />
    </div>

    <p class="result">{{ userSelection }}</p>
  </div>
</template>

<style scoped>
#app {
  background-color: #1defff;
  min-height: 100vh;
  text-align: center;
  padding-top: 80px;
}

.card {
  width: 700px;
  margin: 0 auto;
  background-color: #ff8fc0;
  padding: 40px;
  border-radius: 12px;
}

h1 {
  font-size: 50px;
  font-weight: 800;
  margin-bottom: 40px;
}

h2 {
  font-size: 26px;
  margin-bottom: 20px;
}

.question {
  margin-bottom: 25px;
  font-size: 18px;
}

.result {
  margin-top: 25px;
  font-size: 24px;
  font-weight: bold;
}
</style>

<script lang="ts" src="./HomePage.ts">


</script>

<template>
    <main class="flex-1 flex items-center justify-center py-6">
      <div class="text-center">
        <h1 class="text-4xl font-bold tracking-tighter sm:text-5xl">
          Bienvenido a nuestro sitio web
        </h1>
        <p class="mx-auto max-w-150 text-gray-500 md:text-xl">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit.
        </p>

        <p>Counter {{ counter }} </p>

        <button @click="counter++">+1</button>
      </div>
    </main>
</template>

<style scoped>

</style>
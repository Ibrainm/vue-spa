<script lang="ts" setup>

interface Props {
    id: number
}

const props = defineProps<Props>();

    console.log(props.id);
    
</script>

<template>
    <section class="flex flex-col">
        <h1 class="text-3xl font-bold">Pokemon <small class="text-blue-500">  #{{ id }} </small> </h1>
        <img 
            :src="`https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/dream-world/${id}.svg`" 
            alt="pokemon"
            class="w-50 h-50 mt-5"
        >
        <RouterLink 
            :to="{name: 'pokemon', params: {id: id + 1}}"
            class="bg-blue-500 text-white p-2 rounded mt-5 text-center hover:bg-blue-800"
        >
            Siguiente 
        </RouterLink>
    </section>

</template>

<style scoped>

</style>
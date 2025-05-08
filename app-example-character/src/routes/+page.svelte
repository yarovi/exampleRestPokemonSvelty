
<script lang="ts">
  import { onMount } from 'svelte';
  import { fetchBerries } from '$lib/api';

  let berries: {name: string; url: string }[] = [];
  let error = '';

   onMount(async () => {

    try{
        const data = await fetchBerries();
        berries = data.results;
    }catch(err){
        error = 'Error fetching data';
        console.error(err);
    }
   });

</script>

<h1>Pokemon Berries</h1>
{#if error}
    <p style="color:red">{error}</p>
{:else if berries.length === 0}
    <p>Loading...</p>
{:else}
    <ul>
        {#each berries as berry}
            <li><a href={`/berry/${encodeURIComponent(berry.name)}`}>{berry.name}</a></li>
        {/each}
    </ul>
{/if}
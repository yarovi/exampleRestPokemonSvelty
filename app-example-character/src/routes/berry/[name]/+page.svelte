<script lang="ts">
  export let data;
  const { berry, error } = data;
</script>

<h1>Berry Detail: {berry?.name}</h1>

{#if error}
  <p style="color:red">{error}</p>
{:else if !berry}
  <p>Loading...</p>
{:else}
  <ul>
    <li><strong>ID:</strong> {berry.id}</li>
    <li><strong>Growth time:</strong> {berry.growth_time}</li>
    <li><strong>Max harvest:</strong> {berry.max_harvest}</li>
    <li><strong>Size:</strong> {berry.size}</li>
    <li><strong>Smoothness:</strong> {berry.smoothness}</li>
  </ul>
{/if}

<a href="/">← Back to list</a>

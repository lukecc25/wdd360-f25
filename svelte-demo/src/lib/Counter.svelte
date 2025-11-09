<script lang="ts">
  import {counter} from './stores.svelte.js'
  const increment = () => {
    count += 1
  }
</script>

<button onclick={increment}>
  count is {counter}
</button>

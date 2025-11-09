<script>
    import {counter} from "./stores.svelte.js"

    const { increment, decrement } = counter;
    setInterval(increment, 1000);
    setTimeout(decrement, 5000);
        
</script>

<header>
    <h1>Svelte Demo App</h1>
        {counter.value}
</header>
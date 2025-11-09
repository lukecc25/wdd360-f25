<script>
	import Tag from "./TagList.svelte"
	let {post} = $props();

	
</script>


<h2>{post.title}</h2>
<div class="tags">
	{#each post.tags as tag}
		<button> {tag} </button>
	{/each}
</div>
<p>{post.body}</p>

<style>
		button {
		display: inline-block;
		margin-right: 0.4em;
		margin-bottom: 0.4em;
		background-color: cadetblue;
		padding: 0.3em 0.6em;
		border: 2px solid white;
		border-radius: 6px;
		font-size: 0.85em;
		font-weight: bold;
	}
	button:hover{
		background-color: green;
	}
</style>
<script lang="ts">
	let {tags = [], onclick}: {tags: string[], onclick: (tag: string) => void} = $props();
</script>

<div class="tag-list">
	{#each tags as tag}
		<button class="tag" onclick={() => onclick(tag)}>{tag}</button>
	{/each}
</div>

<style>
	.tag-list {
		display: flex;
		flex-wrap: wrap;
		gap: 0.5rem;
		margin: 1rem 0;
	}
	
	.tag {
		background-color: cadetblue;
		color: white;
		border: none;
		padding: 0.5rem 1rem;
		border-radius: 1rem;
		cursor: pointer;
		font-size: 0.9rem;
	}
	
	.tag:hover {
		background-color: #5f9ea0;
	}
</style>


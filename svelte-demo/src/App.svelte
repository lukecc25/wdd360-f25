<script lang="ts">
import { onMount } from "svelte";
import Post from "./lib/Post.svelte";
import TagList from "./lib/TagList.svelte";
import ProfileForm from "./lib/ProfileForm.svelte";

interface Post {
  id: number;
  title: string;
  body: string;
  tags: string[];
}

let name = $state('world');
let count = $state(0);
let posts = $state<Post[]>([]);
let filteredPosts = $state<Post[]>([]);
let distinctTags = $state<string[]>([]);

const url = 'https://dummyjson.com/posts/'

function getDistinctTags(tags: string): string[] {
  console.log(tags);
  const tagSet = new Set(tags.split(","));
  return Array.from(tagSet);
}

function filterPostsByTag(tag: string): void {
  filteredPosts = posts.filter(post => post.tags.includes(tag));
}

async function getPosts(url: string): Promise<any> {
	const res = await fetch(url);
	return await res.json();
}

async function init() {
  const data = await getPosts(url);
  posts = data.posts;
  const allTags = posts.map((post) => post.tags.join(",")).join(",");
  distinctTags = getDistinctTags(allTags);
  console.log(distinctTags);
}

onMount(init);
</script>
<header></header>
<main>
	<h1>Hello {name}!</h1>
	<TagList tags={distinctTags} onclick={filterPostsByTag} />

	<input bind:value={name} />
	<button onclick={() => count += 1}>
		clicks: {count}
	</button>
	<h2>Posts</h2>

	<ul>
		{#each (filteredPosts.length > 0 ? filteredPosts : posts) as post}
			<li>
				<Post {post}/>
			</li>
		{/each}
	</ul>
	
	<h2>Profile Form</h2>
	<ProfileForm />
	
</main>


<style>
	button {
		background-color: cadetblue;
	}
</style>
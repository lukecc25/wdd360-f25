<script lang="ts">
  import { API_BASE, getPlacePhotoAndDate } from './placesUtils';

  export let onSearchResults: ((results: any[]) => void) | undefined = undefined;

  let searchQuery = '';
  let loading = false;
  let error: string | null = null;

  async function handleSearch() {
    if (!searchQuery.trim()) {
      error = 'Please enter a search query';
      return;
    }

    loading = true;
    error = null;

    try {
      const response = await fetch(
        `${API_BASE}/places/autocomplete?q=${encodeURIComponent(searchQuery)}&per_page=18`
      );
      
      if (!response.ok) {
        throw new Error('Failed to fetch places');
      }

      const data = await response.json();
      if (data.results && data.results.length > 0) {
        const placesWithPhotos = await Promise.all(
          data.results.slice(0, 60).map(async (place: any) => {
            const { photoUrl, observationDate } = await getPlacePhotoAndDate(place.id);
            return {
              id: place.id,
              display_name: place.display_name,
              photo_url: photoUrl,
              observationDate: observationDate
            };
          })
        );
        if (onSearchResults) {
          onSearchResults(placesWithPhotos);
        }
      } else {
        if (onSearchResults) {
          onSearchResults([]);
        }
      }
    } catch (err: any) {
      error = err.message || 'An error occurred while searching';
      if (onSearchResults) {
        onSearchResults([]);
      }
    } finally {
      loading = false;
    }
  }

  function handleSubmit(e: Event) {
    e.preventDefault();
    handleSearch();
  }
</script>

<div class="places-search">
  <form on:submit={handleSubmit}>
    <div class="search-input-group">
      <input
        type="text"
        placeholder="Enter a place name, address, or location..."
        bind:value={searchQuery}
        disabled={loading}
        class="search-input"
      />
      <button type="submit" disabled={loading || !searchQuery.trim()}>
        {loading ? 'Searching...' : 'Search'}
      </button>
    </div>
  </form>
  <slot name="filter" />

  {#if error}
    <div class="error-message">{error}</div>
  {/if}

  {#if loading}
    <div class="loading">Searching for places...</div>
  {/if}

</div>

<style>
  .places-search {
    max-width: 1400px;
    margin: 0 auto;
    padding: 2rem;
  }

  .search-input-group {
    display: flex;
    gap: 0.5rem;
    margin-bottom: 1rem;
  }

  .search-input {
    flex: 1;
    padding: 0.75rem;
    border: 1px solid #558b2f;
    border-radius: 8px;
    background-color: #fff;
    color: #000;
  }

  .search-input:disabled {
    opacity: 0.6;
  }

  button {
    padding: 0.75rem 1.5rem;
    border: none;
    border-radius: 8px;
    background: #7cb342;
    color: #fff;
    cursor: pointer;
  }

  button:hover:not(:disabled) {
    background: #558b2f;
  }

  button:disabled {
    opacity: 0.6;
  }

  .error-message {
    padding: 1rem;
    background-color: rgba(255, 0, 0, 0.1);
    border: 1px solid rgba(255, 0, 0, 0.3);
    border-radius: 8px;
    color: #ff6b6b;
    margin-top: 1rem;
  }

  .loading {
    text-align: center;
    padding: 2rem;
    color: #333;
  }
</style>

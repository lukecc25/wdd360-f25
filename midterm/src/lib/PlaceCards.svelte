<script lang="ts">
  import { onMount } from 'svelte';
  import { API_BASE, getPlacePhotoAndDate } from './placesUtils';

  export let searchPlaces: any[] = [];
  export let filterStartDate: string = '';
  export let filterEndDate: string = '';
  
  let randomPlaces: any[] = [];
  let loading = false;

  async function loadPlaces() {
    if (loading) return;
    loading = true;

    try {
      const placeNames = ['California', 'New York', 'Texas', 'Florida', 'Arizona', 'Colorado', 'Oregon', 'Washington', 'Utah', 'Montana'];
      const shuffled = [...placeNames].sort(() => Math.random() - 0.5);
      
      for (const name of shuffled.slice(0, 18)) {
        try {
          const res = await fetch(`${API_BASE}/places/autocomplete?q=${encodeURIComponent(name)}&per_page=1`);
          if (res.ok) {
            const data = await res.json();
            if (data.results && data.results.length > 0) {
              const place = data.results[0];
              if (place.id && place.display_name && !randomPlaces.some((p: any) => p.id === place.id)) {
                const { photoUrl, observationDate } = await getPlacePhotoAndDate(place.id);
                randomPlaces = [...randomPlaces, {
                  id: place.id,
                  display_name: place.display_name,
                  photo_url: photoUrl,
                  observationDate: observationDate
                }];
              }
            }
          }
          await new Promise(resolve => setTimeout(resolve, 100));
        } catch (err) {
          console.error('Error loading place:', err);
        }
      }
    } catch (err) {
      console.error('Error loading places:', err);
    }
    
    loading = false;
  }

  function handleImageError(e: Event, text: string) {
    (e.currentTarget as HTMLImageElement).src = `https://via.placeholder.com/300x200/646cff/ffffff?text=${encodeURIComponent(text.substring(0, 15))}`;
  }

  let displayedPlaces: any[] = [];
  let currentPage = 1;
  const cardsPerPage = 9;

  function matchesDateFilter(obsDate: string | null): boolean {
    if (!filterStartDate && !filterEndDate) return true;
    if (!obsDate) return false;
    
    const date = new Date(obsDate);
    date.setHours(0, 0, 0, 0);
    
    const start = filterStartDate ? new Date(filterStartDate) : null;
    if (start) start.setHours(0, 0, 0, 0);
    
    const end = filterEndDate ? new Date(filterEndDate) : null;
    if (end) end.setHours(23, 59, 59, 999);
    
    const afterStart = !start || date >= start;
    const beforeEnd = !end || date <= end;
    
    return afterStart && beforeEnd;
  }

  $: {
    const sourcePlaces = searchPlaces.length > 0 ? searchPlaces : randomPlaces;
    const filtered = sourcePlaces.filter((place: any) => matchesDateFilter(place.observationDate));
    displayedPlaces = filtered;
    const calculatedTotalPages = Math.ceil(filtered.length / cardsPerPage);
    if (currentPage > calculatedTotalPages && calculatedTotalPages > 0) {
      currentPage = calculatedTotalPages;
    }
  }

  $: totalPages = Math.max(1, Math.ceil(displayedPlaces.length / cardsPerPage));
  $: paginatedPlaces = displayedPlaces.slice((currentPage - 1) * cardsPerPage, currentPage * cardsPerPage);

  function goToPage(page: number) {
    if (page >= 1 && page <= totalPages) {
      currentPage = page;
    }
  }

  onMount(() => {
    loadPlaces();
  });
</script>

<div class="cards-container">
  {#if displayedPlaces.length > 0}
    <div class="pagination-info">
      <button 
        class="page-indicator" 
        on:click={() => goToPage(currentPage - 1)}
        disabled={currentPage <= 1}
        type="button"
      >
        ←
      </button>
      <span class="page-text">{currentPage} of {totalPages || 1}</span>
      <button 
        class="page-indicator" 
        on:click={() => goToPage(currentPage + 1)}
        disabled={currentPage >= totalPages}
        type="button"
      >
        →
      </button>
    </div>
  {/if}
  <div class="places-grid">
    {#each paginatedPlaces as place (place.id)}
      <div class="place-card">
        <div class="place-image">
          {#if place.photo_url}
            <img
              src={place.photo_url}
              alt={place.display_name}
              class="place-card-image"
              on:error={(e) => handleImageError(e, place.display_name)}
            />
          {:else}
            <div class="place-card-image no-image">
              <span>No photo available</span>
            </div>
          {/if}
        </div>
        <div class="place-content">
          <h4>{place.display_name}</h4>
          {#if place.observationDate}
            <p class="place-date">{new Date(place.observationDate).toLocaleDateString()}</p>
          {/if}
        </div>
      </div>
    {/each}
  </div>
  {#if displayedPlaces.length === 0 && !loading}
    <div class="loading-cards">Loading places...</div>
  {/if}
</div>

<style>
  .cards-container {
    width: 100%;
    padding: 0;
  }

  .pagination-info {
    display: flex;
    justify-content: center;
    align-items: center;
    gap: 1rem;
    margin-bottom: 1rem;
    font-size: 1.1em;
  }

  .page-text {
    color: #000;
    font-weight: 500;
  }

  .page-indicator {
    cursor: pointer;
    color: #646cff;
    font-size: 1.2em;
    user-select: none;
    padding: 0.25rem 0.5rem;
    background: transparent;
    border: none;
  }

  .page-indicator:hover:not(:disabled) {
    color: #535bf2;
  }

  .page-indicator:disabled {
    opacity: 0.3;
    cursor: not-allowed;
  }

  .places-grid {
    display: flex;
    flex-direction: row;
    flex-wrap: wrap;
    gap: 1rem;
  }

  .place-card {
    background-color: #7cb342;
    border: 1px solid #558b2f;
    border-radius: 8px;
    overflow: hidden;
    width: 200px;
    height: 220px;
    flex-shrink: 0;
  }

  .place-image {
    width: 100%;
    height: 130px;
    overflow: hidden;
  }

  .place-card-image {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }

  .place-card-image.no-image {
    display: flex;
    align-items: center;
    justify-content: center;
    background-color: #f0f0f0;
    color: #666;
    font-size: 0.9em;
  }

  .place-content {
    padding: 1rem;
    display: flex;
    flex-direction: column;
    height: 90px;
    overflow: hidden;
  }

  .place-content h4 {
    margin: 0 0 0.5rem;
    color: #fff;
    font-size: 1.1em;
    overflow: hidden;
    text-overflow: ellipsis;
    display: -webkit-box;
    -webkit-line-clamp: 2;
    line-clamp: 2;
    -webkit-box-orient: vertical;
    line-height: 1.3;
    word-wrap: break-word;
  }

  .place-date {
    margin: 0;
    color: #fff;
    font-size: 0.85em;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .loading-cards {
    text-align: center;
    padding: 2rem;
    color: #333;
  }

  @media (max-width: 1024px) {
    .places-grid {
      flex-direction: column;
    }
  }
</style>

<script lang="ts">
  import PlacesSearch from './lib/PlacesSearch.svelte'
  import PlaceCards from './lib/PlaceCards.svelte'
  import PlacesFilter from './lib/PlacesFilter.svelte'

  let showFilterPanel = false;
  let filterStartDate = '';
  let filterEndDate = '';
  let searchResults: any[] = [];

  function toggleFilterPanel() {
    showFilterPanel = !showFilterPanel;
  }

  function clearFilter() {
    filterStartDate = '';
    filterEndDate = '';
  }

  function handleSearchResults(results: any[]) {
    searchResults = results;
  }
</script>

<header>
  <h1>Location Locator</h1>
</header>
<hr class="divider">
<main>
  
  <div class="main-layout">
    <div class="left-section">
      <PlacesSearch onSearchResults={handleSearchResults}>
        <PlacesFilter
          slot="filter"
          bind:showFilterPanel
          bind:filterStartDate
          bind:filterEndDate
          onToggleFilter={toggleFilterPanel}
          onClearFilter={clearFilter}
        />
      </PlacesSearch>
    </div>
    <div class="right-section">
      <PlaceCards 
        searchPlaces={searchResults}
        filterStartDate={filterStartDate}
        filterEndDate={filterEndDate}
      />
    </div>
  </div>
</main>

<style>
  header {
    background-color: #7cb342;
    padding: 1.5rem;
    margin-bottom: 2rem;
  }

  header h1 {
    color: #fff;
    text-align: center;
    margin: 0;
  }

  .divider {
    border: none;
    border-top: 4px solid #33691e;
    margin: 0;
    width: 100%;
  }

  main {
    width: 100%;
  }

  .main-layout {
    display: flex;
    flex-direction: row;
    gap: 4rem;
    align-items: flex-start;
  }

  .left-section {
    flex: 0 0 auto;
    min-width: 300px;
  }

  .right-section {
    flex: 1 1 auto;
  }

  @media (max-width: 1024px) {
    .main-layout {
      flex-direction: column;
    }
  }
</style>

<script lang="ts">
  export let showFilterPanel: boolean;
  export let filterStartDate: string;
  export let filterEndDate: string;
  export let onToggleFilter: () => void;
  export let onClearFilter: () => void;
  export let showButton: boolean = true;

  $: hasActiveFilter = filterStartDate || filterEndDate;
</script>

<div class="filter-wrapper">
  {#if showButton}
    <button
      class="filter-button"
      class:active={showFilterPanel}
      on:click={onToggleFilter}
      type="button"
    >
      <span>Filter</span>
      <svg class="filter-arrow" class:rotated={showFilterPanel} width="16" height="16" viewBox="0 0 16 16" fill="none">
        <path d="M4 6L8 10L12 6" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
      </svg>
    </button>
  {/if}

  {#if showFilterPanel}
    <div class="filter-panel">
      <h4>Filter by Observation Date</h4>
      <div class="filter-inputs">
        <div class="filter-input-group">
          <label for="start-date">Start Date:</label>
          <input
            id="start-date"
            type="date"
            bind:value={filterStartDate}
            class="date-input"
          />
        </div>
        <div class="filter-input-group">
          <label for="end-date">End Date:</label>
          <input
            id="end-date"
            type="date"
            bind:value={filterEndDate}
            class="date-input"
          />
        </div>
        <button class="clear-filter-btn" on:click={onClearFilter}>
          Clear Filter
        </button>
      </div>
      {#if hasActiveFilter}
        <div class="filter-active-indicator">
          Filter Active: 
          {filterStartDate || 'Any'} to {filterEndDate || 'Any'}
        </div>
      {/if}
    </div>
  {/if}
</div>

<style>
  .filter-wrapper {
    display: flex;
    flex-direction: column;
    align-items: center;
    margin-top: 1rem;
  }

  .filter-button {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    padding: 0.75rem 1.25rem;
    border: 1px solid #558b2f;
    border-radius: 8px;
    background-color: #7cb342;
    color: #fff;
    cursor: pointer;
  }

  .filter-button:hover {
    background-color: #558b2f;
  }

  .filter-button.active {
    background-color: #558b2f;
    color: #fff;
  }

  .filter-arrow.rotated {
    transform: rotate(180deg);
  }

  .filter-panel {
    background-color: #fff;
    border: 1px solid #558b2f;
    border-radius: 8px;
    padding: 1.5rem;
    margin-top: 0.5rem;
    color: #000;
    width: 100%;
    max-width: 400px;
  }

  .filter-inputs {
    display: flex;
    flex-direction: column;
    gap: 1rem;
  }

  .filter-input-group {
    display: flex;
    flex-direction: column;
    gap: 0.5rem;
  }

  .date-input {
    padding: 0.5rem;
    border: 1px solid #558b2f;
    border-radius: 6px;
    background-color: #fff;
    color: #000;
    min-width: 160px;
  }

  .filter-active-indicator {
    margin-top: 1rem;
    padding: 0.75rem;
    background-color: rgba(124, 179, 66, 0.1);
    border: 1px solid rgba(85, 139, 47, 0.3);
    border-radius: 6px;
    color: #000;
  }

  .clear-filter-btn {
    padding: 0.5rem 1rem;
    font-size: 0.9em;
    background-color: #7cb342;
    color: #fff;
    border: none;
    border-radius: 6px;
    cursor: pointer;
  }

  .clear-filter-btn:hover:not(:disabled) {
    background-color: #558b2f;
  }
</style>


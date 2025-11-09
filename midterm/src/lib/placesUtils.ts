export const API_BASE = import.meta.env.VITE_BASE_API_URL || import.meta.env.BASE_API_URL || 'https://api.inaturalist.org/v1';

export async function getPlacePhotoAndDate(placeId: number): Promise<{ photoUrl: string | null; observationDate: string | null }> {
  try {
    const res = await fetch(`${API_BASE}/observations?place_id=${placeId}&per_page=1&photos=true&order=desc&order_by=created_at`);
    if (res.ok) {
      const data = await res.json();
      if (data.results && data.results.length > 0) {
        const obs = data.results[0];
        const photoUrl = obs.photos && obs.photos.length > 0 && obs.photos[0].url
          ? obs.photos[0].url.replace(/square|thumb|small|large|original/, 'medium')
          : null;
        const observationDate = obs.observed_on || obs.created_at || null;
        return { photoUrl, observationDate };
      }
    }
  } catch (err) {
    console.error('Error loading photo:', err);
  }
  return { photoUrl: null, observationDate: null };
}


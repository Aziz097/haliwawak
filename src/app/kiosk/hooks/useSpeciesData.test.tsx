import { renderHook, waitFor } from '@testing-library/react';
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { useSpeciesData } from './useSpeciesData';

describe('useSpeciesData', () => {
  beforeEach(() => {
    vi.restoreAllMocks();
  });

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it('loads published species from /api/kiosk/species and replaces initial fallback', async () => {
    const mockFetch = vi.fn().mockResolvedValue({
      ok: true,
      json: async () => [
        {
          id: 99,
          commonName: 'Kupu Baru DB',
          scientificName: 'Graphium agamemnon',
          family: 'Papilionidae',
          iucnStatus: 'LC',
          primaryPhotoUrl: '/uploads/test.webp',
          galleryUrls: [],
        },
      ],
    });
    vi.stubGlobal('fetch', mockFetch);

    const { result } = renderHook(() => useSpeciesData());
    expect(result.current.species.length).toBeGreaterThan(0);

    await waitFor(() => expect(result.current.status).toBe('ready'));
    expect(result.current.usedFallback).toBe(false);
    expect(result.current.species[0].commonName).toBe('Kupu Baru DB');
  });

  it('falls back to curated static species with photos when API fails', async () => {
    vi.stubGlobal('fetch', vi.fn().mockRejectedValue(new Error('offline')));

    const { result } = renderHook(() => useSpeciesData());

    await waitFor(() => expect(result.current.status).toBe('error'));
    expect(result.current.usedFallback).toBe(true);
    expect(result.current.species.length).toBeGreaterThan(0);
    expect(result.current.species[0].topPhotoUrl).toBeTruthy();
  });
});

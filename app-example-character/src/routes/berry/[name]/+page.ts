// src/routes/berry/[name]/+page.ts
import { fetchBerryByName } from '$lib/api';
import type { PageLoad } from './$types';

export const load: PageLoad = async ({ params }) => {
  try {
    const berry = await fetchBerryByName(params.name);
    return { berry };
  } catch (error: any) {
    return {
      berry: null,
      error: error.message ?? 'Unknown error'
    };
  }
};

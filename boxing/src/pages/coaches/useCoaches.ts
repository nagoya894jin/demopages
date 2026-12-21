import { demoCoaches } from "./demoData";

export function useCoaches() {
  return { coaches: demoCoaches, loading: false, error: null as string | null };
}

export function useCoach(slug: string | undefined) {
  const coach = demoCoaches.find((c) => c.slug === slug) ?? null;
  return { coach, loading: false, error: null as string | null };
}

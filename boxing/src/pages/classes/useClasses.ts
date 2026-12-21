import { demoClasses } from "./demoData";

export function useClasses() {
  return { classes: demoClasses, loading: false, error: null as string | null };
}

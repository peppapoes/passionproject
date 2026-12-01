const base = import.meta.env.BASE_URL.replace(/\/$/, '');
/** Prefixes an internal path such as "/agenda/" with the base folder. */
export const url = (path: string) => base + path;

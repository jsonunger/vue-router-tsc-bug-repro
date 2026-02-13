export {};

declare module "vue-router" {
  interface RouteLocationNormalizedGeneric {
    params: Record<string, string>;
  }
}

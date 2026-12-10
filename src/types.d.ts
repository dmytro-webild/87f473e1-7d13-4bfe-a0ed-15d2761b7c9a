/* eslint-disable */
declare module "matter-js" {
  const Matter: any;
  export default Matter;
  export const Engine: any;
  export const Render: any;
  export const Runner: any;
  export const Bodies: any;
  export const Composite: any;
  export const Mouse: any;
  export const MouseConstraint: any;
  export const World: any;
  export const Body: any;
  export const Events: any;
  export const Constraint: any;
  export const Sleeping: any;
}

declare namespace Matter {
  type Body = any;
  type Engine = any;
  type Constraint = any;
}

declare module "maplibre-gl" {
  export type Map = any;
  export type StyleSpecification = any;
  export const setWorkerUrl: any;
  export const Map: any;
  export const Marker: any;
  const maplibregl: any;
  export default maplibregl;
}

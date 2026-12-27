declare module "expo-router" {
    export namespace Href {
      export type Pathnames = 
        | "/"
        | `/product/${string}`; // Aquí definimos que existe la ruta dinámica product/[id]
    }
  }
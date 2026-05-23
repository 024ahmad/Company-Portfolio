// The Twitter card uses the same artwork as the Open Graph image.
// Re-export so both meta tags point at the same generated asset (rendered once).
export {
  default,
  alt,
  size,
  contentType,
} from "./opengraph-image";

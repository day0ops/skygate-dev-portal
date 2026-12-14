import { ComponentProps, lazy, Suspense } from "react";
import { Loading } from "../../../Common/Loading";

// Redoc and Swagger UI are most of the bundle, so they load only when an API
// schema is actually shown.
const LazyRedocDisplay = lazy(() =>
  import("./redoc/RedocDisplay").then((m) => ({ default: m.RedocDisplay })),
);
const LazySwaggerDisplay = lazy(() =>
  import("./swagger/SwaggerDisplay").then((m) => ({
    default: m.SwaggerDisplay,
  })),
);

/**
 * Lazily loaded `RedocDisplay`, showing a loader while its chunk downloads.
 *
 * @param props - the props of `RedocDisplay`.
 */
export function RedocDisplay(props: ComponentProps<typeof LazyRedocDisplay>) {
  return (
    <Suspense fallback={<Loading message="Loading schema viewer..." />}>
      <LazyRedocDisplay {...props} />
    </Suspense>
  );
}

/**
 * Lazily loaded `SwaggerDisplay`, showing a loader while its chunk downloads.
 *
 * @param props - the props of `SwaggerDisplay`.
 */
export function SwaggerDisplay(
  props: ComponentProps<typeof LazySwaggerDisplay>,
) {
  return (
    <Suspense fallback={<Loading message="Loading schema viewer..." />}>
      <LazySwaggerDisplay {...props} />
    </Suspense>
  );
}

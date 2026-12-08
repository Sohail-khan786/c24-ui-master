import React, { Suspense } from "react";

const ServicingCarApp = React.lazy(() =>
  import("c24_ui_servicing_car/ServicingCarApp").catch((err) => {
    console.error("Failed to load ServicingCarApp:", err);
    throw err;
  }),
);

const ServicingCarLayout = () => {
  return (
    <Suspense
      fallback={
        <div
          className="flex min-h-screen items-center justify-center gap-3 font-sans antialiased"
          role="status"
          aria-label="Loading servicing module"
        >
          <span className="size-8 animate-spin rounded-full border-4 border-slate-300 border-t-indigo-600" />
          <span>Loading servicing module...</span>
        </div>
      }
    >
      <ServicingCarApp />
    </Suspense>
  );
};

export default ServicingCarLayout;

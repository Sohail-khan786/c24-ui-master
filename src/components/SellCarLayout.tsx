import React, { Suspense } from "react";

const SellCarApp = React.lazy(() =>
  import("c24_ui_sell_car/SellCarApp").catch((err) => {
    console.error("Failed to load SellCarApp:", err);
    throw err;
  }),
);

const SellCarLayout = () => {
  return (
    <Suspense
      fallback={
        <div
          className="flex min-h-screen items-center justify-center gap-3 font-sans antialiased"
          role="status"
          aria-label="Loading sell car module"
        >
          <span className="size-8 animate-spin rounded-full border-4 border-slate-300 border-t-indigo-600" />
          <span>Loading sell car module...</span>
        </div>
      }
    >
      <SellCarApp />
    </Suspense>
  );
};

export default SellCarLayout;

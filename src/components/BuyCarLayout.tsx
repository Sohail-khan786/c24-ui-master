import React, { Suspense } from "react";

const BuyCarApp = React.lazy(() =>
  import("c24_ui_buy_car/BuyCarApp").catch((err) => {
    console.error("Failed to load BuyCarApp:", err);
    throw err;
  }),
);

const BuyCarLayout = () => {
  return (
    <Suspense
      fallback={
        <div
          className="flex min-h-screen items-center justify-center gap-3 font-sans antialiased"
          role="status"
          aria-label="Loading cars module"
        >
          <span className="size-8 animate-spin rounded-full border-4 border-slate-300 border-t-indigo-600" />
          <span>Loading cars module...</span>
        </div>
      }
    >
      <BuyCarApp />
    </Suspense>
  );
};

export default BuyCarLayout;

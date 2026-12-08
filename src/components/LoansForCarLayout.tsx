import React, { Suspense } from "react";

const LoansForCarApp = React.lazy(() =>
  import("c24_ui_loans_for_car/LoansForCarApp").catch((err) => {
    console.error("Failed to load LoansForCarApp:", err);
    throw err;
  }),
);

const LoansForCarLayout = () => {
  return (
    <Suspense
      fallback={
        <div
          className="flex min-h-screen items-center justify-center gap-3 font-sans antialiased"
          role="status"
          aria-label="Loading loans module"
        >
          <span className="size-8 animate-spin rounded-full border-4 border-slate-300 border-t-indigo-600" />
          <span>Loading loans module...</span>
        </div>
      }
    >
      <LoansForCarApp />
    </Suspense>
  );
};

export default LoansForCarLayout;

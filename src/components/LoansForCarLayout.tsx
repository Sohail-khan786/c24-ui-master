import { Spin } from "antd";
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
        <div className="flex items-center justify-center min-h-screen">
          <Spin size="large" tip="Loading loans module..." />
        </div>
      }
    >
      <LoansForCarApp />
    </Suspense>
  );
};

export default LoansForCarLayout;

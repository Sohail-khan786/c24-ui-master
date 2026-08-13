import { Spin } from "antd";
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
        <div className="flex items-center justify-center min-h-screen">
          <Spin size="large" tip="Loading sell car module..." />
        </div>
      }
    >
      <SellCarApp />
    </Suspense>
  );
};

export default SellCarLayout;

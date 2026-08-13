import { Spin } from "antd";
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
        <div className="flex items-center justify-center min-h-screen">
          <Spin size="large" tip="Loading cars module..." />
        </div>
      }
    >
      <BuyCarApp />
    </Suspense>
  );
};

export default BuyCarLayout;

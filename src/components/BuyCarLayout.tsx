import { Spin } from "antd";
import React, { Suspense } from "react";

import { loadFederatedRemote } from "../federation/loadRemote";

const BuyCarApp = React.lazy(() =>
  loadFederatedRemote("c24_ui_buy_car", "BuyCarApp"),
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

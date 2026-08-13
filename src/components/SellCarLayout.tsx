import { Spin } from "antd";
import React, { Suspense } from "react";

import { loadFederatedRemote } from "../federation/loadRemote";

const SellCarApp = React.lazy(() =>
  loadFederatedRemote("c24_ui_sell_car", "SellCarApp"),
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

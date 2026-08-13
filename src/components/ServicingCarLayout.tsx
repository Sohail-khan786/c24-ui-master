import { Spin } from "antd";
import React, { Suspense } from "react";

import { loadFederatedRemote } from "../federation/loadRemote";

const ServicingCarApp = React.lazy(() =>
  loadFederatedRemote("c24_ui_servicing_car", "ServicingCarApp"),
);

const ServicingCarLayout = () => {
  return (
    <Suspense
      fallback={
        <div className="flex items-center justify-center min-h-screen">
          <Spin size="large" tip="Loading servicing module..." />
        </div>
      }
    >
      <ServicingCarApp />
    </Suspense>
  );
};

export default ServicingCarLayout;

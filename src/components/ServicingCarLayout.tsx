import { Spin } from "antd";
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

import { Spin } from "antd";
import React, { Suspense } from "react";

import { loadFederatedRemote } from "../federation/loadRemote";

const LoansForCarApp = React.lazy(() =>
  loadFederatedRemote("c24_ui_loans_for_car", "LoansForCarApp"),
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

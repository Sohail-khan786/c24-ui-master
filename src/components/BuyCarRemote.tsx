import { lazy, Suspense } from "react";

const BuyCar = lazy(() => import("c24_ui_buy_car/BuyCar"));

const BuyCarRemote = () => {
  return (
    <Suspense fallback={<div>Loading Buy Car...</div>}>
      <BuyCar />
    </Suspense>
  );
};

export default BuyCarRemote;

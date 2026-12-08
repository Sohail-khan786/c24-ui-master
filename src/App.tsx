import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { Suspense, lazy } from "react";
import Home from "./pages/Home";
import PocPage from "./pages/PocPage";
import PaymentExamplePage from "./pages/PaymentExamplePage";

const BuyCarLayout = lazy(() => import("./components/BuyCarLayout"));
const SellCarLayout = lazy(() => import("./components/SellCarLayout"));
const ServicingCarLayout = lazy(
  () => import("./components/ServicingCarLayout"),
);
const LoansForCarLayout = lazy(() => import("./components/LoansForCarLayout"));

const loadingSuspense = (
  <div
    className="flex min-h-screen items-center justify-center font-sans antialiased"
    role="status"
    aria-label="Loading"
  >
    <span className="size-8 animate-spin rounded-full border-4 border-slate-300 border-t-indigo-600" />
  </div>
);

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/poc" element={<PocPage />} />
        <Route path="/payment-example" element={<PaymentExamplePage />} />
        <Route
          path="/buy/*"
          element={
            <Suspense fallback={loadingSuspense}>
              <BuyCarLayout />
            </Suspense>
          }
        />
        <Route
          path="/sell/*"
          element={
            <Suspense fallback={loadingSuspense}>
              <SellCarLayout />
            </Suspense>
          }
        />
        <Route
          path="/servicing/*"
          element={
            <Suspense fallback={loadingSuspense}>
              <ServicingCarLayout />
            </Suspense>
          }
        />
        <Route
          path="/loan/*"
          element={
            <Suspense fallback={loadingSuspense}>
              <LoansForCarLayout />
            </Suspense>
          }
        />
      </Routes>
    </Router>
  );
}

export default App;

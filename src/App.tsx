import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { Suspense, lazy } from "react";
import { Spin } from "antd";
import Home from "./pages/Home";
import "./App.css";

const BuyCarLayout = lazy(() => import("./components/BuyCarLayout"));

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route
          path="/buy/*"
          element={
            <Suspense
              fallback={
                <div className="flex items-center justify-center min-h-screen">
                  <Spin size="large" tip="Loading cars module..." />
                </div>
              }
            >
              <BuyCarLayout />
            </Suspense>
          }
        />
      </Routes>
    </Router>
  );
}

export default App;

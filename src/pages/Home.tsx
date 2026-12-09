import {
  ShoppingOutlined,
  ToolOutlined,
  FileTextOutlined,
  CreditCardOutlined,
} from "@ant-design/icons";
import { Link } from "react-router-dom";

const Home = () => {
  return (
    <div className="min-h-screen bg-linear-to-br from-blue-50 to-indigo-100 font-sans antialiased">
      <nav className="bg-white shadow-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-center items-center mb-25">
          <h1 className="text-2xl font-bold text-indigo-600 text-center">
            C24 - Host App
          </h1>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <section className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Welcome to C24 platform
          </h2>
          <p className="text-xl text-gray-600 mb-10">
            Complete car marketplace using advanced Module Federation
            architecture
          </p>

          <div className="flex justify-center mb-25">
            <div className="flex flex-wrap justify-center gap-6">
              <Link
                to="/buy/home"
                className="inline-flex items-center gap-2 rounded-md bg-indigo-600 px-8 py-6 text-lg font-medium text-white transition-colors hover:bg-indigo-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
              >
                <ShoppingOutlined aria-hidden="true" />
                Buy Cars
              </Link>
              <Link
                to="/sell/home"
                className="inline-flex items-center gap-2 rounded-md bg-white px-8 py-6 text-lg font-medium text-slate-900 shadow-sm ring-1 ring-slate-300 transition-colors hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
              >
                <FileTextOutlined aria-hidden="true" />
                Sell Cars
              </Link>
              <Link
                to="/servicing/home"
                className="inline-flex items-center gap-2 rounded-md bg-white px-8 py-6 text-lg font-medium text-slate-900 shadow-sm ring-1 ring-slate-300 transition-colors hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
              >
                <ToolOutlined aria-hidden="true" />
                Servicing
              </Link>
              <Link
                to="/loan/home"
                className="inline-flex items-center gap-2 rounded-md bg-white px-8 py-6 text-lg font-medium text-slate-900 shadow-sm ring-1 ring-slate-300 transition-colors hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
              >
                <CreditCardOutlined aria-hidden="true" />
                Get Loan
              </Link>
              <Link
                to="/poc"
                className="inline-flex items-center gap-2 rounded-md bg-white px-8 py-6 text-lg font-medium text-slate-900 shadow-sm ring-1 ring-slate-300 transition-colors hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
              >
                <CreditCardOutlined aria-hidden="true" />
                POC Page
              </Link>
            </div>
          </div>
        </section>

        <section className="mt-20 p-8 bg-white rounded-lg shadow-lg">
          <h2 className="text-3xl font-bold text-gray-900 mb-6 text-center">
            How It Works
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="bg-indigo-600 text-white rounded-full w-12 h-12 flex items-center justify-center mx-auto mb-4 text-xl font-bold">
                1
              </div>
              <h4 className="font-bold mb-2">Modular Architecture</h4>
              <p className="text-gray-600 text-sm">
                Each module independently deployed and scaled
              </p>
            </div>
            <div className="text-center">
              <div className="bg-indigo-600 text-white rounded-full w-12 h-12 flex items-center justify-center mx-auto mb-4 text-xl font-bold">
                2
              </div>
              <h4 className="font-bold mb-2">Route-Based Loading</h4>
              <p className="text-gray-600 text-sm">
                Modules loaded on-demand based on routes
              </p>
            </div>
            <div className="text-center">
              <div className="bg-indigo-600 text-white rounded-full w-12 h-12 flex items-center justify-center mx-auto mb-4 text-xl font-bold">
                3
              </div>
              <h4 className="font-bold mb-2">Shared Dependencies</h4>
              <p className="text-gray-600 text-sm">
                Optimized bundling with shared React & Router
              </p>
            </div>
            <div className="text-center">
              <div className="bg-indigo-600 text-white rounded-full w-12 h-12 flex items-center justify-center mx-auto mb-4 text-xl font-bold">
                4
              </div>
              <h4 className="font-bold mb-2">Seamless UX</h4>
              <p className="text-gray-600 text-sm">
                Unified experience across all modules
              </p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default Home;

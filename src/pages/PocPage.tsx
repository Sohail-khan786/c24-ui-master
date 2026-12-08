import { CreditCardOutlined } from "@ant-design/icons";
import { Link } from "react-router-dom";

const PocPage = () => {
  return (
    <div className="min-h-screen bg-linear-to-br from-blue-50 to-indigo-100 font-sans antialiased">
      <nav className="bg-white shadow-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-center items-center mb-25">
          <h1 className="text-2xl font-bold text-indigo-600 text-center">
            POC page for C24 - Host App
          </h1>
        </div>
      </nav>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <section className="text-center mb-16">
          <div className="flex justify-center mb-25">
            <Link
              to="/payment-example"
              className="inline-flex items-center gap-2 rounded-md bg-indigo-600 px-8 py-6 text-lg font-medium text-white transition-colors hover:bg-indigo-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
            >
              <CreditCardOutlined aria-hidden="true" />
              Payment Example
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
};

export default PocPage;

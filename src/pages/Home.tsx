import { Button, Space } from "antd";
import {
  ShoppingOutlined,
  ToolOutlined,
  FileTextOutlined,
  CreditCardOutlined,
} from "@ant-design/icons";
import { Link } from "react-router-dom";

const Home = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <nav className="bg-white shadow-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-center items-center mb-[100px]">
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
          <p className="text-xl text-gray-600 mb-[40px]">
            Complete car marketplace using advanced Module Federation
            architecture
          </p>

          <div className="flex justify-center mb-[100px]">
            <Space size="large" wrap>
              <Link to="/buy">
                <Button
                  type="primary"
                  size="large"
                  className="px-8 py-6 text-lg"
                  icon={<ShoppingOutlined />}
                >
                  Buy Cars
                </Button>
              </Link>
              <Link to="/sell">
                <Button
                  size="large"
                  className="px-8 py-6 text-lg"
                  icon={<FileTextOutlined />}
                >
                  Sell Cars
                </Button>
              </Link>
              <Link to="/servicing">
                <Button
                  size="large"
                  className="px-8 py-6 text-lg"
                  icon={<ToolOutlined />}
                >
                  Servicing
                </Button>
              </Link>
              <Link to="/loan">
                <Button
                  size="large"
                  className="px-8 py-6 text-lg"
                  icon={<CreditCardOutlined />}
                >
                  Get Loan
                </Button>
              </Link>
              <Link to="/poc">
                <Button
                  size="large"
                  className="px-8 py-6 text-lg"
                  icon={<CreditCardOutlined />}
                >
                  POC Page
                </Button>
              </Link>
            </Space>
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

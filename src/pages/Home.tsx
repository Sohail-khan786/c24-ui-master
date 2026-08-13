import { Button, Space } from "antd";
import {
  ShoppingOutlined,
  ToolOutlined,
  FileTextOutlined,
  CreditCardOutlined,
} from "@ant-design/icons";
import { Link } from "react-router-dom";
import reactLogo from "../assets/react.svg";
import viteLogo from "../assets/vite.svg";
import heroImg from "../assets/hero.png";

const Home = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <nav className="bg-white shadow-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold text-indigo-600">
            Car24 - Host App
          </h1>
          <div className="flex gap-4">
            <Link to="/buy">
              <Button type="primary" size="large" icon={<ShoppingOutlined />}>
                Buy Cars
              </Button>
            </Link>
            <Link to="/sell">
              <Button size="large" icon={<FileTextOutlined />}>
                Sell Cars
              </Button>
            </Link>
            <Link to="/servicing">
              <Button size="large" icon={<ToolOutlined />}>
                Servicing
              </Button>
            </Link>
            <Link to="/loan">
              <Button size="large" icon={<CreditCardOutlined />}>
                Loans
              </Button>
            </Link>
          </div>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <section className="text-center mb-16">
          <div className="flex justify-center gap-8 mb-8">
            <img
              src={heroImg}
              alt="Hero"
              width="170"
              height="179"
              className="drop-shadow-lg"
            />
            <div className="flex gap-4">
              <img
                src={reactLogo}
                alt="React logo"
                width="100"
                className="animate-spin"
                style={{ animationDuration: "20s" }}
              />
              <img src={viteLogo} alt="Vite logo" width="100" />
            </div>
          </div>

          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Welcome to Car24
          </h2>
          <p className="text-xl text-gray-600 mb-8">
            Complete car marketplace using advanced Module Federation
            architecture
          </p>

          <div className="flex justify-center">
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
            </Space>
          </div>
        </section>

        <section className="grid grid-cols-1 md:grid-cols-4 gap-6 mt-16">
          <div className="bg-white p-8 rounded-lg shadow-lg hover:shadow-xl transition-shadow">
            <div className="text-4xl mb-4">🛒</div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">Buy Cars</h3>
            <p className="text-gray-600 mb-4">
              Browse and purchase your dream car
            </p>
            <Link to="/buy">
              <Button type="link" className="p-0">
                Explore →
              </Button>
            </Link>
          </div>

          <div className="bg-white p-8 rounded-lg shadow-lg hover:shadow-xl transition-shadow">
            <div className="text-4xl mb-4">💳</div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">Sell Cars</h3>
            <p className="text-gray-600 mb-4">
              Get the best value for your vehicle
            </p>
            <Link to="/sell">
              <Button type="link" className="p-0">
                Get Started →
              </Button>
            </Link>
          </div>

          <div className="bg-white p-8 rounded-lg shadow-lg hover:shadow-xl transition-shadow">
            <div className="text-4xl mb-4">🔧</div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">Servicing</h3>
            <p className="text-gray-600 mb-4">
              Professional car maintenance services
            </p>
            <Link to="/servicing">
              <Button type="link" className="p-0">
                Book Service →
              </Button>
            </Link>
          </div>

          <div className="bg-white p-8 rounded-lg shadow-lg hover:shadow-xl transition-shadow">
            <div className="text-4xl mb-4">💰</div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">Loans</h3>
            <p className="text-gray-600 mb-4">
              Affordable car financing options
            </p>
            <Link to="/loan">
              <Button type="link" className="p-0">
                Apply Now →
              </Button>
            </Link>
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

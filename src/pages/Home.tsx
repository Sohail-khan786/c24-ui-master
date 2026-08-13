import { Button, Space } from "antd";
import { ShoppingOutlined } from "@ant-design/icons";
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
          <Link to="/buy">
            <Button type="primary" size="large" icon={<ShoppingOutlined />}>
              Browse Cars
            </Button>
          </Link>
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
            Discover your perfect car using our advanced Module Federation
            architecture
          </p>

          <div className="flex justify-center">
            <Space size="large">
              <Link to="/buy">
                <Button
                  type="primary"
                  size="large"
                  className="px-8 py-6 text-lg"
                  icon={<ShoppingOutlined />}
                >
                  Start Shopping
                </Button>
              </Link>
              <Button size="large" className="px-8 py-6 text-lg">
                Learn More
              </Button>
            </Space>
          </div>
        </section>

        <section className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16">
          <div className="bg-white p-8 rounded-lg shadow-lg hover:shadow-xl transition-shadow">
            <div className="text-4xl mb-4">🏠</div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">
              Host Application
            </h3>
            <p className="text-gray-600">
              Main application built with React, Vite, and Module Federation
            </p>
          </div>

          <div className="bg-white p-8 rounded-lg shadow-lg hover:shadow-xl transition-shadow">
            <div className="text-4xl mb-4">🚗</div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">
              Remote Module
            </h3>
            <p className="text-gray-600">
              Independently deployed car browsing module loaded via route-based
              MFE
            </p>
          </div>

          <div className="bg-white p-8 rounded-lg shadow-lg hover:shadow-xl transition-shadow">
            <div className="text-4xl mb-4">🔗</div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">
              Seamless Integration
            </h3>
            <p className="text-gray-600">
              Routes starting with /buy/* are dynamically loaded from the remote
              app
            </p>
          </div>
        </section>
      </div>
    </div>
  );
};

export default Home;

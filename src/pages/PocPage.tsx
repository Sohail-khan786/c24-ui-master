import { Button, Space } from "antd";
import { CreditCardOutlined } from "@ant-design/icons";
import { Link } from "react-router-dom";

const PocPage = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <nav className="bg-white shadow-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-center items-center mb-[100px]">
          <h1 className="text-2xl font-bold text-indigo-600 text-center">
            POC page for C24 - Host App
          </h1>
        </div>
      </nav>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <section className="text-center mb-16">
          <div className="flex justify-center mb-[100px]">
            <Space size="large" wrap>
              <Link to="/payment-example">
                <Button
                  type="primary"
                  size="large"
                  className="px-8 py-6 text-lg"
                  icon={<CreditCardOutlined />}
                >
                  Payment Example
                </Button>
              </Link>
            </Space>
          </div>
        </section>
      </div>
    </div>
  );
};

export default PocPage;

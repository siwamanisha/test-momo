import React from "react";
import { useSearchParams, Link } from "react-router-dom";
import { CheckCircle, Receipt, Hash, CreditCard } from "lucide-react";

const Success = () => {
  const [search] = useSearchParams();
  const encoded = search.get("data");
  const res = encoded ? JSON.parse(atob(encoded)) : null;

  if (!res) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-100">
        <h1 className="text-xl font-semibold text-red-500">
          Invalid Payment Response
        </h1>
      </div>
    );
  }

  return (
    <>
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-green-50 to-green-100 px-4">
        <div className="bg-white shadow-2xl rounded-2xl p-8 w-full max-w-md text-center">
          {/* Success Icon */}
          <div className="flex justify-center mb-4">
            <CheckCircle className="text-green-500 w-16 h-16" />
          </div>

          {/* Title */}
          <h1 className="text-2xl font-bold text-green-600 mb-2">
            Payment {res.status}
          </h1>

          <p className="text-gray-500 mb-6">
            Your transaction has been completed successfully.
          </p>

          {/* Payment Details */}
          <div className="bg-gray-50 rounded-xl p-4 space-y-3 text-left">
            <div className="flex items-center gap-3">
              <Receipt className="text-gray-600 w-5 h-5" />
              <span className="text-gray-700 font-medium">
                Amount: Rs. {res.total_amount}
              </span>
            </div>

            <div className="flex items-center gap-3">
              <Hash className="text-gray-600 w-5 h-5" />
              <span className="text-gray-700 text-sm break-all">
                Txn Code: {res.transaction_code}
              </span>
            </div>

            <div className="flex items-center gap-3">
              <CreditCard className="text-gray-600 w-5 h-5" />
              <span className="text-gray-700 text-sm break-all">
                UUID: {res.transaction_uuid}
              </span>
            </div>
          </div>

          {/* Button */}
          <Link
            to="/"
            className="mt-6 inline-block bg-green-600 hover:bg-green-700 text-white font-semibold px-6 py-2 rounded-lg transition duration-200"
          >
            Go to Home
          </Link>
        </div>
      </div>
    </>
  );
};

export default Success;

import React from "react";
import { useLocation } from "react-router-dom";
import CryptoJS from "crypto-js";
import { v4 as uuidv4 } from "uuid";

const Payment = () => {
  const location = useLocation();
  const totalAmount = location.state;
  const transaction_uuid = uuidv4();

  const Message = `total_amount=${totalAmount},transaction_uuid=${transaction_uuid},product_code=EPAYTEST`;
  const hash = CryptoJS.HmacSHA256(Message, "8gBm/:&EnhH.1/q");
  const signature = CryptoJS.enc.Base64.stringify(hash);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-green-100 to-green-300 px-4 sm:px-6 md:px-8">
      <div className="bg-white shadow-2xl rounded-2xl p-6 sm:p-8 w-full max-w-md">
        <h2 className="text-xl sm:text-2xl font-bold text-center text-green-600 mb-6">
          Complete Your Payment
        </h2>

        <div className="bg-green-50 p-4 rounded-xl mb-6 text-center">
          <p className="text-gray-600 text-sm sm:text-base">Total Amount</p>
          <p className="text-2xl sm:text-3xl font-bold text-green-700">
            Rs. {totalAmount}
          </p>
        </div>

        <form
          action="https://rc-epay.esewa.com.np/api/epay/main/v2/form"
          method="POST"
          className="space-y-4"
        >
          {/* Hidden Fields */}
          <input type="hidden" name="amount" value={totalAmount} />
          <input type="hidden" name="tax_amount" value="0" />
          <input type="hidden" name="total_amount" value={totalAmount} />
          <input
            type="hidden"
            name="transaction_uuid"
            value={transaction_uuid}
          />
          <input type="hidden" name="product_code" value="EPAYTEST" />
          <input type="hidden" name="product_service_charge" value="0" />
          <input type="hidden" name="product_delivery_charge" value="0" />
          <input
            type="hidden"
            name="success_url"
            value="http://localhost:5173/success"
          />
          <input
            type="hidden"
            name="failure_url"
            value="http://localhost:5173/failure"
          />
          <input
            type="hidden"
            name="signed_field_names"
            value="total_amount,transaction_uuid,product_code"
          />
          <input type="hidden" name="signature" value={signature} />

          {/* Submit Button */}
          <button
            type="submit"
            className="w-full bg-green-600 hover:bg-green-700 text-white py-3 rounded-xl font-semibold text-lg sm:text-base transition duration-300 shadow-md hover:shadow-lg"
          >
            Pay with eSewa
          </button>
        </form>

        <p className="text-xs sm:text-sm text-gray-500 text-center mt-4">
          You will be redirected to eSewa secure payment page.
        </p>
      </div>
    </div>
  );
};

export default Payment;

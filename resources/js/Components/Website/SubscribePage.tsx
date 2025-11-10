import React from 'react';

function SubscribePage() {
  return (
    <div className="bg-gradient-to-br from-emerald-100 to-emerald-200 flex items-center justify-center py-12">
      <div className="bg-white shadow-lg rounded-lg p-8 max-w-md w-full text-center">
        <h1 className="text-3xl font-bold text-gray-800 mb-4">Subscribe to Our Newsletter</h1>
        <p className="text-gray-600 mb-6">Stay updated with the latest news and exclusive offers.</p>
        <form>
          <div className="mb-4">
            <input
              type="email"
              placeholder="Enter your email"
              className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-400"
            />
          </div>
          <button
            type="submit"
            className="w-full bg-purple-500 text-white py-2 rounded-lg font-semibold shadow-md hover:bg-purple-600 transition duration-300"
          >
            Subscribe Now
          </button>
        </form>
        <p className="text-sm text-gray-500 mt-4">
          We respect your privacy. Unsubscribe at any time.
        </p>
      </div>
    </div>
  );
}

export default SubscribePage;

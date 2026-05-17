import { useContext, useState } from "react";
import { Link } from "react-router-dom";
import { FiPhone, FiUser } from "react-icons/fi";
import { RideContext } from "../context/RideContext";
import { dodoma_locations } from "../data/mockData";

export const ProfilePage = () => {
  const { currentUser, updateUser } = useContext(RideContext);
  const [formData, setFormData] = useState({
    name: currentUser?.name || "",
    phone: currentUser?.phone || "",
    defaultLocation: currentUser?.defaultLocation || "Dodoma CBD",
    paymentMethods: currentUser?.paymentMethods || [],
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handlePaymentToggle = (method) => {
    setFormData((prev) => {
      const hasMethod = prev.paymentMethods.includes(method);
      return {
        ...prev,
        paymentMethods: hasMethod
          ? prev.paymentMethods.filter((item) => item !== method)
          : [...prev.paymentMethods, method],
      };
    });
  };

  const handleSave = (e) => {
    e.preventDefault();
    updateUser(formData);
  };

  if (!currentUser) {
    return (
      <div className="min-h-screen bg-sand-50 text-navy-900">
        <div className="max-w-xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <Link
            to="/register"
            className="text-navy-900 hover:text-amber-500 transition mb-4 inline-flex items-center gap-2"
          >
            ← Go to registration
          </Link>
          <div className="bg-white rounded-2xl shadow-card p-6">
            <p className="text-sand-400">No profile found. Register first.</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-sand-50 text-navy-900">
      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <Link
          to="/"
          className="text-navy-900 hover:text-amber-500 transition mb-4 inline-flex items-center gap-2"
        >
          ← Back
        </Link>
        <div className="bg-white rounded-2xl shadow-card p-6">
          <h1 className="text-2xl md:text-3xl font-bold text-navy-900 mb-2">
            Your Profile
          </h1>
          <p className="text-sm text-sand-400 mb-6">
            Update your details and linked payment methods.
          </p>

          <form onSubmit={handleSave} className="space-y-4">
            <div>
              <label className="block text-sm font-semibold text-navy-900 mb-2">
                Full Name
              </label>
              <div className="relative">
                <FiUser className="absolute left-3 top-1/2 -translate-y-1/2 text-sand-400" />
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full pl-10 pr-4 py-2 border border-sand-300 rounded-xl focus:outline-none focus:border-amber-500"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold text-navy-900 mb-2">
                Phone Number
              </label>
              <div className="relative">
                <FiPhone className="absolute left-3 top-1/2 -translate-y-1/2 text-sand-400" />
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  required
                  className="w-full pl-10 pr-4 py-2 border border-sand-300 rounded-xl focus:outline-none focus:border-amber-500"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold text-navy-900 mb-2">
                Default Pickup Location
              </label>
              <select
                name="defaultLocation"
                value={formData.defaultLocation}
                onChange={handleChange}
                className="w-full px-4 py-2 border border-sand-300 rounded-xl focus:outline-none focus:border-amber-500"
              >
                {dodoma_locations.map((location) => (
                  <option key={location} value={location}>
                    {location}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <p className="text-sm font-semibold text-navy-900 mb-2">Payment methods</p>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                {[
                  "M-Pesa",
                  "Tigo Pesa",
                  "Airtel Money",
                ].map((method) => (
                  <button
                    key={method}
                    type="button"
                    onClick={() => handlePaymentToggle(method)}
                    className={`border rounded-xl px-3 py-2 text-sm font-medium transition ${
                      formData.paymentMethods.includes(method)
                        ? "border-amber-500 bg-amber-300/30 text-amber-700"
                        : "border-sand-300 text-navy-800"
                    }`}
                  >
                    {method}
                  </button>
                ))}
              </div>
            </div>

            <button
              type="submit"
              className="w-full bg-amber-500 hover:bg-amber-600 shadow-amber text-white font-bold py-3 rounded-xl transition"
            >
              Save Changes
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

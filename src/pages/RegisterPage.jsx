import { useContext, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FiMail, FiPhone, FiUser } from "react-icons/fi";
import { RideContext } from "../context/RideContext";
import { dodoma_locations } from "../data/mockData";

export const RegisterPage = () => {
  const navigate = useNavigate();
  const { registerUser, signInWithGoogle } = useContext(RideContext);

  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    defaultLocation: "Dodoma CBD",
    paymentMethod: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const user = {
      id: Date.now(),
      name: formData.name,
      phone: formData.phone,
      defaultLocation: formData.defaultLocation,
      paymentMethods: formData.paymentMethod ? [formData.paymentMethod] : [],
    };
    await registerUser(user);
    navigate("/request");
  };

  const handleGoogleSignIn = async () => {
    await signInWithGoogle();
    navigate("/request");
  };

  return (
    <div className="min-h-screen bg-sand-50 text-navy-900">
      <div className="max-w-xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <Link
          to="/"
          className="text-navy-900 hover:text-amber-500 transition mb-4 inline-flex items-center gap-2"
        >
          ← Back
        </Link>
        <div className="bg-white rounded-2xl shadow-card p-6">
          <h1 className="text-2xl md:text-3xl font-bold text-navy-900 mb-2">
            Create your account
          </h1>
          <p className="text-sm text-sand-400 mb-6">
            Register to request rides and save your pickup location.
          </p>

          <button
            type="button"
            onClick={handleGoogleSignIn}
            className="w-full border border-sand-300 rounded-xl py-3 text-sm font-semibold text-navy-900 hover:bg-sand-50 transition flex items-center justify-center gap-2"
          >
            <FiMail /> Continue with Google
          </button>

          <div className="my-6 flex items-center gap-3 text-xs text-sand-400">
            <div className="h-px flex-1 bg-sand-200" />
            or register with your details
            <div className="h-px flex-1 bg-sand-200" />
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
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
                  placeholder="+255 7XX XXX XXX"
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
              <label className="block text-sm font-semibold text-navy-900 mb-2">
                Optional Payment Method
              </label>
              <select
                name="paymentMethod"
                value={formData.paymentMethod}
                onChange={handleChange}
                className="w-full px-4 py-2 border border-sand-300 rounded-xl focus:outline-none focus:border-amber-500"
              >
                <option value="">Cash only</option>
                <option value="M-Pesa">M-Pesa</option>
                <option value="Tigo Pesa">Tigo Pesa</option>
                <option value="Airtel Money">Airtel Money</option>
              </select>
              <p className="text-xs text-sand-400 mt-2">
                You can link a payment method later in your profile.
              </p>
            </div>

            <button
              type="submit"
              className="w-full bg-amber-500 hover:bg-amber-600 shadow-amber text-white font-bold py-3 rounded-xl transition"
            >
              Create Account
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};


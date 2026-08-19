import { useState } from "react";
import Navbar from "../Components/Navbar";
import Sidebar from "../Components/Sidebar";

function Settings() {
  const [profile, setProfile] = useState({
    name: "Admin User",
    email: "admin@smarterp.com",
    phone: "01012345678",
  });

  const [company, setCompany] = useState({
    name: "SmartERP Company",
    email: "info@smarterp.com",
  });

  const [twoFactor, setTwoFactor] = useState(false);

  const [showPassword, setShowPassword] = useState(false);

  const [password, setPassword] = useState({
    old: "",
    newPassword: "",
    confirm: "",
  });

  const [message, setMessage] = useState("");

  const showMessage = (text) => {
    setMessage(text);

    setTimeout(() => {
      setMessage("");
    }, 2500);
  };

  const saveProfile = () => {
    showMessage("Profile information saved successfully.");
  };

  const saveCompany = () => {
    showMessage("Company information saved successfully.");
  };

  const changePassword = () => {
    if (
      !password.old ||
      !password.newPassword ||
      !password.confirm
    ) {
      alert("Please fill all password fields.");
      return;
    }

    if (password.newPassword !== password.confirm) {
      alert("New passwords do not match.");
      return;
    }

    setPassword({
      old: "",
      newPassword: "",
      confirm: "",
    });

    setShowPassword(false);

    showMessage("Password changed successfully.");
  };

  const toggleTwoFactor = () => {
    setTwoFactor(!twoFactor);

    showMessage(
      !twoFactor
        ? "Two-Factor Authentication enabled."
        : "Two-Factor Authentication disabled."
    );
  };

  return (
    <div className="min-h-screen bg-slate-100 flex">

      <Sidebar />

      <main className="flex-1 min-w-0">

        <Navbar
          title="Settings"
          description="Manage your account and system settings"
        />

        <div className="p-6 md:p-8 max-w-5xl">

          {/* Success Message */}
          {message && (
            <div className="mb-6 bg-green-100 border border-green-200 text-green-700 px-5 py-4 rounded-xl">
              {message}
            </div>
          )}

          {/* Profile */}
          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 mb-6">

            <h2 className="text-lg font-bold text-slate-800">
              Profile Information
            </h2>

            <p className="text-sm text-slate-500 mt-1 mb-6">
              Update your personal information
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">
                  Full Name
                </label>

                <input
                  type="text"
                  value={profile.name}
                  onChange={(e) =>
                    setProfile({
                      ...profile,
                      name: e.target.value,
                    })
                  }
                  className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:bg-white focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">
                  Email
                </label>

                <input
                  type="email"
                  value={profile.email}
                  onChange={(e) =>
                    setProfile({
                      ...profile,
                      email: e.target.value,
                    })
                  }
                  className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:bg-white focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">
                  Phone
                </label>

                <input
                  type="text"
                  value={profile.phone}
                  onChange={(e) =>
                    setProfile({
                      ...profile,
                      phone: e.target.value,
                    })
                  }
                  className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:bg-white focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">
                  Role
                </label>

                <input
                  type="text"
                  value="Administrator"
                  disabled
                  className="w-full px-4 py-3 bg-slate-100 border border-slate-200 rounded-xl outline-none text-slate-500"
                />
              </div>

            </div>

            <button
              onClick={saveProfile}
              className="mt-6 bg-blue-600 hover:bg-blue-700 text-white px-5 py-3 rounded-xl font-semibold transition"
            >
              Save Changes
            </button>

          </div>

          {/* Company */}
          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 mb-6">

            <h2 className="text-lg font-bold text-slate-800">
              Company Information
            </h2>

            <p className="text-sm text-slate-500 mt-1 mb-6">
              Manage your company information
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">
                  Company Name
                </label>

                <input
                  type="text"
                  value={company.name}
                  onChange={(e) =>
                    setCompany({
                      ...company,
                      name: e.target.value,
                    })
                  }
                  className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:bg-white focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">
                  Company Email
                </label>

                <input
                  type="email"
                  value={company.email}
                  onChange={(e) =>
                    setCompany({
                      ...company,
                      email: e.target.value,
                    })
                  }
                  className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:bg-white focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
                />
              </div>

            </div>

            <button
              onClick={saveCompany}
              className="mt-6 bg-blue-600 hover:bg-blue-700 text-white px-5 py-3 rounded-xl font-semibold transition"
            >
              Save Company
            </button>

          </div>

          {/* Security */}
          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6">

            <h2 className="text-lg font-bold text-slate-800">
              Security
            </h2>

            <p className="text-sm text-slate-500 mt-1 mb-6">
              Manage your account security
            </p>

            <div className="space-y-4">

              {/* Change Password */}
              <div className="p-4 bg-slate-50 rounded-xl">

                <div className="flex items-center justify-between">

                  <div>
                    <p className="font-semibold text-slate-700">
                      Change Password
                    </p>

                    <p className="text-sm text-slate-500 mt-1">
                      Update your account password
                    </p>
                  </div>

                  <button
                    onClick={() =>
                      setShowPassword(!showPassword)
                    }
                    className="text-blue-600 hover:text-blue-800 font-medium text-sm"
                  >
                    {showPassword ? "Cancel" : "Change"}
                  </button>

                </div>

                {showPassword && (
                  <div className="mt-5 space-y-3">

                    <input
                      type="password"
                      placeholder="Current password"
                      value={password.old}
                      onChange={(e) =>
                        setPassword({
                          ...password,
                          old: e.target.value,
                        })
                      }
                      className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl outline-none focus:border-blue-500"
                    />

                    <input
                      type="password"
                      placeholder="New password"
                      value={password.newPassword}
                      onChange={(e) =>
                        setPassword({
                          ...password,
                          newPassword: e.target.value,
                        })
                      }
                      className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl outline-none focus:border-blue-500"
                    />

                    <input
                      type="password"
                      placeholder="Confirm new password"
                      value={password.confirm}
                      onChange={(e) =>
                        setPassword({
                          ...password,
                          confirm: e.target.value,
                        })
                      }
                      className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl outline-none focus:border-blue-500"
                    />

                    <button
                      onClick={changePassword}
                      className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-3 rounded-xl font-semibold"
                    >
                      Update Password
                    </button>

                  </div>
                )}

              </div>

              {/* 2FA */}
              <div className="flex items-center justify-between p-4 bg-slate-50 rounded-xl">

                <div>
                  <p className="font-semibold text-slate-700">
                    Two-Factor Authentication
                  </p>

                  <p className="text-sm text-slate-500 mt-1">
                    Add an extra layer of security
                  </p>
                </div>

                <button
                  onClick={toggleTwoFactor}
                  className={`px-4 py-2 rounded-lg text-sm font-medium ${
                    twoFactor
                      ? "bg-green-100 text-green-700"
                      : "bg-slate-200 text-slate-600"
                  }`}
                >
                  {twoFactor ? "Enabled" : "Disabled"}
                </button>

              </div>

            </div>

          </div>

        </div>

      </main>

    </div>
  );
}

export default Settings;
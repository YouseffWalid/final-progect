import { useState } from "react";
import { useApp } from "../Context/AppContext";

function Navbar({ title, description }) {
  const { alerts = [] } = useApp();

  const [showNotifications, setShowNotifications] =
    useState(false);

  const notificationCount = alerts.length;

  function getAlertIcon(alert) {
    if (alert.id?.startsWith("stock-")) {
      return alert.type === "critical"
        ? "🔴"
        : "⚠️";
    }

    if (alert.id?.startsWith("order-")) {
      return "🚨";
    }

    return "🔔";
  }

  function getAlertBackground(alert) {
    if (alert.id?.startsWith("stock-")) {
      return alert.type === "critical"
        ? "bg-red-100"
        : "bg-orange-100";
    }

    if (alert.id?.startsWith("order-")) {
      return "bg-red-100";
    }

    return "bg-blue-100";
  }

  return (
    <header className="h-20 bg-white border-b border-slate-200 flex items-center justify-between px-6 md:px-8">

      {/* Title */}
      <div>
        <h1 className="text-2xl font-bold text-slate-800">
          {title}
        </h1>

        {description && (
          <p className="text-sm text-slate-500 mt-1">
            {description}
          </p>
        )}
      </div>

      {/* Right Side */}
      <div className="flex items-center gap-4">

        {/* Notifications */}
        <div className="relative">

          <button
            type="button"
            onClick={() =>
              setShowNotifications((prev) => !prev)
            }
            className="relative w-11 h-11 rounded-xl bg-slate-100 hover:bg-slate-200 flex items-center justify-center text-xl transition"
          >
            🔔

            {notificationCount > 0 && (
              <span className="absolute -top-1 -right-1 min-w-[20px] h-5 px-1 bg-red-500 text-white text-[11px] font-bold rounded-full flex items-center justify-center border-2 border-white">
                {notificationCount}
              </span>
            )}
          </button>

          {/* Dropdown */}
          {showNotifications && (
            <div className="absolute right-0 top-14 w-80 bg-white border border-slate-200 rounded-2xl shadow-xl z-50 overflow-hidden">

              {/* Header */}
              <div className="px-5 py-4 border-b border-slate-200 flex items-center justify-between">

                <div>
                  <h3 className="font-bold text-slate-800">
                    Notifications
                  </h3>

                  <p className="text-xs text-slate-400 mt-1">
                    System alerts
                  </p>
                </div>

                {notificationCount > 0 && (
                  <span className="text-xs font-semibold text-red-500">
                    {notificationCount} alert
                    {notificationCount > 1
                      ? "s"
                      : ""}
                  </span>
                )}

              </div>

              {/* Notifications List */}
              <div className="max-h-80 overflow-y-auto">

                {alerts.length === 0 ? (

                  <div className="px-5 py-10 text-center">

                    <div className="text-3xl mb-2">
                      ✅
                    </div>

                    <p className="text-sm font-semibold text-slate-700">
                      Everything looks good
                    </p>

                    <p className="text-xs text-slate-400 mt-1">
                      No alerts right now.
                    </p>

                  </div>

                ) : (

                  alerts.map((alert) => (

                    <div
                      key={alert.id}
                      className="px-5 py-4 border-b border-slate-100 hover:bg-slate-50 transition"
                    >

                      <div className="flex gap-3">

                        {/* Icon */}
                        <div
                          className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 ${getAlertBackground(
                            alert
                          )}`}
                        >
                          {getAlertIcon(alert)}
                        </div>

                        {/* Content */}
                        <div className="min-w-0">

                          <p className="text-sm font-semibold text-slate-800">
                            {alert.title}
                          </p>

                          <p className="text-xs text-slate-500 mt-1 leading-5">
                            {alert.message}
                          </p>

                        </div>

                      </div>

                    </div>

                  ))

                )}

              </div>

              {/* Footer */}
              {alerts.length > 0 && (
                <div className="px-5 py-3 bg-slate-50">

                  <p className="text-xs text-slate-400 text-center">
                    Alerts are updated automatically
                  </p>

                </div>
              )}

            </div>
          )}

        </div>

        {/* Admin */}
        <div className="w-10 h-10 bg-blue-600 text-white rounded-xl flex items-center justify-center font-semibold">
          A
        </div>

      </div>

    </header>
  );
}

export default Navbar;
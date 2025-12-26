import Farmerlayout from "../../Layouts/Farmerlayout";

const mockAlerts = [
  {
    id: 1,
    type: "expiry",
    crop: "Tomato",
    message: "Crop will expire in 2 days",
    action: "Increase Discount",
  },
  {
    id: 2,
    type: "lowSales",
    crop: "Potato",
    message: "Low sales in last 3 days",
    action: "Change Buyer",
  },
  {
    id: 3,
    type: "highDemand",
    crop: "Onion",
    message: "High demand near your location",
    action: "Increase Price",
  },
];

const getAlertStyle = (type) => {
  switch (type) {
    case "expiry":
      return "border-red-500 bg-red-50 text-red-700";
    case "lowSales":
      return "border-yellow-500 bg-yellow-50 text-yellow-700";
    case "highDemand":
      return "border-green-500 bg-green-50 text-green-700";
    default:
      return "";
  }
};

const getAlertIcon = (type) => {
  switch (type) {
    case "expiry":
      return "⏳";
    case "lowSales":
      return "📉";
    case "highDemand":
      return "🔥";
    default:
      return "ℹ️";
  }
};

const Alerts = () => {
  return (
    <Farmerlayout>
      <h1 className="text-2xl font-bold text-gray-800 mb-6">
        🚨 Alerts
      </h1>

      {mockAlerts.length === 0 ? (
        <div className="bg-white p-10 rounded-xl shadow text-center text-gray-500">
          No alerts right now. All good! ✅
        </div>
      ) : (
        <div className="space-y-6">
          {mockAlerts.map((alert) => (
            <div
              key={alert.id}
              className={`border-l-4 rounded-xl shadow p-6 flex justify-between items-center ${getAlertStyle(
                alert.type
              )}`}
            >
              {/* Left */}
              <div className="flex items-center gap-4">
                <span className="text-3xl">
                  {getAlertIcon(alert.type)}
                </span>

                <div>
                  <h3 className="font-semibold text-lg">
                    {alert.crop}
                  </h3>
                  <p className="text-sm">{alert.message}</p>
                </div>
              </div>

              {/* Right */}
              <button className="px-5 py-2 rounded-lg bg-white border hover:bg-gray-100 text-sm font-medium">
                {alert.action}
              </button>
            </div>
          ))}
        </div>
      )}
    </Farmerlayout>
  );
};

export default Alerts;

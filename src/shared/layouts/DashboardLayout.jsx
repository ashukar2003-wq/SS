import { useState } from "react";
import { Outlet, useNavigate } from "react-router-dom";
import { Header, Sidebar } from "../components/layout";

/**
 * Restaurant Management Dashboard Layout
 * Exact replica of the screenshot
 */
export default function DashboardLayout() {
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);

  const navigate = useNavigate();
  const isLoggedIn = localStorage.getItem("manual_auth") === "true";

  if (!isLoggedIn) {
    navigate("/login", { replace: true });
    return null;
  }

  return (
    <div className="flex h-screen bg-[#FFF7F4]">
      {/* ================= MOBILE SIDEBAR ================= */}
      {isMobileSidebarOpen && (
        <div className="fixed inset-0 z-40 md:hidden">
          <div
            className="absolute inset-0 bg-black/50"
            onClick={() => setIsMobileSidebarOpen(false)}
          />
          <div className="relative w-72 h-full bg-white shadow-xl">
            <Sidebar isCollapsed={false} isMobile />
          </div>
        </div>
      )}

      {/* ================= DESKTOP SIDEBAR ================= */}
      <div className="hidden md:flex">
        <Sidebar
          isCollapsed={isSidebarCollapsed}
          onToggle={() => setIsSidebarCollapsed(!isSidebarCollapsed)}
        />
      </div>

      {/* ================= MAIN CONTENT ================= */}
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header
          onSidebarToggle={() => setIsSidebarCollapsed(!isSidebarCollapsed)}
          onMobileSidebarToggle={() =>
            setIsMobileSidebarOpen(!isMobileSidebarOpen)
          }
        />

        <main className="flex-1 overflow-y-auto p-6">
          <div className="max-w-7xl mx-auto space-y-8">

            {/* ================= PAGE HEADER ================= */}
            <div>
              <h1 className="text-2xl font-semibold text-gray-900">
                Restaurant Management Dashboard
              </h1>
              <p className="text-gray-500 mt-1">
                Real-time overview of orders, revenue & staff
              </p>
            </div>

            {/* ================= TOP ROW KPI CARDS ================= */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {/* Today's Revenue */}
              <div className="bg-white rounded-2xl border border-[#F2E8E5] p-5 shadow-sm">
                <p className="text-sm text-gray-500">Today's Revenue</p>
                <p className="text-3xl font-semibold mt-2">$987</p>
                <p className="text-xs text-gray-400 mt-1">+22% from yesterday</p>
              </div>

              {/* Total Orders */}
              <div className="bg-white rounded-2xl border border-[#F2E8E5] p-5 shadow-sm">
                <p className="text-sm text-gray-500">Total Orders</p>
                <p className="text-3xl font-semibold mt-2">22.1K</p>
                <p className="text-xs text-gray-400 mt-1">+17% from last month</p>
              </div>

              {/* Active Orders */}
              <div className="bg-white rounded-2xl border border-[#F2E8E5] p-5 shadow-sm">
                <p className="text-sm text-gray-500">Active Orders</p>
                <p className="text-3xl font-semibold mt-2">17.1K</p>
                <p className="text-xs text-gray-400 mt-1">-19% from last week</p>
              </div>

              {/* POS Overview */}
              <div className="bg-white rounded-2xl border border-[#F2E8E5] p-5 shadow-sm">
                <p className="text-sm text-gray-500">POS Overview</p>
                <div className="flex items-center justify-between mt-2">
                  <div>
                    <p className="text-xl font-semibold">$76</p>
                    <p className="text-xs text-gray-400">Avg Value</p>
                  </div>
                  <div className="text-right">
                    <p className="text-xl font-semibold">165</p>
                    <p className="text-xs text-gray-400">Total Bill</p>
                  </div>
                </div>
                <div className="mt-3 pt-3 border-t border-gray-100">
                  <p className="text-xs text-gray-500">Pick Hour</p>
                  <p className="text-sm font-medium">9.00 AM</p>
                </div>
              </div>
            </div>

            {/* ================= SECOND ROW ================= */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

              {/* Average Monthly Income */}
              <div className="bg-white rounded-2xl border border-[#F2E8E5] p-6">
                <h3 className="font-medium text-gray-800 mb-4">
                  Average Monthly Income
                </h3>
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <div>
                      <p className="text-2xl font-bold text-gray-900">$935,577</p>
                      <p className="text-sm text-gray-500">Monthly</p>
                    </div>
                    <div className="text-right">
                      <p className="text-2xl font-bold text-gray-900">$39K</p>
                      <p className="text-sm text-gray-500">Yearly</p>
                    </div>
                  </div>
                  
                  {/* Chart Legend */}
                  <div className="space-y-2 mt-6">
                    <div className="flex items-center">
                      <div className="w-3 h-3 rounded-full bg-orange-500 mr-2"></div>
                      <span className="text-sm text-gray-600">Chicken Wings: 94%</span>
                    </div>
                    <div className="flex items-center">
                      <div className="w-3 h-3 rounded-full bg-orange-400 mr-2"></div>
                      <span className="text-sm text-gray-600">Margherita Pizza: 82%</span>
                    </div>
                    <div className="flex items-center">
                      <div className="w-3 h-3 rounded-full bg-orange-300 mr-2"></div>
                      <span className="text-sm text-gray-600">Beef Burger: 77%</span>
                    </div>
                    <div className="flex items-center">
                      <div className="w-3 h-3 rounded-full bg-orange-200 mr-2"></div>
                      <span className="text-sm text-gray-600">French Fries: 33%</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Bar Chart Section */}
              <div className="bg-white rounded-2xl border border-[#F2E8E5] p-6">
                <h3 className="font-medium text-gray-800 mb-6">
                  Payment Methods
                </h3>
                
                {/* Bar Chart */}
                <div className="space-y-4">
                  <div>
                    <div className="flex justify-between text-sm mb-1">
                      <span className="text-gray-600">Card</span>
                      <span className="font-medium">20%</span>
                    </div>
                    <div className="w-full h-4 bg-gray-100 rounded-full overflow-hidden">
                      <div 
                        className="h-full bg-orange-500 rounded-full"
                        style={{ width: '20%' }}
                      ></div>
                    </div>
                  </div>
                  
                  <div>
                    <div className="flex justify-between text-sm mb-1">
                      <span className="text-gray-600">Online</span>
                      <span className="font-medium">10%</span>
                    </div>
                    <div className="w-full h-4 bg-gray-100 rounded-full overflow-hidden">
                      <div 
                        className="h-full bg-orange-400 rounded-full"
                        style={{ width: '10%' }}
                      ></div>
                    </div>
                  </div>
                </div>

                {/* Staff On Duty */}
                <div className="mt-8">
                  <h4 className="font-medium text-gray-800 mb-4">Staff On Duty</h4>
                  <div className="space-y-3">
                    {[
                      { name: "Albert Flores", role: "Lead Operations", rating: 9 },
                      { name: "Guy Hawkins", role: "Cooker", rating: 6 },
                      { name: "Ronald Richards", role: "Sales Manager", rating: 7 },
                      { name: "David Miller", role: "Chef", rating: 4 },
                      { name: "Michael Brown", role: "Server", rating: 2 },
                    ].map((staff) => (
                      <div key={staff.name} className="flex items-center justify-between">
                        <div>
                          <p className="text-sm font-medium text-gray-900">{staff.name}</p>
                          <p className="text-xs text-gray-500">{staff.role}</p>
                        </div>
                        <div className="flex items-center">
                          <div className="flex">
                            {[...Array(10)].map((_, i) => (
                              <div
                                key={i}
                                className={`w-2 h-2 rounded-full mx-0.5 ${
                                  i < staff.rating ? "bg-green-500" : "bg-gray-200"
                                }`}
                              />
                            ))}
                          </div>
                          <span className="text-xs font-medium text-gray-700 ml-2">
                            {staff.rating}/10
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Recent Orders */}
              <div className="bg-white rounded-2xl border border-[#F2E8E5] overflow-hidden">
                <div className="px-6 py-4 border-b border-gray-200">
                  <h3 className="font-medium text-gray-800">Recent Orders</h3>
                </div>
                
                <table className="w-full">
                  <thead className="bg-gray-50">
                    <tr className="text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      <th className="px-6 py-3">ORDER ID</th>
                      <th>ORDER NAME</th>
                      <th>TIME</th>
                      <th>AMOUNT</th>
                      <th>STATUS</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200">
                    {[
                      { id: "01", name: "Beef Burger", time: "2.07 PM", amount: "$97.96", status: "Active" },
                      { id: "02", name: "Caesar Salad", time: "12.44 PM", amount: "$76.56", status: "Completed" },
                      { id: "03", name: "Margherita Pizza", time: "12.24 PM", amount: "$98.87", status: "Active" },
                      { id: "04", name: "Grilled Salmon", time: "11.00 AM", amount: "$87.38", status: "Canceled" },
                      { id: "05", name: "Chicken Wings", time: "9.00 AM", amount: "$97.56", status: "Completed" },
                      { id: "06", name: "French Fries", time: "8.00 AM", amount: "$36.00", status: "Completed" },
                    ].map((order) => (
                      <tr key={order.id} className="hover:bg-gray-50">
                        <td className="px-6 py-4 text-sm font-medium text-gray-900">{order.id}</td>
                        <td className="py-4 text-sm text-gray-900">{order.name}</td>
                        <td className="py-4 text-sm text-gray-500">{order.time}</td>
                        <td className="py-4 text-sm text-gray-900 font-medium">{order.amount}</td>
                        <td className="py-4">
                          <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                            order.status === "Completed" 
                              ? "bg-green-100 text-green-800"
                              : order.status === "Active"
                              ? "bg-orange-100 text-orange-800"
                              : "bg-red-100 text-red-800"
                          }`}>
                            {order.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* ================= BOTTOM SECTION ================= */}
            <div className="bg-white rounded-2xl border border-[#F2E8E5] p-6">
              <h3 className="font-medium text-gray-800 mb-6">
                Top Categories
              </h3>
              
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                {[
                  { name: "Chicken Wings", percent: "94%", color: "bg-orange-500" },
                  { name: "Margherita Pizza", percent: "82%", color: "bg-orange-400" },
                  { name: "Beef Burger", percent: "77%", color: "bg-orange-300" },
                  { name: "French Fries", percent: "33%", color: "bg-orange-200" },
                ].map((category) => (
                  <div key={category.name} className="text-center">
                    <div className="relative w-24 h-24 mx-auto mb-3">
                      <svg className="w-full h-full" viewBox="0 0 100 100">
                        <circle
                          cx="50"
                          cy="50"
                          r="40"
                          fill="none"
                          stroke="#f3f4f6"
                          strokeWidth="10"
                        />
                        <circle
                          cx="50"
                          cy="50"
                          r="40"
                          fill="none"
                          stroke={category.color === "bg-orange-500" ? "#f97316" : 
                                 category.color === "bg-orange-400" ? "#fb923c" : 
                                 category.color === "bg-orange-300" ? "#fdba74" : "#fed7aa"}
                          strokeWidth="10"
                          strokeLinecap="round"
                          strokeDasharray={`${category.percent.replace('%', '')} 100`}
                          transform="rotate(-90 50 50)"
                        />
                      </svg>
                      <div className="absolute inset-0 flex items-center justify-center">
                        <span className="text-xl font-bold text-gray-900">{category.percent}</span>
                      </div>
                    </div>
                    <p className="text-sm font-medium text-gray-900">{category.name}</p>
                  </div>
                ))}
              </div>
            </div>

            <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
}
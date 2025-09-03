import { Users, CreditCard, Calendar, Users2 } from "lucide-react";

export default function Achievements() {
  const stats = [
    { id: 1, name: "Members", value: "2,245,341", icon: Users },
    { id: 2, name: "Clubs", value: "46,328", icon: Users2 },
    { id: 3, name: "Event Bookings", value: "828,867", icon: Calendar },
    { id: 4, name: "Payments", value: "1,926,436", icon: CreditCard },
  ];

  return (
    <section className="bg-gray-100 py-12"> {/* ✅ bg-gray-100 added */}
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
        
        {/* Left Text Section */}
        <div>
          <h2 className="text-3xl font-bold text-gray-800">
            Helping a local <span className="text-green-600">business reinvent itself</span>
          </h2>
          <p className="mt-3 text-gray-600">
            We reached here with our hard work and dedication
          </p>
        </div>

        {/* Right Stats Section */}
        <div className="grid grid-cols-2 gap-8">
          {stats.map((stat) => (
            <div key={stat.id} className="flex items-center space-x-3">
              <stat.icon className="w-8 h-8 text-green-600" />
              <div>
                <p className="text-2xl font-bold text-gray-800">{stat.value}</p>
                <p className="text-sm text-gray-500">{stat.name}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

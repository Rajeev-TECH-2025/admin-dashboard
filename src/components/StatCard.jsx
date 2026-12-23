import {
  IndianRupee,
  ShoppingBag,
  Users,
  Package,
  TrendingUp
} from "lucide-react";

const icons = {
  IndianRupee,
  ShoppingBag,
  Users,
  Package
};

function StatCard({ title, value, change, icon }) {
  const Icon = icons[icon] || TrendingUp;

  return (
    <div className="stat-card">
      <div className="stat-top">
        <span>{title}</span>
        <div className="stat-icon">
          <Icon size={21} />
        </div>
      </div>

      <h2>{value}</h2>

      <p className="stat-change">
        <TrendingUp size={15} />
        {change}
        <span> vs last month</span>
      </p>
    </div>
  );
}

export default StatCard;
// Stat Card Component for Dashboard
import './StatCard.css';

interface StatCardProps {
  title: string;
  value: string | number;
  icon?: string;
  trend?: string;
  trendValue?: string;
}

export const StatCard = ({ title, value, icon, trend, trendValue }: StatCardProps) => {
  return (
    <div className="stat-card">
      <div className="stat-card-content">
        <div className="stat-card-info">
          <h3 className="stat-card-title">{title}</h3>
          <p className="stat-card-value">{value}</p>
          {trend && trendValue && (
            <span className={`stat-card-trend trend-${trend}`}>
              {trend === 'up' ? '↑' : '↓'} {trendValue}
            </span>
          )}
        </div>
        {icon && (
          <div className="stat-card-icon">
            <span>{icon}</span>
          </div>
        )}
      </div>
    </div>
  );
};


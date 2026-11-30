import { calculateDailyPoints } from '@/utils/points';

interface DailyPointsProps {
  dailyPoints: number;
}

export function DailyPoints({ dailyPoints }: DailyPointsProps) {
  // If dailyPoints is 0, calculate based on current date
  const points = dailyPoints === 0 ? calculateDailyPoints(new Date()) : dailyPoints;
  const formattedPoints = points > 1000 ? `${Math.round(points / 1000)}K` : points;

  return (
    <div className="bg-white rounded-xl p-4 shadow-sm">
      <h2 className="text-[13px] font-medium text-gray-900">Daily Points</h2>
      <div className="text-[13px] text-gray-500 mt-1">
        {formattedPoints}
      </div>
    </div>
  );
} 
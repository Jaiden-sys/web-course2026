'use client';
import { useStatsController } from '../../controllers/useStatsController.js';
import StatsView from '../../views/StatsView.jsx';
export default function Stats() {
  return <StatsView {...useStatsController()} />;
}

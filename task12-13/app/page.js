'use client';
import { useHomeController } from '../controllers/useHomeController.js';
import HomeView from '../views/HomeView.jsx';
export default function Home() {
  return <HomeView {...useHomeController()} />;
}

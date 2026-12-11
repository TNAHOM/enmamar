import LandingPage from "@/components/landingPage/LandingPage";
import { Clock } from "lucide-react";

export default function Home() {
  return (
    <div className="bg-gray-50 min-h-screen">
      <LandingPage />

      <div className="w-full py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-start">
            <div className="-rotate-3 inline-flex items-center gap-3 rounded-lg bg-gradient-to-br from-purple-700 via-purpleStandard to-purple-900 px-6 py-4 text-white shadow-lg">
              <Clock className="w-7 h-7" />
              <h2 className="text-2xl font-light">Coming Soon</h2>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

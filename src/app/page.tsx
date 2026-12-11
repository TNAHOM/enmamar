import LandingPage from "@/components/landingPage/LandingPage";
import { Clock } from "lucide-react";

export default function Home() {
  return (
    <div className="bg-gray-50 min-h-screen">
      <LandingPage />

      <div className="w-full py-12">
        <div className="w-5/6 sm:w-5/6 mx-auto px-4 lg:px-8 pb-8">
          <div className="rounded-3xl bg-gradient-to-br from-purple-700 via-purpleStandard to-purple-900 px-6 py-16 sm:py-20 text-center text-white">
            <div className="flex items-center justify-center gap-3">
              <Clock className="w-8 h-8 sm:w-10 sm:h-10" />
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold">
                Coming Soon
              </h2>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

import LandingPage from "@/components/landingPage/LandingPage";
import { Clock } from "lucide-react";

export default function Home() {
  return (
    <div className="bg-gray-50 min-h-screen">
      <LandingPage />

      <div className="w-full space-y-8 py-12">
        <div className="w-5/6 sm:w-5/6 mx-auto px-4 lg:px-8 pb-8">
          <div className="flex flex-col sm:flex-row items-baseline justify-between mb-8">
            <div>
              <h2 className="text-3xl font-bold tracking-tight md:text-4xl">
                Explore{" "}
                <span className="text-purple-600 bg-gradient-to-r from-purple-600 to-indigo-600 bg-clip-text text-transparent">
                  Courses
                </span>
              </h2>
              <p className="mt-2 text-gray-500 max-w-2xl">
                Browse through a diverse selection of courses designed to
                elevate your skills.
              </p>
            </div>
          </div>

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

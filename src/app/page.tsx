import { FeatureCard } from "@/components";

const features = [
  {
    title: "Smart Routing",
    description:
      "Optimize your delivery routes with AI-powered logistics planning that saves time and fuel.",
    iconColor: "text-orange-500 bg-orange-100",
  },
  {
    title: "Real-Time Tracking",
    description:
      "Monitor your fleet in real time with live GPS tracking and instant status updates.",
    iconColor: "text-blue-500 bg-blue-100",
  },
  {
    title: "Analytics Dashboard",
    description:
      "Gain actionable insights with comprehensive analytics and performance reporting.",
    iconColor: "text-violet-500 bg-violet-100",
  },
];

const stats = [
  { value: "100+", label: "Users" },
  { value: "50+", label: "Features" },
  { value: "99.9%", label: "Uptime" },
];

const footerLinks = [
  { label: "About", href: "#" },
  { label: "Features", href: "#features" },
  { label: "Contact", href: "#" },
  { label: "Privacy", href: "#" },
];

function TruckIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2" />
      <path d="M15 18H9" />
      <path d="M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.624l-3.48-4.35A1 1 0 0 0 17.52 8H14" />
      <circle cx="17" cy="18" r="2" />
      <circle cx="7" cy="18" r="2" />
    </svg>
  );
}

function MapIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M14.106 5.553a2 2 0 0 0 1.788 0l3.659-1.83A1 1 0 0 1 21 4.619v12.764a1 1 0 0 1-.553.894l-4.553 2.277a2 2 0 0 1-1.788 0l-4.212-2.106a2 2 0 0 0-1.788 0l-3.659 1.83A1 1 0 0 1 3 19.381V6.618a1 1 0 0 1 .553-.894l4.553-2.277a2 2 0 0 1 1.788 0z" />
      <path d="M15 5.764v15" />
      <path d="M9 3.236v15" />
    </svg>
  );
}

function ChartIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M3 3v16a2 2 0 0 0 2 2h16" />
      <path d="m19 9-5 5-4-4-3 3" />
    </svg>
  );
}

const featureIcons = [TruckIcon, MapIcon, ChartIcon];

export default function Home() {
  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-50 focus:bg-white focus:px-4 focus:py-2 focus:rounded-lg focus:text-emerald-600 focus:font-semibold"
      >
        Skip to content
      </a>

      {/* Hero */}
      <header className="bg-gradient-to-r from-emerald-500 to-blue-500 text-white">
        <div className="max-w-7xl mx-auto px-4 py-20 md:py-28 lg:py-32 text-center">
          <p className="text-lg font-semibold tracking-wide uppercase mb-4">
            Truckast
          </p>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
            Smarter Logistics, Delivered
          </h1>
          <p className="text-lg md:text-xl text-white/90 max-w-2xl mx-auto mb-10">
            The all-in-one platform for fleet management, route optimization,
            and real-time delivery tracking.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="#cta"
              className="w-full sm:w-auto bg-orange-500 hover:bg-orange-600 text-white font-semibold rounded-lg px-6 py-3 transition-colors focus:outline-2 focus:outline-offset-2 focus:outline-white"
            >
              Get Started
            </a>
            <a
              href="#features"
              className="w-full sm:w-auto border border-white text-white hover:bg-white/10 font-semibold rounded-lg px-6 py-3 transition-colors focus:outline-2 focus:outline-offset-2 focus:outline-white"
            >
              Learn More
            </a>
          </div>
        </div>
      </header>

      <main id="main-content">
        {/* Features */}
        <section id="features" className="bg-slate-50 py-16 md:py-20 lg:py-24">
          <div className="max-w-7xl mx-auto px-4">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-700 text-center mb-4">
              Why Truckast?
            </h2>
            <p className="text-slate-600 text-center max-w-2xl mx-auto mb-12">
              Everything you need to manage your fleet efficiently and deliver on
              time, every time.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {features.map((feature, i) => {
                const Icon = featureIcons[i];
                return (
                  <FeatureCard
                    key={feature.title}
                    icon={
                      <div
                        className={`w-12 h-12 rounded-lg flex items-center justify-center ${feature.iconColor}`}
                      >
                        <Icon />
                      </div>
                    }
                    title={feature.title}
                    description={feature.description}
                  />
                );
              })}
            </div>
          </div>
        </section>

        {/* Stats */}
        <section id="stats" className="py-16 md:py-20">
          <div className="max-w-7xl mx-auto px-4">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
              {stats.map((stat) => (
                <div key={stat.label}>
                  <p className="text-emerald-500 font-bold text-4xl md:text-5xl mb-2">
                    {stat.value}
                  </p>
                  <p className="text-slate-600 text-lg">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section
          id="cta"
          className="bg-gradient-to-r from-orange-500 to-amber-500 text-white py-16 md:py-20"
        >
          <div className="max-w-7xl mx-auto px-4 text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Ready to get started?
            </h2>
            <p className="text-lg text-white/90 max-w-xl mx-auto mb-8">
              Join hundreds of logistics teams already using Truckast to
              streamline operations.
            </p>
            <a
              href="#"
              className="inline-block bg-white text-orange-500 hover:bg-white/90 font-semibold rounded-lg px-8 py-3 transition-colors focus:outline-2 focus:outline-offset-2 focus:outline-white"
            >
              Sign Up Free
            </a>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-slate-800 text-white py-12">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <p className="font-semibold text-lg">Truckast</p>
            <nav aria-label="Footer navigation">
              <ul className="flex flex-wrap justify-center gap-6">
                {footerLinks.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="text-blue-500 hover:text-blue-400 transition-colors focus:outline-2 focus:outline-offset-2 focus:outline-blue-400"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
          <div className="border-t border-slate-700 mt-8 pt-8 text-center text-slate-400 text-sm">
            <p>&copy; {new Date().getFullYear()} Truckast. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </>
  );
}

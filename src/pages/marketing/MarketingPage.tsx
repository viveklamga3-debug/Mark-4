import { Link } from "react-router-dom";
import { Button } from "../../components/ui/button";
import { AdUnit } from "../../components/ads/AdUnit";
import { CheckCircle2, ArrowRight, Zap, Shield, Globe } from "lucide-react";
import { motion } from "motion/react";

export function MarketingPage() {
  return (
    <div className="min-h-screen bg-white font-sans text-neutral-900">
      {/* Navigation */}
      <nav className="border-b border-neutral-100 bg-white/80 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="h-8 w-8 bg-emerald-600 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-xl">C</span>
            </div>
            <span className="font-bold text-xl tracking-tight">CLIENTLY</span>
          </div>
          <div className="flex items-center gap-4">
            <Link
              to="/login"
              className="text-sm font-medium text-neutral-600 hover:text-emerald-600 transition-colors"
            >
              Log in
            </Link>
            <Button asChild size="sm" className="rounded-full px-6">
              <Link to="/login">Get Started Free</Link>
            </Button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-24 pb-16 sm:pt-32 sm:pb-24 lg:pb-32 overflow-hidden relative">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-emerald-50 via-white to-white"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-5xl sm:text-7xl font-extrabold tracking-tight text-neutral-900 mb-8 leading-[1.1]"
          >
            The free client portal <br className="hidden sm:block" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-600 to-emerald-400">
              for modern freelancers.
            </span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="mt-6 text-lg sm:text-xl text-neutral-600 max-w-2xl mx-auto mb-10 leading-relaxed"
          >
            Share files, send invoices, and collect feedback in one branded
            space. No subscriptions. No paid plans. 100% free forever.
          </motion.p>
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="flex flex-col sm:flex-row justify-center gap-4"
          >
            <Button
              asChild
              size="lg"
              className="rounded-full h-14 px-8 text-base"
            >
              <Link to="/login">
                Start for free <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
            <Button
              asChild
              variant="outline"
              size="lg"
              className="rounded-full h-14 px-8 text-base border-neutral-200 hover:bg-emerald-50 hover:text-emerald-700 hover:border-emerald-200"
            >
              <a href="#features">See how it works</a>
            </Button>
          </motion.div>
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="mt-6 text-sm text-neutral-500"
          >
            Monetized by unobtrusive ads shown{" "}
            <span className="font-medium text-emerald-700">only to you</span>.
            Your clients never see ads.
          </motion.p>
        </div>
      </section>

      <AdUnit
        slotId="marketing-hero-bottom"
        format="auto"
        className="max-w-4xl mx-auto my-12"
      />

      {/* Features Section */}
      <section
        id="features"
        className="py-24 bg-neutral-50 border-y border-neutral-100"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl mb-4">
              Everything you need to look professional
            </h2>
            <p className="text-lg text-neutral-600 max-w-2xl mx-auto">
              Cliently gives you the tools to manage your freelance business
              without the monthly overhead.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: Globe,
                title: "Branded Portals",
                description:
                  "Custom colors and logos. Your clients see your brand, not ours.",
              },
              {
                icon: Zap,
                title: "File Sharing",
                description:
                  "Upload deliverables securely. 5GB of free storage included.",
              },
              {
                icon: Shield,
                title: "Invoicing & Feedback",
                description:
                  "Generate PDF invoices and collect client feedback in one place.",
              },
            ].map((feature, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="bg-white p-8 rounded-2xl shadow-sm border border-neutral-100 hover:shadow-md hover:border-emerald-100 transition-all"
              >
                <div className="h-12 w-12 bg-emerald-50 rounded-xl flex items-center justify-center mb-6">
                  <feature.icon className="h-6 w-6 text-emerald-600" />
                </div>
                <h3 className="text-xl font-semibold mb-3">{feature.title}</h3>
                <p className="text-neutral-600 leading-relaxed">
                  {feature.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* How it's free section */}
      <section className="py-24 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl mb-6">
              How is it 100% free?
            </h2>
            <p className="text-lg text-neutral-600 mb-8 leading-relaxed">
              We believe freelancers shouldn't have to pay $30/mo just to share
              files professionally. Cliently is supported by Google AdSense. We
              show small, unobtrusive ads on your dashboard.
            </p>
            <div className="bg-emerald-50 p-6 rounded-2xl border border-emerald-100 inline-flex items-center gap-3 text-left">
              <CheckCircle2 className="h-6 w-6 text-emerald-600 shrink-0" />
              <div>
                <p className="font-semibold text-emerald-900">The Golden Rule</p>
                <p className="text-emerald-700 text-sm">
                  Ads are ONLY shown to you. Your clients will NEVER see an ad on
                  their portal.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <AdUnit
        slotId="marketing-footer-top"
        format="auto"
        className="max-w-4xl mx-auto my-12"
      />

      {/* Footer */}
      <footer className="bg-neutral-900 text-neutral-400 py-12 border-t border-neutral-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-2">
            <div className="h-8 w-8 bg-emerald-600 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-xl">C</span>
            </div>
            <span className="font-bold text-xl tracking-tight text-white">
              CLIENTLY
            </span>
          </div>
          <p className="text-sm">
            © {new Date().getFullYear()} Cliently. All rights reserved.
          </p>
          <div className="flex gap-6 text-sm">
            <a href="#" className="hover:text-white transition-colors">
              Privacy
            </a>
            <a href="#" className="hover:text-white transition-colors">
              Terms
            </a>
            <Link to="/blog" className="hover:text-white transition-colors">
              Blog
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}

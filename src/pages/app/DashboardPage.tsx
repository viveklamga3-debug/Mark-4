import { trpc } from "../../lib/trpc";
import { AdUnit } from "../../components/ads/AdUnit";
import { FolderKanban, Users, FileText, Activity } from "lucide-react";
import { Link } from "react-router-dom";
import { motion } from "motion/react";

export function DashboardPage() {
  const { data: profile } = trpc.profile.get.useQuery();
  const { data: projects } = trpc.project.list.useQuery();
  const { data: clients } = trpc.client.list.useQuery();

  const activeProjects = projects?.filter((p) => p.status === "active") || [];
  const storageUsedGB = (
    (profile?.storage_used || 0) /
    (1024 * 1024 * 1024)
  ).toFixed(2);

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 }
  };

  return (
    <div className="space-y-8">
      <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-3xl font-bold tracking-tight text-neutral-900">Dashboard</h1>
        <p className="text-neutral-500">
          Welcome back, {profile?.name || "Freelancer"}
        </p>
      </motion.div>

      <motion.div 
        variants={container}
        initial="hidden"
        animate="show"
        className="grid gap-4 md:grid-cols-2 lg:grid-cols-4"
      >
        <motion.div variants={item} className="rounded-xl border border-neutral-200 bg-white p-6 shadow-sm hover:shadow-md transition-shadow">
          <div className="flex items-center gap-4">
            <div className="rounded-lg bg-emerald-50 p-3">
              <FolderKanban className="h-6 w-6 text-emerald-600" />
            </div>
            <div>
              <p className="text-sm font-medium text-neutral-500">
                Active Projects
              </p>
              <h3 className="text-2xl font-bold text-neutral-900">{activeProjects.length}</h3>
            </div>
          </div>
        </motion.div>
        <motion.div variants={item} className="rounded-xl border border-neutral-200 bg-white p-6 shadow-sm hover:shadow-md transition-shadow">
          <div className="flex items-center gap-4">
            <div className="rounded-lg bg-emerald-50 p-3">
              <Users className="h-6 w-6 text-emerald-600" />
            </div>
            <div>
              <p className="text-sm font-medium text-neutral-500">
                Total Clients
              </p>
              <h3 className="text-2xl font-bold text-neutral-900">{clients?.length || 0}</h3>
            </div>
          </div>
        </motion.div>
        <motion.div variants={item} className="rounded-xl border border-neutral-200 bg-white p-6 shadow-sm hover:shadow-md transition-shadow">
          <div className="flex items-center gap-4">
            <div className="rounded-lg bg-emerald-50 p-3">
              <FileText className="h-6 w-6 text-emerald-600" />
            </div>
            <div>
              <p className="text-sm font-medium text-neutral-500">
                Storage Used
              </p>
              <h3 className="text-2xl font-bold text-neutral-900">{storageUsedGB} GB</h3>
            </div>
          </div>
        </motion.div>
        <motion.div variants={item} className="rounded-xl border border-neutral-200 bg-white p-6 shadow-sm hover:shadow-md transition-shadow">
          <div className="flex items-center gap-4">
            <div className="rounded-lg bg-emerald-50 p-3">
              <Activity className="h-6 w-6 text-emerald-600" />
            </div>
            <div>
              <p className="text-sm font-medium text-neutral-500">
                Recent Activity
              </p>
              <h3 className="text-2xl font-bold text-neutral-900">--</h3>
            </div>
          </div>
        </motion.div>
      </motion.div>

      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 }}>
        <AdUnit slotId="dashboard-leaderboard" format="auto" className="my-8" />
      </motion.div>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="grid gap-8 md:grid-cols-2"
      >
        <div className="rounded-xl border border-neutral-200 bg-white shadow-sm overflow-hidden">
          <div className="border-b border-neutral-200 px-6 py-4 bg-neutral-50/50">
            <h2 className="text-lg font-semibold text-neutral-900">Recent Projects</h2>
          </div>
          <div className="divide-y divide-neutral-100">
            {projects?.slice(0, 5).map((project) => (
              <Link
                key={project.id}
                to={`/projects/${project.id}`}
                className="flex items-center justify-between px-6 py-4 hover:bg-emerald-50/50 transition-colors group"
              >
                <div>
                  <p className="font-medium text-neutral-900 group-hover:text-emerald-700 transition-colors">
                    {project.title}
                  </p>
                  <p className="text-sm text-neutral-500">
                    {project.clients?.name}
                  </p>
                </div>
                <span
                  className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                    project.status === "active"
                      ? "bg-emerald-100 text-emerald-800"
                      : "bg-neutral-100 text-neutral-800"
                  }`}
                >
                  {project.status}
                </span>
              </Link>
            ))}
            {projects?.length === 0 && (
              <div className="px-6 py-8 text-center text-neutral-500">
                No projects yet. Create one to get started.
              </div>
            )}
          </div>
        </div>

        <div className="rounded-xl border border-neutral-200 bg-white shadow-sm overflow-hidden">
          <div className="border-b border-neutral-200 px-6 py-4 bg-neutral-50/50">
            <h2 className="text-lg font-semibold text-neutral-900">Recent Activity</h2>
          </div>
          <div className="p-6 text-center text-neutral-500 flex flex-col items-center justify-center h-48">
            <Activity className="h-8 w-8 text-neutral-300 mb-2" />
            <p>Activity feed coming soon.</p>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

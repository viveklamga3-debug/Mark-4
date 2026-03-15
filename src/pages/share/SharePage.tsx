import { useParams } from "react-router-dom";
import { trpc } from "../../lib/trpc";
import {
  FileText,
  MessageSquare,
  Paperclip,
  Activity,
  Download,
} from "lucide-react";
import * as Tabs from "@radix-ui/react-tabs";
import { Button } from "../../components/ui/button";
import React, { useState } from "react";
import { motion } from "motion/react";

export function SharePage() {
  const { token } = useParams<{ token: string }>();
  const { data: project, isLoading } = trpc.project.getByShareToken.useQuery(
    { token: token! },
    { enabled: !!token },
  );
  const [feedback, setFeedback] = useState("");
  const [name, setName] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const createFeedback = trpc.feedback.create.useMutation();

  if (isLoading)
    return (
      <div className="flex justify-center items-center h-screen bg-neutral-50">
        <motion.div 
          animate={{ rotate: 360 }} 
          transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
          className="h-8 w-8 border-4 border-emerald-600 border-t-transparent rounded-full"
        />
      </div>
    );
  if (!project)
    return (
      <div className="flex justify-center items-center h-screen bg-neutral-50 text-neutral-500">
        Portal not found or invalid link.
      </div>
    );

  const profile = project.profiles;
  const brandColor = profile?.brand_color || "#059669"; // Default to emerald-600

  const handleFeedbackSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      await createFeedback.mutateAsync({
        project_id: project.id,
        client_name: name || project.clients?.name || "Anonymous",
        body: feedback,
      });
      setFeedback("");
      alert("Feedback submitted successfully!");
    } catch (error) {
      alert("Failed to submit feedback.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-neutral-50 flex flex-col font-sans">
      {/* Header */}
      <motion.header
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ type: "spring", stiffness: 100, damping: 20 }}
        className="text-white py-8 px-4 sm:px-6 lg:px-8 shadow-md"
        style={{ backgroundColor: brandColor }}
      >
        <div className="max-w-5xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-4">
            {profile?.logo_url ? (
              <img
                src={profile.logo_url}
                alt="Logo"
                className="h-12 w-12 rounded-full object-cover bg-white shadow-sm"
              />
            ) : (
              <div className="h-12 w-12 rounded-full bg-white/20 flex items-center justify-center text-xl font-bold shadow-sm backdrop-blur-sm">
                {profile?.name?.charAt(0) || "F"}
              </div>
            )}
            <div>
              <h1 className="text-2xl font-bold">
                {profile?.name || "Freelancer"}
              </h1>
              <p className="text-white/80 text-sm">Client Portal</p>
            </div>
          </div>
        </div>
      </motion.header>

      {/* Main Content */}
      <main className="flex-1 max-w-5xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-8">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="mb-8"
        >
          <h2 className="text-3xl font-bold text-neutral-900">
            {project.title}
          </h2>
          <p className="text-neutral-500 mt-2">
            Prepared for {project.clients?.name}
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <Tabs.Root
            defaultValue="files"
            className="flex flex-col w-full bg-white rounded-2xl shadow-sm border border-neutral-200 overflow-hidden"
          >
            <Tabs.List className="flex shrink-0 border-b border-neutral-200 bg-neutral-50/50 overflow-x-auto">
              <Tabs.Trigger
                value="files"
                className="px-6 py-4 flex items-center justify-center text-sm font-medium text-neutral-500 hover:text-neutral-900 data-[state=active]:text-neutral-900 data-[state=active]:border-b-2 data-[state=active]:border-neutral-900 outline-none transition-colors whitespace-nowrap"
              >
                <Paperclip className="w-4 h-4 mr-2" /> Files
              </Tabs.Trigger>
              <Tabs.Trigger
                value="invoices"
                className="px-6 py-4 flex items-center justify-center text-sm font-medium text-neutral-500 hover:text-neutral-900 data-[state=active]:text-neutral-900 data-[state=active]:border-b-2 data-[state=active]:border-neutral-900 outline-none transition-colors whitespace-nowrap"
              >
                <FileText className="w-4 h-4 mr-2" /> Invoices
              </Tabs.Trigger>
              <Tabs.Trigger
                value="updates"
                className="px-6 py-4 flex items-center justify-center text-sm font-medium text-neutral-500 hover:text-neutral-900 data-[state=active]:text-neutral-900 data-[state=active]:border-b-2 data-[state=active]:border-neutral-900 outline-none transition-colors whitespace-nowrap"
              >
                <Activity className="w-4 h-4 mr-2" /> Updates
              </Tabs.Trigger>
            </Tabs.List>

            <Tabs.Content value="files" className="p-6 outline-none">
              <h3 className="text-lg font-semibold mb-4 text-neutral-900">
                Project Files
              </h3>
              <div className="space-y-4">
                {project.files?.length > 0 ? (
                  project.files.map((file: any, index: number) => (
                    <motion.div
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.05 }}
                      key={file.id}
                      className="flex items-center justify-between p-4 rounded-xl border border-neutral-200 hover:bg-neutral-50 hover:border-neutral-300 transition-all group"
                    >
                      <div className="flex items-center gap-3">
                        <div className="p-2 bg-neutral-100 rounded-lg group-hover:bg-white transition-colors">
                          <Paperclip className="h-5 w-5 text-neutral-600" />
                        </div>
                        <div>
                          <p className="font-medium text-neutral-900">
                            {file.name}
                          </p>
                          <p className="text-xs text-neutral-500">
                            {(file.size_bytes / 1024 / 1024).toFixed(2)} MB
                          </p>
                        </div>
                      </div>
                      <Button variant="outline" size="sm" className="gap-2">
                        <Download className="h-4 w-4" /> Download
                      </Button>
                    </motion.div>
                  ))
                ) : (
                  <div className="text-center py-12 text-neutral-500 bg-neutral-50 rounded-xl border border-dashed border-neutral-200">
                    No files have been shared yet.
                  </div>
                )}
              </div>
            </Tabs.Content>

            <Tabs.Content value="invoices" className="p-6 outline-none">
              <h3 className="text-lg font-semibold mb-4 text-neutral-900">
                Invoices
              </h3>
              <div className="space-y-4">
                {project.invoices?.length > 0 ? (
                  project.invoices.map((invoice: any, index: number) => (
                    <motion.div
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.05 }}
                      key={invoice.id}
                      className="flex items-center justify-between p-4 rounded-xl border border-neutral-200 hover:bg-neutral-50 hover:border-neutral-300 transition-all"
                    >
                      <div>
                        <p className="font-medium text-neutral-900">
                          Invoice #{invoice.invoice_number}
                        </p>
                        <p className="text-sm text-neutral-500">
                          Due: {new Date(invoice.due_date).toLocaleDateString()}
                        </p>
                      </div>
                      <div className="flex items-center gap-4">
                        <span className="font-semibold text-neutral-900">
                          ${invoice.amount.toFixed(2)}
                        </span>
                        <span
                          className={`px-2.5 py-0.5 rounded-full text-xs font-medium ${
                            invoice.status === "paid"
                              ? "bg-emerald-100 text-emerald-800"
                              : "bg-yellow-100 text-yellow-800"
                          }`}
                        >
                          {invoice.status.toUpperCase()}
                        </span>
                        <Button variant="outline" size="sm">
                          View PDF
                        </Button>
                      </div>
                    </motion.div>
                  ))
                ) : (
                  <div className="text-center py-12 text-neutral-500 bg-neutral-50 rounded-xl border border-dashed border-neutral-200">
                    No invoices have been generated yet.
                  </div>
                )}
              </div>
            </Tabs.Content>

            <Tabs.Content value="updates" className="p-6 outline-none">
              <h3 className="text-lg font-semibold mb-4 text-neutral-900">
                Project Updates
              </h3>
              <div className="space-y-6">
                {project.updates?.length > 0 ? (
                  project.updates.map((update: any, index: number) => (
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.05 }}
                      key={update.id}
                      className="relative pl-6 border-l-2 border-neutral-200 pb-6 last:pb-0"
                    >
                      <div className="absolute -left-[9px] top-0 h-4 w-4 rounded-full bg-white border-2 border-neutral-300" />
                      <p className="text-sm text-neutral-500 mb-1">
                        {new Date(update.created_at).toLocaleDateString()}
                      </p>
                      <h4 className="font-medium text-neutral-900">
                        {update.title}
                      </h4>
                      <p className="text-neutral-600 mt-2 text-sm">
                        {update.body}
                      </p>
                    </motion.div>
                  ))
                ) : (
                  <div className="text-center py-12 text-neutral-500 bg-neutral-50 rounded-xl border border-dashed border-neutral-200">
                    No updates have been posted yet.
                  </div>
                )}
              </div>
            </Tabs.Content>
          </Tabs.Root>
        </motion.div>

        {/* Feedback Section */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="mt-12 bg-white rounded-2xl shadow-sm border border-neutral-200 p-6"
        >
          <div className="flex items-center gap-3 mb-6">
            <div className="p-2 bg-neutral-100 rounded-lg">
              <MessageSquare className="h-5 w-5 text-neutral-900" />
            </div>
            <h3 className="text-xl font-semibold text-neutral-900">
              Leave Feedback
            </h3>
          </div>
          <form onSubmit={handleFeedbackSubmit} className="space-y-4">
            <div>
              <label
                htmlFor="name"
                className="block text-sm font-medium text-neutral-700 mb-1"
              >
                Your Name
              </label>
              <input
                id="name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder={project.clients?.name || "Your name"}
                className="w-full rounded-md border border-neutral-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-neutral-900 transition-shadow"
              />
            </div>
            <div>
              <label
                htmlFor="feedback"
                className="block text-sm font-medium text-neutral-700 mb-1"
              >
                Message
              </label>
              <textarea
                id="feedback"
                required
                rows={4}
                value={feedback}
                onChange={(e) => setFeedback(e.target.value)}
                placeholder="Share your thoughts, requests, or feedback on the project..."
                className="w-full rounded-md border border-neutral-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-neutral-900 resize-none transition-shadow"
              />
            </div>
            <Button
              type="submit"
              disabled={submitting}
              className="w-full sm:w-auto hover:opacity-90 transition-opacity"
              style={{ backgroundColor: brandColor, color: '#ffffff' }}
            >
              {submitting ? "Submitting..." : "Submit Feedback"}
            </Button>
          </form>
        </motion.div>
      </main>

      {/* Footer */}
      <footer className="py-6 text-center text-sm text-neutral-500 border-t border-neutral-200 bg-white mt-auto">
        Powered by{" "}
        <span className="font-semibold text-neutral-900">CLIENTLY</span>
      </footer>
    </div>
  );
}

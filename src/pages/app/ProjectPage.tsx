import { useParams } from "react-router-dom";
import { trpc } from "../../lib/trpc";
import { AdUnit } from "../../components/ads/AdUnit";
import * as Tabs from "@radix-ui/react-tabs";
import {
  Copy,
  ExternalLink,
  FileText,
  MessageSquare,
  Paperclip,
  Activity,
} from "lucide-react";
import { Button } from "../../components/ui/button";
import { useState } from "react";
import { motion } from "motion/react";

export function ProjectPage() {
  const { id } = useParams<{ id: string }>();
  const { data: project, isLoading } = trpc.project.get.useQuery(
    { id: id! },
    { enabled: !!id },
  );
  const [copied, setCopied] = useState(false);

  if (isLoading) return (
    <div className="flex justify-center items-center h-64">
      <motion.div 
        animate={{ rotate: 360 }} 
        transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
        className="h-8 w-8 border-4 border-emerald-600 border-t-transparent rounded-full"
      />
    </div>
  );
  if (!project) return <div className="text-center py-12 text-neutral-500">Project not found</div>;

  const shareUrl = `${window.location.origin}/share/${project.share_token}`;

  const copyLink = () => {
    navigator.clipboard.writeText(shareUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="flex flex-col lg:flex-row gap-8"
    >
      <div className="flex-1 space-y-6 min-w-0">
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.1 }}
        >
          <h1 className="text-3xl font-bold tracking-tight text-neutral-900 truncate">{project.title}</h1>
          <p className="text-neutral-500 mt-1">Client: <span className="font-medium text-neutral-700">{project.clients?.name}</span></p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <Tabs.Root defaultValue="files" className="flex flex-col w-full bg-white rounded-2xl shadow-sm border border-neutral-200 overflow-hidden">
            <Tabs.List className="flex shrink-0 border-b border-neutral-200 bg-neutral-50/50 overflow-x-auto">
              <Tabs.Trigger
                value="files"
                className="px-6 py-4 flex items-center justify-center text-sm font-medium text-neutral-500 hover:text-neutral-900 data-[state=active]:text-emerald-700 data-[state=active]:border-b-2 data-[state=active]:border-emerald-600 outline-none transition-colors whitespace-nowrap"
              >
                <Paperclip className="w-4 h-4 mr-2" /> Files
              </Tabs.Trigger>
              <Tabs.Trigger
                value="invoices"
                className="px-6 py-4 flex items-center justify-center text-sm font-medium text-neutral-500 hover:text-neutral-900 data-[state=active]:text-emerald-700 data-[state=active]:border-b-2 data-[state=active]:border-emerald-600 outline-none transition-colors whitespace-nowrap"
              >
                <FileText className="w-4 h-4 mr-2" /> Invoices
              </Tabs.Trigger>
              <Tabs.Trigger
                value="updates"
                className="px-6 py-4 flex items-center justify-center text-sm font-medium text-neutral-500 hover:text-neutral-900 data-[state=active]:text-emerald-700 data-[state=active]:border-b-2 data-[state=active]:border-emerald-600 outline-none transition-colors whitespace-nowrap"
              >
                <Activity className="w-4 h-4 mr-2" /> Updates
              </Tabs.Trigger>
              <Tabs.Trigger
                value="feedback"
                className="px-6 py-4 flex items-center justify-center text-sm font-medium text-neutral-500 hover:text-neutral-900 data-[state=active]:text-emerald-700 data-[state=active]:border-b-2 data-[state=active]:border-emerald-600 outline-none transition-colors whitespace-nowrap"
              >
                <MessageSquare className="w-4 h-4 mr-2" /> Feedback
              </Tabs.Trigger>
            </Tabs.List>

            <Tabs.Content
              value="files"
              className="grow p-6 outline-none"
            >
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-lg font-semibold text-neutral-900">Files</h2>
                <Button size="sm">Upload File</Button>
              </div>
              <div className="text-center py-16 text-neutral-500 bg-neutral-50 border border-dashed border-neutral-200 rounded-xl">
                <Paperclip className="w-8 h-8 mx-auto mb-3 text-neutral-400" />
                <p>No files uploaded yet.</p>
              </div>
            </Tabs.Content>

            <Tabs.Content
              value="invoices"
              className="grow p-6 outline-none"
            >
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-lg font-semibold text-neutral-900">Invoices</h2>
                <Button size="sm">Create Invoice</Button>
              </div>
              <div className="text-center py-16 text-neutral-500 bg-neutral-50 border border-dashed border-neutral-200 rounded-xl">
                <FileText className="w-8 h-8 mx-auto mb-3 text-neutral-400" />
                <p>No invoices generated yet.</p>
              </div>
            </Tabs.Content>

            <Tabs.Content
              value="updates"
              className="grow p-6 outline-none"
            >
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-lg font-semibold text-neutral-900">Updates</h2>
                <Button size="sm">Post Update</Button>
              </div>
              <div className="text-center py-16 text-neutral-500 bg-neutral-50 border border-dashed border-neutral-200 rounded-xl">
                <Activity className="w-8 h-8 mx-auto mb-3 text-neutral-400" />
                <p>No updates posted yet.</p>
              </div>
            </Tabs.Content>

            <Tabs.Content
              value="feedback"
              className="grow p-6 outline-none"
            >
              <h2 className="text-lg font-semibold mb-6 text-neutral-900">Client Feedback</h2>
              <div className="text-center py-16 text-neutral-500 bg-neutral-50 border border-dashed border-neutral-200 rounded-xl">
                <MessageSquare className="w-8 h-8 mx-auto mb-3 text-neutral-400" />
                <p>No feedback received yet.</p>
              </div>
            </Tabs.Content>
          </Tabs.Root>
        </motion.div>
      </div>

      <motion.div 
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.3 }}
        className="w-full lg:w-80 space-y-6 shrink-0"
      >
        <div className="rounded-2xl border border-neutral-200 bg-white p-6 shadow-sm">
          <h3 className="font-semibold mb-2 text-neutral-900">Share Portal</h3>
          <p className="text-sm text-neutral-500 mb-4">
            Share this link with your client to give them access to this project
            portal.
          </p>
          <div className="flex items-center gap-2">
            <input
              type="text"
              readOnly
              value={shareUrl}
              className="flex-1 w-full min-w-0 rounded-md border border-neutral-300 px-3 py-2 text-sm text-neutral-900 bg-neutral-50 focus:outline-none focus:ring-2 focus:ring-emerald-500 transition-shadow"
            />
            <Button
              size="icon"
              variant="outline"
              onClick={copyLink}
              title="Copy link"
              className="shrink-0"
            >
              <Copy className="h-4 w-4" />
            </Button>
            <Button size="icon" variant="outline" asChild title="Open portal" className="shrink-0">
              <a href={shareUrl} target="_blank" rel="noopener noreferrer">
                <ExternalLink className="h-4 w-4" />
              </a>
            </Button>
          </div>
          {copied && (
            <motion.p 
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-xs text-emerald-600 mt-2 font-medium"
            >
              Link copied to clipboard!
            </motion.p>
          )}
        </div>

        <AdUnit
          slotId="project-sidebar"
          format="rectangle"
          className="w-full rounded-2xl overflow-hidden shadow-sm border border-neutral-200 bg-white"
        />
      </motion.div>
    </motion.div>
  );
}

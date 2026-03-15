import React, { useState } from "react";
import { supabase } from "../../lib/supabase/client";
import { Button } from "../../components/ui/button";
import { motion } from "motion/react";

export function LoginPage() {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    const { error } = await supabase.auth.signInWithOtp({
      email,
      options: {
        emailRedirectTo: window.location.origin,
      },
    });

    if (error) {
      setMessage(error.message);
    } else {
      setMessage("Check your email for the login link!");
    }
    setLoading(false);
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-neutral-50 px-4 py-12 sm:px-6 lg:px-8 relative overflow-hidden">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-emerald-50 via-neutral-50 to-neutral-50"></div>
      
      <motion.div 
        initial={{ opacity: 0, y: 20, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.4 }}
        className="w-full max-w-md space-y-8 bg-white p-8 rounded-2xl shadow-xl shadow-emerald-900/5 border border-neutral-100"
      >
        <div className="flex flex-col items-center">
          <div className="h-12 w-12 bg-emerald-600 rounded-xl flex items-center justify-center mb-4 shadow-sm">
            <span className="text-white font-bold text-2xl">C</span>
          </div>
          <h2 className="mt-2 text-center text-3xl font-bold tracking-tight text-neutral-900">
            Sign in to Cliently
          </h2>
          <p className="mt-2 text-center text-sm text-neutral-600">
            The free, ad-supported client portal for freelancers.
          </p>
        </div>
        <form className="mt-8 space-y-6" onSubmit={handleLogin}>
          <div className="-space-y-px rounded-md shadow-sm">
            <div>
              <label htmlFor="email-address" className="sr-only">
                Email address
              </label>
              <input
                id="email-address"
                name="email"
                type="email"
                autoComplete="email"
                required
                className="relative block w-full rounded-md border-0 py-2.5 text-neutral-900 ring-1 ring-inset ring-neutral-200 placeholder:text-neutral-400 focus:z-10 focus:ring-2 focus:ring-inset focus:ring-emerald-600 sm:text-sm sm:leading-6 px-3 transition-shadow"
                placeholder="Email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
          </div>

          <div>
            <Button type="submit" className="w-full h-11 text-base" disabled={loading}>
              {loading ? "Sending link..." : "Send magic link"}
            </Button>
          </div>
          {message && (
            <motion.p 
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-2 text-center text-sm font-medium text-emerald-600 bg-emerald-50 py-2 rounded-md"
            >
              {message}
            </motion.p>
          )}
        </form>
      </motion.div>
    </div>
  );
}

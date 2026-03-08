import { Button } from "@/components/ui/button";
import { Sparkles } from "lucide-react";
import { motion } from "motion/react";
import { useInternetIdentity } from "../hooks/useInternetIdentity";

export default function LoginPage() {
  const { login, isLoggingIn } = useInternetIdentity();

  return (
    <div className="min-h-screen flex items-center justify-center bg-background px-6">
      {/* Background decoration */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-96 h-96 rounded-full opacity-10 pixora-gradient blur-3xl" />
        <div className="absolute -bottom-40 -left-40 w-96 h-96 rounded-full opacity-10 pixora-gradient blur-3xl" />
      </div>

      <motion.div
        className="w-full max-w-sm mx-auto text-center relative"
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
      >
        {/* Logo */}
        <motion.div
          className="flex items-center justify-center mb-6"
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.1, duration: 0.4 }}
        >
          <div className="w-20 h-20 rounded-2xl overflow-hidden shadow-brand">
            <img
              src="/assets/generated/pixora-logo-transparent.dim_200x200.png"
              alt="Pixora"
              className="w-full h-full object-cover"
            />
          </div>
        </motion.div>

        {/* App name */}
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.4 }}
        >
          <h1 className="text-5xl font-display font-bold pixora-gradient-text mb-2 tracking-tight">
            Pixora
          </h1>
          <p className="text-muted-foreground text-lg font-medium">
            Share your world
          </p>
        </motion.div>

        {/* Features list */}
        <motion.div
          className="mt-8 mb-10 space-y-3 text-left"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.35, duration: 0.4 }}
        >
          {[
            { text: "Discover stunning photography", id: "discover" },
            { text: "Connect with creators worldwide", id: "connect" },
            { text: "Share your best moments", id: "share" },
          ].map((feature) => (
            <div
              key={feature.id}
              className="flex items-center gap-3 px-4 py-2.5 bg-card rounded-xl border border-border"
            >
              <Sparkles className="w-4 h-4 text-brand flex-shrink-0" />
              <span className="text-sm text-foreground">{feature.text}</span>
            </div>
          ))}
        </motion.div>

        {/* Login button */}
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.45, duration: 0.4 }}
        >
          <Button
            className="w-full h-12 text-base font-semibold rounded-xl pixora-gradient text-white border-0 shadow-brand hover:opacity-90 transition-opacity"
            onClick={login}
            disabled={isLoggingIn}
            data-ocid="auth.login_button"
          >
            {isLoggingIn ? (
              <span className="flex items-center gap-2">
                <span className="w-4 h-4 border-2 border-white/40 border-t-white rounded-full animate-spin" />
                Connecting...
              </span>
            ) : (
              "Sign in with Internet Identity"
            )}
          </Button>

          <p className="mt-4 text-xs text-muted-foreground">
            Powered by the Internet Computer Protocol
          </p>
        </motion.div>
      </motion.div>
    </div>
  );
}

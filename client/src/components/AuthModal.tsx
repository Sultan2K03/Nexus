import { createContext, FormEvent, useContext, useState, type ReactNode } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Mail, Lock, User, ArrowRight, Github, Chrome, Download } from "lucide-react";
import { authAPI } from "../api/auth";
import { toast } from "sonner";

// Safely reference global CryptoJS if imported via script tags, or you can import it here
declare const CryptoJS: any;

type Mode = "login" | "register" | "brochure";
interface AuthCtx {
  open: (mode?: Mode) => void;
  close: () => void;
}

const Ctx = createContext<AuthCtx | null>(null);
export const useAuthModal = () => {
  const c = useContext(Ctx);
  if (!c) throw new Error("AuthModalProvider missing");
  return c;
};

export function AuthModalProvider({ children }: { children: ReactNode }) {
  const [isOpen, setOpen] = useState(false);
  const [mode, setMode] = useState<Mode>("login");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string>("");

  // Form states
  const [brochureName, setBrochureName] = useState("");
  const [brochureEmail, setBrochureEmail] = useState("");

  // Auth form states
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleClose = () => {
    setOpen(false);
    setIsSubmitting(false);
    setError("");
    setBrochureName("");
    setBrochureEmail("");
    setName("");
    setEmail("");
    setPassword("");
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError("");

    try {
      if (mode === "login") {
        try {
         const response = await authAPI.login({ email, password });

          const data = await response.json();
          if (response.ok) {
            const { user, token } = data.data || data; // Handles nested data object structure or direct return
            localStorage.setItem("user", JSON.stringify(user));
            localStorage.setItem("token", token);

            // Encrypt role and store in session storage if CryptoJS is present
            if (typeof CryptoJS !== "undefined") {
              const encryptS = CryptoJS.AES.encrypt(user?.role || "user", "Status").toString();
              localStorage.setItem("SS", encryptS);
            }

            toast.success("Login successful! Redirecting...");
            
            // Redirect after login
            setTimeout(() => {
              window.location.href = "/home";
            }, 200);
          } else {
            const fallbackMsg = data.message || "Invalid user credentials.";
            setError(fallbackMsg);
            toast.error(fallbackMsg);
          }
        } catch (err) {
          console.error("Login request failed:", err);
          setError("Network error. Invalid user credentials.");
          toast.error("Network error. Invalid user credentials.");
        }
      } 
      else if (mode === "register") {
        if (!name || !email || !password) {
          toast.error("Please fill in all fields");
          setIsSubmitting(false);
          return;
        }
        
        if (password.length < 8) {
          toast.error("Password must be at least 8 characters");
          setIsSubmitting(false);
          return;
        }
        
        const response = await authAPI.register({ name, email, password });
        console.log("Registration success:", response?.user);
        toast.success("Account created successfully! 🎉 Please login.");
        setMode("login"); // Shift directly to sign-in view
      }
      else if (mode === "brochure") {
        if (!brochureName || !brochureEmail) {
          toast.error("Please fill in all fields");
          setIsSubmitting(false);
          return;
        }
        
        if (!brochureEmail.includes("@")) {
          toast.error("Please enter a valid email address");
          setIsSubmitting(false);
          return;
        }
        
        await authAPI.downloadBrochure({
          name: brochureName,
          email: brochureEmail
        });
        toast.success("Brochure downloaded successfully! 📄 Check your downloads folder.");
        handleClose();
      }
    } catch (err: any) {
      console.error("Operation failed:", err);
      let errorMessage = "Operation failed. Please try again.";
      
      if (err.response?.data?.error) {
        errorMessage = err.response.data.error;
      } else if (err.message) {
        errorMessage = err.message;
      }
      
      toast.error(errorMessage);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Ctx.Provider value={{ open: (m = "login") => { setMode(m); setOpen(true); }, close: handleClose }}>
      {children}
      <AnimatePresence>
        {isOpen && (
          <>
            {/* Backdrop with proper z-index - fixed fragment by using React Fragment <> */}
            <motion.div
              className="fixed inset-0 z-200 bg-black/70 backdrop-blur-md"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={handleClose}
            />
            <div className="fixed inset-0 z-201 flex items-center justify-center p-4 pointer-events-none">
              <motion.div
                initial={{ opacity: 0, scale: 0.92, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.92, y: 20 }}
                transition={{ type: "spring", stiffness: 280, damping: 28 }}
                className="pointer-events-auto relative w-full max-w-md overflow-hidden rounded-2xl border border-border bg-background shadow-elegant"
              >
                {/* Glow ribbon */}
                <div className="absolute -top-24 -right-24 h-48 w-48 rounded-full bg-primary/30 blur-3xl pointer-events-none" />
                <div className="absolute -bottom-24 -left-24 h-48 w-48 rounded-full bg-primary/20 blur-3xl pointer-events-none" />

                <button
                  onClick={handleClose}
                  className="absolute right-4 top-4 z-10 rounded-full p-2 text-muted-foreground hover:bg-card hover:text-foreground transition"
                  aria-label="Close"
                >
                  <X size={18} />
                </button>

                <div className="relative px-7 pt-9 pb-7">
                  <div className="mb-1 inline-flex items-center gap-3">
                    <span className="h-px w-8 bg-primary" />
                    <span className="text-[0.55rem] tracking-[0.45em] uppercase text-primary font-black">
                      {mode === "login" && "WELCOME BACK"}
                      {mode === "register" && "JOIN NEXUS"}
                      {mode === "brochure" && "DIGITAL BROCHURE"}
                    </span>
                  </div>
                  <h2 className="font-display text-3xl font-black tracking-tight">
                    {mode === "login" && (<>Sign in to <span className="text-gradient-fire">Nexus.</span></>)}
                    {mode === "register" && (<>Create your <span className="text-gradient-fire">account.</span></>)}
                    {mode === "brochure" && (<>Get the <span className="text-gradient-fire">Brochure.</span></>)}
                  </h2>
                  <p className="mt-2 text-xs text-muted-foreground">
                    {mode === "login" && "Access live shipments, quotes, and your operations console."}
                    {mode === "register" && "Get instant quotes, real-time tracking, and a dedicated ops contact."}
                    {mode === "brochure" && "Provide your delivery contact details to view our complete operational profile and fleet specs."}
                  </p>

                  {/* Render social options only when creating or accessing accounts */}
                  {mode !== "brochure" && (
                    <>
                      <div className="mt-6 grid grid-cols-2 gap-2">
                        <button type="button" className="flex items-center justify-center gap-2 rounded-lg border border-border bg-card px-3 py-2.5 text-xs font-bold hover:border-primary/40 hover:bg-card/80 transition">
                          <Chrome size={14} /> Google
                        </button>
                        <button type="button" className="flex items-center justify-center gap-2 rounded-lg border border-border bg-card px-3 py-2.5 text-xs font-bold hover:border-primary/40 hover:bg-card/80 transition">
                          <Github size={14} /> GitHub
                        </button>
                      </div>

                      <div className="my-5 flex items-center gap-3">
                        <span className="h-px flex-1 bg-border" />
                        <span className="text-[0.55rem] tracking-[0.4em] uppercase text-muted-foreground">OR</span>
                        <span className="h-px flex-1 bg-border" />
                      </div>
                    </>
                  )}

                  {error && mode === "login" && (
                    <div className="mb-4 text-xs font-semibold text-red-500 bg-red-500/10 border border-red-500/20 px-3 py-2 rounded-lg">
                      {error}
                    </div>
                  )}

                  <form className={`space-y-3 ${mode === "brochure" ? "mt-6" : ""}`} onSubmit={handleSubmit}>
                    {/* Registration Layout Form Fields */}
                    {mode === "register" && (
                      <Field icon={User} placeholder="Full name" type="text" value={name} onChange={(e) => setName(e.target.value)} required />
                    )}
                    
                    {/* Brochure Layout Form Fields */}
                    {mode === "brochure" && (
                      <>
                        <Field 
                          icon={User} 
                          placeholder="Full name" 
                          type="text" 
                          required 
                          value={brochureName}
                          onChange={(e) => setBrochureName(e.target.value)}
                        />
                        <Field 
                          icon={Mail} 
                          placeholder="Work email" 
                          type="email" 
                          required 
                          value={brochureEmail}
                          onChange={(e) => setBrochureEmail(e.target.value)}
                        />
                      </>
                    )}

                    {/* Authentication Layout Form Fields */}
                    {mode !== "brochure" && (
                      <>
                        <Field icon={Mail} placeholder="Work email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
                        <Field icon={Lock} placeholder="Password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} required />
                      </>
                    )}

                    {mode === "login" && (
                      <div className="flex items-center justify-between text-[0.65rem]">
                        <label className="flex items-center gap-1.5 text-muted-foreground cursor-pointer">
                          <input type="checkbox" className="accent-primary h-3 w-3 cursor-pointer" /> Remember me
                        </label>
                        <button type="button" className="text-primary hover:underline">Forgot?</button>
                      </div>
                    )}

                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="group mt-2 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-gradient-red px-5 py-3 text-[0.7rem] font-black tracking-[0.25em] uppercase text-white shadow-glow-soft hover:shadow-glow transition disabled:opacity-50 disabled:pointer-events-none"
                    >
                      {isSubmitting ? (
                        "Processing..."
                      ) : mode === "brochure" ? (
                        <>
                          Submit & Download <Download size={14} className="transition-transform group-hover:translate-y-0.5" />
                        </>
                      ) : mode === "login" ? (
                        <>
                          Sign in <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" />
                        </>
                      ) : (
                        <>
                          Create account <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" />
                        </>
                      )}
                    </button>
                  </form>

                  {/* Standard alternative view shifting anchors */}
                  <p className="mt-5 text-center text-xs text-muted-foreground">
                    {mode === "brochure" ? (
                      <>
                        Need an enterprise workspace?{" "}
                        <button
                          type="button"
                          onClick={() => setMode("register")}
                          className="font-bold text-primary hover:underline"
                        >
                          Create an account
                        </button>
                      </>
                    ) : (
                      <>
                        {mode === "login" ? "New to Nexus? " : "Already have an account? "}
                        <button
                          type="button"
                          onClick={() => setMode(mode === "login" ? "register" : "login")}
                          className="font-bold text-primary hover:underline"
                        >
                          {mode === "login" ? "Create an account" : "Sign in"}
                        </button>
                      </>
                    )}
                  </p>
                </div>
              </motion.div>
            </div>
          </>
        )}
      </AnimatePresence>
    </Ctx.Provider>
  );
}

function Field({ icon: Icon, ...props }: { icon: typeof Mail } & React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <label className="flex items-center gap-3 rounded-lg border border-border bg-card px-3.5 py-2.5 focus-within:border-primary/60 transition cursor-text">
      <Icon size={14} className="text-muted-foreground shrink-0" />
      <input {...props} className="flex-1 bg-transparent text-sm placeholder:text-muted-foreground focus:outline-none" />
    </label>
  );
}
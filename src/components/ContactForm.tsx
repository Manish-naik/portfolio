import React, { useState } from "react";
import { User, Mail, MessageSquare, Send, Loader2 } from "lucide-react";
import { toast } from "sonner";
import { ScrollReveal } from "./ScrollReveal";
import { SectionTitle } from "./SectionTitle";

export function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!name.trim() || !email.trim() || !message.trim()) {
      toast.error("Please fill in all contact form fields.");
      return;
    }

    if (!email.includes("@")) {
      toast.error("Please provide a valid email address.");
      return;
    }

    setLoading(true);

    try {
      const response = await fetch("http://127.0.0.1:5000/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ name, email, message }),
      });

      const result = await response.json();

      if (response.ok && result.success) {
        toast.success("Your message has been securely sent directly to Manish's private terminal!");
        setName("");
        setEmail("");
        setMessage("");
      } else {
        toast.error(result.error || "Failed to submit message to Python backend.");
      }
    } catch (err) {
      console.error(err);
      toast.error("Unable to reach Flask backend. Message failed to transmit.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScrollReveal id="contact" className="scroll-mt-28">
      <SectionTitle eyebrow="Private Deck" title="Send Private Message" />
      <p className="text-sm text-muted-foreground mt-2 max-w-2xl leading-relaxed">
        Have an active opportunity or inquiries? Transmit a secure, private message. These logs
        remain strictly private and visible only to Manish inside the secure database.
      </p>

      <div className="mt-8 max-w-xl rounded-2xl border border-border bg-card/45 p-6 backdrop-blur-xl md:p-8 shadow-xl hover:border-accent/40 transition-colors duration-300">
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label
              htmlFor="form-name"
              className="text-xs font-bold uppercase tracking-wider text-muted-foreground flex items-center gap-2"
            >
              <User size={13} className="text-accent" /> Name
            </label>
            <input
              id="form-name"
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Your name"
              className="mt-1 w-full rounded-lg border border-border bg-background/50 px-4 py-2.5 text-sm transition-all focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent"
            />
          </div>

          <div>
            <label
              htmlFor="form-email"
              className="text-xs font-bold uppercase tracking-wider text-muted-foreground flex items-center gap-2"
            >
              <Mail size={13} className="text-accent" /> Email Address
            </label>
            <input
              id="form-email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className="mt-1 w-full rounded-lg border border-border bg-background/50 px-4 py-2.5 text-sm transition-all focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent"
            />
          </div>

          <div>
            <label
              htmlFor="form-message"
              className="text-xs font-bold uppercase tracking-wider text-muted-foreground flex items-center gap-2"
            >
              <MessageSquare size={13} className="text-accent" /> Private Message
            </label>
            <textarea
              id="form-message"
              required
              rows={4}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="What project or opportunity would you like to discuss?"
              className="mt-1 w-full rounded-lg border border-border bg-background/50 px-4 py-2.5 text-sm transition-all focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent resize-none"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="flex w-full items-center justify-center gap-2 rounded-lg bg-accent py-3 text-sm font-bold tracking-wider uppercase text-accent-foreground shadow-[0_4px_20px_-4px_var(--accent)] hover:shadow-[0_4px_24px_0px_var(--accent)] transition-all disabled:opacity-70 cursor-pointer"
          >
            {loading ? <Loader2 size={16} className="animate-spin" /> : <Send size={16} />}
            <span>{loading ? "Transmitting..." : "Send Private Message"}</span>
          </button>
        </form>
      </div>
    </ScrollReveal>
  );
}

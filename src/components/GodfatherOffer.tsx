"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import {
  Clock,
  Shield,
  Gift,
  Zap,
  CheckCircle,
  MessageCircle,
  FileText,
} from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";
import { trackEvent } from "@/lib/analytics";

const N8N_LEAD_WEBHOOK_URL =
  "https://n8n.sitesync.tech/webhook/ephphatha-free-class";
const FREE_KSL_PDF_URL =
  "https://aojlbhvjvoxofdzzjrud.supabase.co/storage/v1/object/public/Learn%20Kenyan%20Sign%20Language%20in%201%20hour/Learn%20Kenyan%20Sign%20Language%20in%201%20hour%20(FREE).pdf";

interface GodfatherOfferProps {
  defaultClassPreference?: "online" | "sunday" | "";
  compact?: boolean;
}

const GodfatherOffer = ({
  defaultClassPreference = "",
  compact = false,
}: GodfatherOfferProps) => {
  const [formData, setFormData] = useState<{
    name: string;
    email: string;
    whatsapp_number: string;
    preferred_class: string;
    level_of_interest: string;
  }>({
    name: "",
    email: "",
    whatsapp_number: "",
    preferred_class: defaultClassPreference,
    level_of_interest: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedLead, setSubmittedLead] = useState<{
    name: string;
    email: string;
    preferred_class: string;
  } | null>(null);
  const { toast } = useToast();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const missingFields: string[] = [];
      if (!formData.name.trim()) missingFields.push("Full Name");
      if (!formData.email.trim()) missingFields.push("Email Address");
      if (!formData.whatsapp_number.trim())
        missingFields.push("WhatsApp Number");
      if (!formData.preferred_class) missingFields.push("Class Preference");
      if (!formData.level_of_interest) missingFields.push("Experience Level");

      if (missingFields.length > 0) {
        toast({
          title: "Missing Required Fields",
          description: `Please fill in: ${missingFields.join(", ")}`,
          variant: "destructive",
        });
        setIsSubmitting(false);
        return;
      }

      const payload = {
        name: formData.name.trim(),
        email: formData.email.trim().toLowerCase(),
        whatsapp_number: formData.whatsapp_number.trim(),
        preferred_class: formData.preferred_class,
        level_of_interest: formData.level_of_interest,
      };

      const { error } = await supabase.from("leads").insert([payload]);

      if (error) {
        throw error;
      }

      // Fire-and-forget n8n lead alert + student confirmation workflow
      fetch(N8N_LEAD_WEBHOOK_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...payload,
          full_name: payload.name,
          phone: payload.whatsapp_number,
          source_page:
            typeof window !== "undefined"
              ? window.location.href
              : "https://ephphathakenya.co.ke/",
        }),
      }).catch(() => {
        // Non-blocking: lead is already saved safely in Supabase
      });

      trackEvent("generate_lead", {
        method: "free_class_form",
        preferred_class: payload.preferred_class,
        level_of_interest: payload.level_of_interest,
      });

      toast({
        title: "Spot Reserved!",
        description:
          "Your 3 free KSL classes are reserved. Check your email and WhatsApp shortly.",
      });

      setSubmittedLead({
        name: payload.name,
        email: payload.email,
        preferred_class: payload.preferred_class,
      });

      setFormData({
        name: "",
        email: "",
        whatsapp_number: "",
        preferred_class: defaultClassPreference,
        level_of_interest: "",
      });
    } catch (error) {
      toast({
        title: "Could not submit right now",
        description: `${
          error instanceof Error ? error.message : "Please try again"
        } â€” or message us directly on WhatsApp (+254 717 297 022).`,
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const offerComponents = [
    {
      icon: <Gift className="h-8 w-8 text-accent" />,
      title: "3 FREE Classes",
      description:
        "Full immersion into our teaching style. Not a teaserâ€”a complete experience.",
      value: "Ksh 5,000 Value",
    },
    {
      icon: <Shield className="h-8 w-8 text-primary" />,
      title: "90-Day Fluency Guarantee",
      description:
        "Introduce yourself and hold basic conversations in KSL or get your money back.",
      value: "Risk-Free Promise",
    },
    {
      icon: <Zap className="h-8 w-8 text-accent" />,
      title: "Lifetime Practice Community",
      description:
        "Connect with fellow students and Deaf mentors for ongoing support.",
      value: "Priceless Access",
    },
  ];

  return (
    <section
      className="py-20 bg-gradient-to-br from-primary/5 to-accent/5"
      id="free-classes"
    >
      <div className="max-w-4xl mx-auto px-6">
        {!compact && (
          <>
            <div className="text-center mb-12">
              <Badge className="mb-4 px-4 py-2 text-sm font-semibold bg-destructive/10 text-destructive border-destructive/20">
                <Clock className="h-4 w-4 mr-2" />
                Limited to First 10 Students This Month
              </Badge>

              <h2 className="text-3xl md:text-4xl font-bold mb-6">
                The{" "}
                <span className="bg-gradient-to-r from-accent to-secondary bg-clip-text text-transparent">
                  Welcome
                </span>{" "}
                Offer
              </h2>

              <p className="text-base md:text-lg text-muted-foreground mb-8 max-w-3xl mx-auto">
                We're so confident in our authentic Deaf-led approach that we're
                making you an offer you literally can't refuse. Here's
                everything you get when you start today:
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-6 mb-12">
              {offerComponents.map((component, index) => (
                <Card
                  key={index}
                  className="border-2 hover:shadow-lg transition-shadow duration-300"
                >
                  <CardHeader className="pb-4">
                    <div className="flex items-center gap-4">
                      {component.icon}
                      <div>
                        <CardTitle className="text-lg">
                          {component.title}
                        </CardTitle>
                        <Badge variant="outline" className="mt-1 text-xs">
                          {component.value}
                        </Badge>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground">
                      {component.description}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </>
        )}

        <Card className="border-2 border-primary/20 shadow-xl">
          <CardHeader className="text-center pb-6">
            <CardTitle className="text-2xl mb-2">
              Reserve Your 3 FREE Classes Now
            </CardTitle>
            <p className="text-muted-foreground">
              No payment required. Just genuine interest in authentic KSL
              learning.
            </p>
          </CardHeader>

          <CardContent>
            {submittedLead ? (
              <div className="py-6 text-center space-y-5">
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-green-100 text-green-700">
                  <CheckCircle className="h-8 w-8" />
                </div>
                <div className="space-y-2">
                  <h3 className="text-2xl font-bold text-foreground">
                    You're in, {submittedLead.name.split(" ")[0]}!
                  </h3>
                  <p className="text-muted-foreground max-w-lg mx-auto">
                    We've reserved your 3 free{" "}
                    {submittedLead.preferred_class === "sunday"
                      ? "Sunday in-person"
                      : "online"}{" "}
                    KSL classes and sent a confirmation email to{" "}
                    <strong className="text-foreground">
                      {submittedLead.email}
                    </strong>
                    . Paul will also message you on WhatsApp with your class
                    joining details.
                  </p>
                </div>

                <div className="flex flex-col sm:flex-row gap-3 justify-center pt-2">
                  <Button
                    asChild
                    size="lg"
                    className="bg-green-600 hover:bg-green-700 text-white"
                  >
                    <a
                      href={`https://wa.me/254717297022?text=${encodeURIComponent(
                        `Hi Paul, I'm ${submittedLead.name}. I just registered for the 3 free KSL classes on ephphathakenya.co.ke.`
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() =>
                        trackEvent("whatsapp_click", {
                          link_location: "post_submit_confirmation",
                        })
                      }
                    >
                      <MessageCircle className="h-5 w-5 mr-2" />
                      Message Paul on WhatsApp
                    </a>
                  </Button>
                  <Button asChild size="lg" variant="outline">
                    <a
                      href={FREE_KSL_PDF_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() =>
                        trackEvent("file_download", {
                          file_name: "Learn-KSL-in-1-Hour.pdf",
                          link_location: "post_submit_confirmation",
                        })
                      }
                    >
                      <FileText className="h-5 w-5 mr-2" />
                      Download Free 1-Hour KSL PDF
                    </a>
                  </Button>
                </div>

                <button
                  type="button"
                  onClick={() => setSubmittedLead(null)}
                  className="text-sm text-muted-foreground underline hover:text-foreground pt-2"
                >
                  Register another student
                </button>
              </div>
            ) : (
              <>
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="name">Full Name *</Label>
                      <Input
                        id="name"
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) =>
                          setFormData({ ...formData, name: e.target.value })
                        }
                        placeholder="Your full name"
                      />
                    </div>

                    <div>
                      <Label htmlFor="email">Email Address *</Label>
                      <Input
                        id="email"
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) =>
                          setFormData({ ...formData, email: e.target.value })
                        }
                        placeholder="your@email.com"
                      />
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="whatsapp">WhatsApp Number *</Label>
                      <Input
                        id="whatsapp"
                        type="tel"
                        required
                        value={formData.whatsapp_number}
                        onChange={(e) =>
                          setFormData({
                            ...formData,
                            whatsapp_number: e.target.value,
                          })
                        }
                        placeholder="+254 7xx xxx xxx"
                      />
                    </div>

                    <div>
                      <Label htmlFor="class-preference">
                        Class Preference *
                      </Label>
                      <Select
                        value={formData.preferred_class}
                        onValueChange={(value) =>
                          setFormData({ ...formData, preferred_class: value })
                        }
                        required
                      >
                        <SelectTrigger id="class-preference">
                          <SelectValue placeholder="Choose your preference" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="online">
                            Online Classes (8:00 â€“ 9:00 PM EAT)
                          </SelectItem>
                          <SelectItem value="sunday">
                            Sunday In-Person (Adams Arcade, Nairobi)
                          </SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div>
                    <Label htmlFor="level">Your Experience Level *</Label>
                    <Select
                      value={formData.level_of_interest}
                      onValueChange={(value) =>
                        setFormData({ ...formData, level_of_interest: value })
                      }
                      required
                    >
                      <SelectTrigger id="level">
                        <SelectValue placeholder="Select your current level" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="beginner">
                          Complete Beginner (Level 1)
                        </SelectItem>
                        <SelectItem value="intermediate">
                          Some Experience (Level 2)
                        </SelectItem>
                        <SelectItem value="advanced">
                          Advanced Learner (Level 3)
                        </SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <Button
                    type="submit"
                    variant="hero"
                    size="lg"
                    className="w-full text-lg py-6"
                    disabled={isSubmitting}
                  >
                    {isSubmitting
                      ? "Reserving Your Spot..."
                      : "Claim Your 3 FREE Classes Now"}
                  </Button>
                </form>

                <p className="text-center text-sm text-muted-foreground mt-4">
                  By submitting, you agree to receive your class joining details
                  via email and WhatsApp. We respect your privacy and never spam
                  you.
                  <br />
                  <span className="text-destructive">
                    * All fields are required
                  </span>
                </p>
              </>
            )}
          </CardContent>
        </Card>
      </div>
    </section>
  );
};

export default GodfatherOffer;

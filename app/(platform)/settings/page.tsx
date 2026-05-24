"use client";

import { useState } from "react";
import { Header } from "@/components/layout/header";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { useToastStore } from "@/lib/stores/toast-store";
import { Save, Users, Bell, Shield, Palette, Globe, Building2 } from "lucide-react";

const sections = [
  { id: "organization", label: "Organization", icon: Building2 },
  { id: "notifications", label: "Notifications", icon: Bell },
  { id: "security", label: "Security", icon: Shield },
  { id: "appearance", label: "Appearance", icon: Palette },
  { id: "integrations", label: "Integrations", icon: Globe },
  { id: "team", label: "Team", icon: Users },
];

export default function SettingsPage() {
  const addToast = useToastStore((s) => s.addToast);
  const [activeSection, setActiveSection] = useState("organization");

  const handleSave = () => {
    addToast({ title: "Settings Saved", description: "Your configuration has been updated.", variant: "success" });
  };

  return (
    <>
      <Header title="Settings" subtitle="Platform Configuration" />
      <div className="p-4 sm:p-6 lg:p-8">
        <div className="flex flex-col lg:flex-row gap-6 max-w-5xl">
          {/* Sidebar */}
          <nav aria-label="Settings sections" className="lg:w-48 shrink-0">
            <ul className="flex lg:flex-col gap-1 overflow-x-auto lg:overflow-visible pb-2 lg:pb-0">
              {sections.map((s) => (
                <li key={s.id}>
                  <button
                    onClick={() => setActiveSection(s.id)}
                    className={`flex items-center gap-2 px-3 py-2 rounded-lg text-xs font-medium whitespace-nowrap transition-colors w-full text-left ${
                      activeSection === s.id
                        ? "bg-[#FA4616]/10 text-[#FA4616]"
                        : "text-[#64748B] hover:text-[#0F172A] hover:bg-[#F8FAFC]"
                    }`}
                    aria-current={activeSection === s.id ? "page" : undefined}
                  >
                    <s.icon className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    {s.label}
                  </button>
                </li>
              ))}
            </ul>
          </nav>

          {/* Content */}
          <div className="flex-1 space-y-6 min-w-0">
            {activeSection === "organization" && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                <Card>
                  <CardContent className="p-4 sm:p-6 space-y-5">
                    <h2 className="text-sm font-semibold text-[#0F172A]">Organization</h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <FieldGroup label="Company Name" value="Acme Corporation" />
                      <FieldGroup label="Industry" value="Technology" />
                      <FieldGroup label="Default Currency" value="USD" />
                      <FieldGroup label="Fiscal Year Start" value="January" />
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <FieldGroup label="Budget Threshold (auto-approve)" value="$10,000" />
                      <FieldGroup label="Max Approval Levels" value="3" />
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            )}

            {activeSection === "notifications" && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                <Card>
                  <CardContent className="p-4 sm:p-6 space-y-5">
                    <h2 className="text-sm font-semibold text-[#0F172A]">Notification Preferences</h2>
                    <div className="space-y-3">
                      {[
                        { label: "New procurement requests", enabled: true },
                        { label: "Approval reminders", enabled: true },
                        { label: "Exception alerts", enabled: true },
                        { label: "Workflow completion", enabled: false },
                        { label: "Agent status changes", enabled: false },
                        { label: "Weekly analytics digest", enabled: true },
                      ].map((pref) => (
                        <ToggleRow key={pref.label} label={pref.label} defaultChecked={pref.enabled} />
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            )}

            {activeSection === "security" && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                <Card>
                  <CardContent className="p-4 sm:p-6 space-y-5">
                    <h2 className="text-sm font-semibold text-[#0F172A]">Security & Compliance</h2>
                    <div className="space-y-3">
                      <ToggleRow label="Two-factor authentication" defaultChecked={true} />
                      <ToggleRow label="SSO enforcement" defaultChecked={false} />
                      <ToggleRow label="Audit logging" defaultChecked={true} />
                      <ToggleRow label="IP allowlist" defaultChecked={false} />
                    </div>
                    <div className="pt-3 border-t border-[#E2E8F0]">
                      <h3 className="text-xs font-medium text-[#0F172A] mb-2">Data Retention</h3>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <FieldGroup label="Audit Logs" value="90 days" />
                        <FieldGroup label="Request History" value="365 days" />
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            )}

            {activeSection === "appearance" && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                <Card>
                  <CardContent className="p-4 sm:p-6 space-y-5">
                    <h2 className="text-sm font-semibold text-[#0F172A]">Appearance</h2>
                    <div className="space-y-4">
                      <div>
                        <label className="text-xs font-medium text-[#334155] block mb-1.5">Theme</label>
                        <div className="flex gap-2">
                          <Badge variant="primary">Light</Badge>
                          <Badge variant="default">Dark</Badge>
                          <Badge variant="default">System</Badge>
                        </div>
                      </div>
                      <ToggleRow label="Compact sidebar" defaultChecked={false} />
                      <ToggleRow label="Show workflow animations" defaultChecked={true} />
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            )}

            {activeSection === "integrations" && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                <Card>
                  <CardContent className="p-4 sm:p-6 space-y-5">
                    <h2 className="text-sm font-semibold text-[#0F172A]">Integrations</h2>
                    <div className="space-y-3">
                      {[
                        { name: "UiPath Orchestrator", status: "connected" },
                        { name: "SAP Ariba", status: "connected" },
                        { name: "Slack", status: "connected" },
                        { name: "NetSuite", status: "disconnected" },
                        { name: "DocuSign", status: "disconnected" },
                      ].map((int) => (
                        <div key={int.name} className="flex items-center justify-between py-2 border-b border-[#F1F5F9] last:border-0">
                          <span className="text-xs text-[#0F172A]">{int.name}</span>
                          <Badge variant={int.status === "connected" ? "success" : "default"}>{int.status}</Badge>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            )}

            {activeSection === "team" && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                <Card>
                  <CardContent className="p-4 sm:p-6 space-y-5">
                    <h2 className="text-sm font-semibold text-[#0F172A]">Team & Permissions</h2>
                    <div className="space-y-3">
                      {[
                        { name: "Sarah Chen", role: "Admin", email: "sarah@acme.com" },
                        { name: "Michael Torres", role: "Approver", email: "michael@acme.com" },
                        { name: "Lisa Park", role: "Viewer", email: "lisa@acme.com" },
                        { name: "David Kim", role: "Admin", email: "david@acme.com" },
                      ].map((user) => (
                        <div key={user.email} className="flex items-center justify-between py-2 border-b border-[#F1F5F9] last:border-0">
                          <div>
                            <p className="text-xs font-medium text-[#0F172A]">{user.name}</p>
                            <p className="text-[10px] text-[#64748B]">{user.email}</p>
                          </div>
                          <Badge variant={user.role === "Admin" ? "primary" : user.role === "Approver" ? "info" : "default"}>{user.role}</Badge>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            )}

            {/* Save */}
            <div className="flex justify-end">
              <Button onClick={handleSave}>
                <Save className="w-3.5 h-3.5" /> Save Changes
              </Button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

function FieldGroup({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <label className="text-xs font-medium text-[#334155] block mb-1">{label}</label>
      <input
        type="text"
        defaultValue={value}
        className="w-full px-3 py-2 border border-[#E2E8F0] rounded-lg text-xs text-[#0F172A] bg-white focus:outline-none focus:ring-2 focus:ring-[#FA4616]/20 focus:border-[#FA4616] transition-all"
      />
    </div>
  );
}

function ToggleRow({ label, defaultChecked }: { label: string; defaultChecked: boolean }) {
  const [checked, setChecked] = useState(defaultChecked);
  return (
    <div className="flex items-center justify-between py-1.5">
      <span className="text-xs text-[#334155]">{label}</span>
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        onClick={() => setChecked(!checked)}
        className={`relative w-9 h-5 rounded-full transition-colors ${checked ? "bg-[#FA4616]" : "bg-[#E2E8F0]"}`}
      >
        <span className={`absolute top-0.5 left-0.5 w-4 h-4 bg-white rounded-full shadow transition-transform ${checked ? "translate-x-4" : ""}`} />
      </button>
    </div>
  );
}

"use client";

/**
 * @file Business Home-2 Interactive Product Sandboxes
 * @module src/components/business/home-2/Home2ProductSandboxes
 * @description Interactive sandbox previews rendered inside Home2ProductsDeck.
 */

import React, { useState } from "react";
import {
  Activity,
  Calendar,
  Cpu,
  Lock,
  RotateCcw,
  Truck,
  Video,
} from "lucide-react";
import type { Home2ProductId } from "./home2Data";

type AsnStatus = "Queued" | "Putaway Complete";
type DispatchStatus = "Staged" | "Dispatched";

const INITIAL_ASN: { asn: string; item: string; bin: string; status: AsnStatus }[] = [
  { asn: "ASN-4082", item: "Valve Assemblies", bin: "Bay A-04", status: "Putaway Complete" },
  { asn: "ASN-4085", item: "Sensor Modules", bin: "Bay B-12", status: "Queued" },
  { asn: "ASN-4089", item: "Distribution Units", bin: "Bay C-03", status: "Queued" },
];

const INITIAL_DISPATCH: { order: string; route: string; cartons: string; status: DispatchStatus }[] = [
  { order: "ORD-8914", route: "Carrier Manifest C1", cartons: "18 cartons", status: "Dispatched" },
  { order: "ORD-8918", route: "Regional Hub Transfer", cartons: "26 cartons", status: "Staged" },
];

function WareHubSandbox() {
  const [view, setView] = useState<"receiving" | "bins" | "dispatch">("receiving");
  const [asnRows, setAsnRows] = useState(INITIAL_ASN);
  const [dispatchRows, setDispatchRows] = useState(INITIAL_DISPATCH);

  const allocateAsn = (asn: string) =>
    setAsnRows((p) => p.map((r) => (r.asn === asn ? { ...r, status: "Putaway Complete" } : r)));

  const releaseOrder = (order: string) =>
    setDispatchRows((p) => p.map((r) => (r.order === order ? { ...r, status: "Dispatched" } : r)));

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap gap-1.5">
          {[
            { id: "receiving" as const, label: "Receiving" },
            { id: "bins" as const, label: "Bin Allocation" },
            { id: "dispatch" as const, label: "Dispatch" },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setView(tab.id)}
              className={`min-h-[36px] px-3 py-1.5 rounded-full text-xs font-semibold transition-colors ${
                view === tab.id ? "bg-[#1266BE] text-white" : "bg-white/12 text-[#E2F1FF] hover:bg-white/20"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
        <button
          type="button"
          onClick={() => {
            setAsnRows(INITIAL_ASN);
            setDispatchRows(INITIAL_DISPATCH);
          }}
          className="min-h-[36px] px-2 inline-flex items-center gap-1.5 text-xs font-mono text-[#7DD3FC] hover:text-white"
        >
          <RotateCcw className="w-3.5 h-3.5" strokeWidth={1.75} aria-hidden="true" />
          <span>Reset</span>
        </button>
      </div>

      {view === "receiving" && (
        <div className="rounded-[14px] border border-white/15 overflow-hidden bg-[#060C1A]">
          {asnRows.map((row) => (
            <div
              key={row.asn}
              className="flex flex-wrap items-center justify-between gap-2 px-3.5 py-2.5 text-xs border-b border-white/[0.08] last:border-b-0"
            >
              <span className="font-mono text-[#7DD3FC]">{row.asn}</span>
              <span className="text-white">{row.item}</span>
              <span className="text-[#DBEAFE]">{row.bin}</span>
              {row.status === "Queued" ? (
                <button
                  type="button"
                  onClick={() => allocateAsn(row.asn)}
                  className="px-3 py-1 rounded-full bg-[#1266BE] hover:bg-[#0E54A0] text-white text-xs font-medium"
                >
                  Allocate Bin
                </button>
              ) : (
                <span className="text-emerald-300 font-medium text-xs">Putaway Complete</span>
              )}
            </div>
          ))}
        </div>
      )}

      {view === "bins" && (
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
          {asnRows.map((row) => (
            <div key={row.bin} className="rounded-[14px] bg-white/[0.07] border border-white/15 p-3 text-left">
              <span className="block text-[11px] font-mono text-[#7DD3FC]">{row.bin}</span>
              <strong className="block text-xs text-white mt-0.5">{row.item}</strong>
              <span className="block text-[11px] text-[#DBEAFE] mt-1">
                {row.status === "Putaway Complete" ? "Stock Tracked" : "Pending Scan"}
              </span>
            </div>
          ))}
        </div>
      )}

      {view === "dispatch" && (
        <div className="rounded-[14px] border border-white/15 overflow-hidden bg-[#060C1A]">
          {dispatchRows.map((item) => (
            <div
              key={item.order}
              className="flex flex-wrap items-center justify-between gap-2 px-3.5 py-2.5 text-xs border-b border-white/[0.08] last:border-b-0"
            >
              <span className="inline-flex items-center gap-2">
                <Truck className="w-3.5 h-3.5 text-[#7DD3FC]" strokeWidth={1.75} aria-hidden="true" />
                <strong className="font-mono text-[#7DD3FC]">{item.order}</strong>
              </span>
              <span className="text-white">{item.route}</span>
              {item.status === "Staged" ? (
                <button
                  type="button"
                  onClick={() => releaseOrder(item.order)}
                  className="px-3 py-1 rounded-full bg-[#1266BE] hover:bg-[#0E54A0] text-white text-xs font-medium"
                >
                  Release Dispatch
                </button>
              ) : (
                <span className="text-emerald-300 font-medium text-xs">Dispatched</span>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

type ConsultState = "Scheduled" | "In Consultation" | "Follow-Up Logged";

const INITIAL_CONSULTS: { id: string; slot: string; visit: string; status: ConsultState }[] = [
  { id: "c1", slot: "09:30 AM", visit: "Initial Teleconsultation", status: "In Consultation" },
  { id: "c2", slot: "10:15 AM", visit: "Diagnostic Review", status: "Scheduled" },
  { id: "c3", slot: "11:00 AM", visit: "Care Plan Follow-Up", status: "Scheduled" },
];

function KaizenCareSandbox() {
  const [view, setView] = useState<"consult" | "schedules">("consult");
  const [visits, setVisits] = useState(INITIAL_CONSULTS);
  const [shift, setShift] = useState<"Morning" | "Afternoon">("Morning");

  const advance = (id: string) =>
    setVisits((p) =>
      p.map((v) =>
        v.id !== id
          ? v
          : {
              ...v,
              status: v.status === "Scheduled" ? "In Consultation" : "Follow-Up Logged",
            }
      )
    );

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex gap-1.5">
          <button
            type="button"
            onClick={() => setView("consult")}
            className={`min-h-[36px] px-3 py-1.5 rounded-full text-xs font-semibold ${
              view === "consult" ? "bg-[#1266BE] text-white" : "bg-white/12 text-[#E2F1FF]"
            }`}
          >
            Teleconsultation Queue
          </button>
          <button
            type="button"
            onClick={() => setView("schedules")}
            className={`min-h-[36px] px-3 py-1.5 rounded-full text-xs font-semibold ${
              view === "schedules" ? "bg-[#1266BE] text-white" : "bg-white/12 text-[#E2F1FF]"
            }`}
          >
            Doctor Schedules
          </button>
        </div>
        <button
          type="button"
          onClick={() => setVisits(INITIAL_CONSULTS)}
          className="min-h-[36px] px-2 inline-flex items-center gap-1.5 text-xs font-mono text-[#7DD3FC] hover:text-white"
        >
          <RotateCcw className="w-3.5 h-3.5" strokeWidth={1.75} aria-hidden="true" />
          <span>Reset</span>
        </button>
      </div>

      {view === "consult" ? (
        <div className="rounded-[14px] border border-white/15 overflow-hidden bg-[#060C1A]">
          {visits.map((row) => (
            <div
              key={row.id}
              className="flex flex-wrap items-center justify-between gap-2 px-3.5 py-2.5 text-xs border-b border-white/[0.08] last:border-b-0"
            >
              <span className="inline-flex items-center gap-1.5 font-mono text-[#7DD3FC]">
                <Video className="w-3.5 h-3.5" strokeWidth={1.75} aria-hidden="true" />
                {row.slot}
              </span>
              <span className="text-white">{row.visit}</span>
              {row.status === "Follow-Up Logged" ? (
                <span className="text-emerald-300 font-medium text-xs">Follow-Up Logged</span>
              ) : (
                <button
                  type="button"
                  onClick={() => advance(row.id)}
                  className="px-3 py-1 rounded-full bg-[#1266BE] hover:bg-[#0E54A0] text-white text-xs font-medium"
                >
                  {row.status === "Scheduled" ? "Start Consult" : "Complete Visit"}
                </button>
              )}
            </div>
          ))}
        </div>
      ) : (
        <div className="space-y-2">
          <div className="flex gap-2">
            {(["Morning", "Afternoon"] as const).map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => setShift(s)}
                className={`px-3 py-1 rounded-full text-xs border ${
                  shift === s ? "border-[#38BDF8] bg-[#1266BE]/35 text-white" : "border-white/20 text-[#DBEAFE]"
                }`}
              >
                {s} Roster
              </button>
            ))}
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {(shift === "Morning"
              ? [
                  { time: "09:00 AM to 12:00 PM", focus: "Primary Teleconsultation" },
                  { time: "12:00 PM to 01:30 PM", focus: "Diagnostic Slot Reviews" },
                ]
              : [
                  { time: "02:00 PM to 04:30 PM", focus: "Specialist Consultations" },
                  { time: "04:30 PM to 06:00 PM", focus: "Follow-Up Care Queue" },
                ]
            ).map((item) => (
              <div key={item.time} className="rounded-[14px] bg-white/[0.07] border border-white/15 p-3 text-left">
                <Calendar className="w-3.5 h-3.5 text-[#7DD3FC]" strokeWidth={1.75} aria-hidden="true" />
                <span className="block text-[11px] font-mono text-[#7DD3FC] mt-1">{item.time}</span>
                <strong className="block text-xs text-white mt-0.5">{item.focus}</strong>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

type SignalState = "Triage Queued" | "Remediation Active" | "Verified Clean";

const INITIAL_SIGNALS: { id: string; signal: string; state: SignalState }[] = [
  { id: "SIG-204", signal: "Over-permissive IAM role", state: "Triage Queued" },
  { id: "SIG-209", signal: "Unrestricted staging security group", state: "Remediation Active" },
];

function KaizenDefenseSandbox() {
  const [signals, setSignals] = useState(INITIAL_SIGNALS);

  const advance = (id: string) =>
    setSignals((p) =>
      p.map((s) =>
        s.id !== id
          ? s
          : {
              ...s,
              state: s.state === "Triage Queued" ? "Remediation Active" : "Verified Clean",
            }
      )
    );

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between text-xs font-mono text-[#93C5FD]">
        <span className="inline-flex items-center gap-1.5">
          <Lock className="w-3.5 h-3.5" strokeWidth={1.75} aria-hidden="true" />
          Cloud posture and remediation triage
        </span>
        <button
          type="button"
          onClick={() => setSignals(INITIAL_SIGNALS)}
          className="inline-flex items-center gap-1.5 hover:text-white"
        >
          <RotateCcw className="w-3.5 h-3.5" strokeWidth={1.75} aria-hidden="true" />
          <span>Reset</span>
        </button>
      </div>

      <div className="rounded-[14px] border border-white/15 overflow-hidden bg-[#060C1A]">
        {signals.map((row) => (
          <div
            key={row.id}
            className="flex flex-wrap items-center justify-between gap-2 px-3.5 py-2.5 text-xs border-b border-white/[0.08] last:border-b-0"
          >
            <span className="font-mono text-[#7DD3FC]">{row.id}</span>
            <span className="text-white">{row.signal}</span>
            {row.state === "Verified Clean" ? (
              <span className="text-emerald-300 font-medium text-xs">Verified Clean</span>
            ) : (
              <button
                type="button"
                onClick={() => advance(row.id)}
                className="px-3 py-1 rounded-full bg-[#1266BE] hover:bg-[#0E54A0] text-white text-xs font-medium"
              >
                {row.state === "Triage Queued" ? "Assign Team" : "Verify Fix"}
              </button>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

function AiGatewaySandbox() {
  const [profile, setProfile] = useState<"Balanced" | "Compliance Strict">("Balanced");
  const [guardrails, setGuardrails] = useState(true);

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex gap-1.5">
          {(["Balanced", "Compliance Strict"] as const).map((m) => (
            <button
              key={m}
              type="button"
              onClick={() => setProfile(m)}
              className={`min-h-[36px] px-3 py-1.5 rounded-full text-xs font-semibold ${
                profile === m ? "bg-[#1266BE] text-white" : "bg-white/12 text-[#E2F1FF]"
              }`}
            >
              {m}
            </button>
          ))}
        </div>
        <button
          type="button"
          onClick={() => setGuardrails((g) => !g)}
          className={`min-h-[36px] inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-mono border ${
            guardrails ? "border-[#38BDF8] bg-[#1266BE]/35 text-[#BAE6FD]" : "border-white/20 text-[#DBEAFE]"
          }`}
        >
          <Cpu className="w-3.5 h-3.5" strokeWidth={1.75} aria-hidden="true" />
          <span>Guardrails: {guardrails ? "Enforced" : "Paused"}</span>
        </button>
      </div>

      <div className="rounded-[14px] border border-white/15 bg-[#060C1A] p-3.5 space-y-2 text-xs">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 text-white font-medium">
            <Activity className="w-3.5 h-3.5 text-[#7DD3FC]" strokeWidth={1.75} aria-hidden="true" />
            Unified Gateway Route
          </span>
          <span className="font-mono text-[#7DD3FC] text-xs">
            {profile === "Compliance Strict" ? "Private Hosted Model" : "Managed Primary Route"}
          </span>
        </div>
        <p className="text-xs text-[#DBEAFE]">
          Prompt inspection {guardrails ? "actively filters sensitive payloads" : "paused for testing"} across connected enterprise apps.
        </p>
      </div>
    </div>
  );
}

export function Home2ProductSandbox({ productId }: { productId: Home2ProductId }) {
  return (
    <div className="h2-sandbox-box">
      {productId === "ware-hub-360" && <WareHubSandbox />}
      {productId === "kaizen-care" && <KaizenCareSandbox />}
      {productId === "kaizen-defense" && <KaizenDefenseSandbox />}
      {productId === "ai-gateway" && <AiGatewaySandbox />}
    </div>
  );
}

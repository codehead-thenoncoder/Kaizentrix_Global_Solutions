"use client";

/**
 * @file Business Home-2 Competencies Atlas
 * @module src/components/business/home-2/Home2CompetenciesAtlas
 * @description Reserved alternate interactive competency explorer.
 */

import React, { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  Boxes,
  BrainCircuit,
  Briefcase,
  CheckCircle2,
  Cloud,
  Code2,
  Database,
  GraduationCap,
  Layers,
  Server,
  ShieldCheck,
  Users,
} from "lucide-react";
import {
  HOME2_COMPETENCIES,
  HOME2_EXECUTION_PHASES,
  type Home2CompetencyId,
  type Home2CompetencyItem,
  type Home2ProductId,
} from "./home2Data";

function CompetencyIcon({
  id,
  className = "w-4 h-4",
}: {
  id: Home2CompetencyId;
  className?: string;
}) {
  const props = {
    className,
    strokeWidth: 1.75 as const,
    "aria-hidden": true as const,
  };
  switch (id) {
    case "software-product":
      return <Code2 {...props} />;
    case "data-engineering":
      return <Database {...props} />;
    case "ai-ml":
      return <BrainCircuit {...props} />;
    case "cloud-devops":
      return <Cloud {...props} />;
    case "it-consulting":
      return <Briefcase {...props} />;
    case "talent-acquisition":
      return <Users {...props} />;
    case "corporate-learning":
      return <GraduationCap {...props} />;
    case "it-infrastructure":
      return <Server {...props} />;
    case "cybersecurity":
      return <ShieldCheck {...props} />;
  }
}

interface Home2CompetenciesAtlasProps {
  selectedCompetencyId: Home2CompetencyId;
  onSelectCompetency: (id: Home2CompetencyId) => void;
  onJumpToProduct: (productId: Home2ProductId) => void;
}

const CORE_LIST = HOME2_COMPETENCIES.filter((c) => c.tier === "core");
const OTHER_LIST = HOME2_COMPETENCIES.filter((c) => c.tier === "other");

export function Home2CompetenciesAtlas({
  selectedCompetencyId,
  onSelectCompetency,
  onJumpToProduct,
}: Home2CompetenciesAtlasProps) {
  const isCoreSelected = CORE_LIST.some((c) => c.id === selectedCompetencyId);
  const [activeCoreId, setActiveCoreId] = useState<Home2CompetencyId>(
    isCoreSelected ? selectedCompetencyId : CORE_LIST[0].id
  );
  const [focusedOtherId, setFocusedOtherId] =
    useState<Home2CompetencyId | null>(
      isCoreSelected ? null : selectedCompetencyId
    );
  const [streamIdx, setStreamIdx] = useState(0);
  const [nodeIdx, setNodeIdx] = useState(0);
  const [panelKey, setPanelKey] = useState(0);

  useEffect(() => {
    if (CORE_LIST.some((c) => c.id === selectedCompetencyId)) {
      setActiveCoreId(selectedCompetencyId);
      setFocusedOtherId(null);
      setStreamIdx(0);
      setNodeIdx(0);
      setPanelKey((k) => k + 1);
    } else {
      setFocusedOtherId(selectedCompetencyId);
    }
  }, [selectedCompetencyId]);

  const activeCore: Home2CompetencyItem =
    CORE_LIST.find((c) => c.id === activeCoreId) ?? CORE_LIST[0];
  const activeCoreIdx = CORE_LIST.findIndex((c) => c.id === activeCore.id);
  const activeStream = activeCore.streams[streamIdx] ?? activeCore.streams[0];
  const activeNode = activeStream?.nodes[nodeIdx] ?? activeStream?.nodes[0];

  const selectCore = (id: Home2CompetencyId) => {
    if (id === activeCore.id) return;
    setActiveCoreId(id);
    setFocusedOtherId(null);
    setStreamIdx(0);
    setNodeIdx(0);
    setPanelKey((k) => k + 1);
    onSelectCompetency(id);
  };

  const stepCore = (dir: -1 | 1) => {
    const nextIdx = (activeCoreIdx + dir + CORE_LIST.length) % CORE_LIST.length;
    selectCore(CORE_LIST[nextIdx].id);
  };

  const handleCoreTabKeyDown = (
    e: React.KeyboardEvent<HTMLButtonElement>,
    idx: number
  ) => {
    let next = idx;
    if (e.key === "ArrowDown" || e.key === "ArrowRight") {
      next = (idx + 1) % CORE_LIST.length;
    } else if (e.key === "ArrowUp" || e.key === "ArrowLeft") {
      next = (idx - 1 + CORE_LIST.length) % CORE_LIST.length;
    } else if (e.key === "Home") {
      next = 0;
    } else if (e.key === "End") {
      next = CORE_LIST.length - 1;
    } else {
      return;
    }
    e.preventDefault();
    const target = CORE_LIST[next];
    selectCore(target.id);
    document.getElementById(`h2-core-tab-${target.id}`)?.focus();
  };

  const handleNodeKeyDown = (
    e: React.KeyboardEvent<HTMLButtonElement>,
    idx: number
  ) => {
    const len = activeStream.nodes.length;
    let next = idx;
    if (e.key === "ArrowRight" || e.key === "ArrowDown") {
      next = (idx + 1) % len;
    } else if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
      next = (idx - 1 + len) % len;
    } else if (e.key === "Home") {
      next = 0;
    } else if (e.key === "End") {
      next = len - 1;
    } else {
      return;
    }
    e.preventDefault();
    setNodeIdx(next);
    document.getElementById(`h2-node-tab-${activeStream.nodes[next].id}`)?.focus();
  };

  return (
    <section
      id="how"
      className="h2-atlas-section"
      data-theme="warm"
      aria-labelledby="h2-atlas-heading"
    >
      <div className="wrap">
        {/* Stacked Editorial Heading (No Eyebrow, Always Visible) */}
        <header className="h2-shead-stack">
          <h2 className="t-headline h2-visible-heading" id="h2-atlas-heading">
            Three Core Disciplines. Six Enterprise Capabilities.
          </h2>
          <p className="t-intro stories__lede">
            Inspect the live engineering architecture behind our three core practices, alongside the six enterprise capabilities that power cloud, security, talent, and operations.
          </p>
        </header>

        {/* PART A: CORE ENGINEERING TOPOLOGY STUDIO (Sticky Left Rail + Interactive Architecture) */}
        <div className="h2-atlas-grid">
          {/* STICKY LEFT CORE SELECTOR */}
          <div className="h2-atlas-rail">
            <div className="h2-atlas-rail__head">
              <span className="h2-atlas-rail__k">Core Engineering Pillars</span>
              <span className="h2-atlas-rail__count">01 to 03</span>
            </div>

            <div
              className="h2-atlas-list"
              role="tablist"
              aria-label="Core engineering disciplines"
            >
              {CORE_LIST.map((item, idx) => {
                const isSelected = item.id === activeCore.id;
                return (
                  <button
                    key={item.id}
                    id={`h2-core-tab-${item.id}`}
                    type="button"
                    role="tab"
                    tabIndex={isSelected ? 0 : -1}
                    aria-selected={isSelected}
                    aria-controls="h2-core-dossier"
                    onClick={() => selectCore(item.id)}
                    onKeyDown={(e) => handleCoreTabKeyDown(e, idx)}
                    className={`h2-atlas-item ${isSelected ? "is-active" : ""}`}
                  >
                    <div className="h2-atlas-item__left">
                      <span className="h2-atlas-item__code">{item.code}</span>
                      <span className="h2-atlas-item__icon is-core">
                        <CompetencyIcon id={item.id} className="w-4 h-4" />
                      </span>
                      <div className="min-w-0">
                        <strong className="h2-atlas-item__title">
                          {item.shortTitle}
                        </strong>
                        <span className="h2-atlas-item__cue">{item.navCue}</span>
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="h2-atlas-rail__note">
              <p>
                Every core discipline connects directly to KGS software platforms, multi-cloud DevOps, and security governance.
              </p>
            </div>
          </div>

          {/* RIGHT ARCHITECTURE STUDIO */}
          <div
            id="h2-core-dossier"
            role="tabpanel"
            aria-labelledby={`h2-core-tab-${activeCore.id}`}
            className="h2-atlas-stage"
          >
            <div key={panelKey} className="h2-atlas-stage__enter">
              <div className="h2-atlas-hero-band">
                <div className="h2-atlas-photo">
                  <Image
                    src={activeCore.image}
                    alt={activeCore.imageAlt}
                    fill
                    sizes="(max-width: 960px) 100vw, 420px"
                    className="object-cover"
                  />
                </div>

                <div className="h2-atlas-brief">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="h2-atlas-badge is-core">
                      <CompetencyIcon id={activeCore.id} className="w-3.5 h-3.5" />
                      <span>
                        {activeCore.tierLabel} · {activeCore.code}
                      </span>
                    </span>

                    <div className="inline-flex items-center gap-1.5">
                      <button
                        type="button"
                        aria-label="Previous core discipline"
                        onClick={() => stepCore(-1)}
                        className="h2-atlas-step-btn"
                      >
                        <ArrowLeft
                          className="w-4 h-4"
                          strokeWidth={1.75}
                          aria-hidden="true"
                        />
                      </button>
                      <button
                        type="button"
                        aria-label="Next core discipline"
                        onClick={() => stepCore(1)}
                        className="h2-atlas-step-btn"
                      >
                        <ArrowRight
                          className="w-4 h-4"
                          strokeWidth={1.75}
                          aria-hidden="true"
                        />
                      </button>
                    </div>
                  </div>

                  <h3 className="h2-atlas-title">{activeCore.title}</h3>
                  <p className="h2-atlas-headline">{activeCore.headline}</p>
                  <p className="h2-atlas-summary">{activeCore.summary}</p>

                  <div className="h2-atlas-impact">
                    <span className="h2-atlas-impact__label">
                      Operational Impact
                    </span>
                    <p>{activeCore.businessImpact}</p>
                  </div>
                </div>
              </div>

              {/* Interactive Signal Topology Diagram */}
              {activeStream && activeNode && (
                <div className="h2-workbench">
                  <div className="h2-workbench__head">
                    <div>
                      <span className="h2-workbench__label">
                        <Layers
                          className="w-3.5 h-3.5"
                          strokeWidth={1.75}
                          aria-hidden="true"
                        />
                        Interactive Architecture Topology
                      </span>
                      <p className="h2-workbench__sub">
                        {activeStream.subtitle}
                      </p>
                    </div>

                    {activeCore.streams.length > 1 && (
                      <div
                        className="h2-workbench__streams"
                        role="group"
                        aria-label="Technology stack options"
                      >
                        {activeCore.streams.map((st, idx) => (
                          <button
                            key={st.id}
                            type="button"
                            aria-pressed={streamIdx === idx}
                            onClick={() => {
                              setStreamIdx(idx);
                              setNodeIdx(0);
                            }}
                            className={`h2-workbench__stream-btn ${
                              streamIdx === idx ? "is-active" : ""
                            }`}
                          >
                            {st.label}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Connected 4-Node Signal Pipeline */}
                  <div
                    className="h2-workbench__nodes"
                    role="tablist"
                    aria-label="Architecture topology nodes"
                  >
                    {activeStream.nodes.map((node, idx) => {
                      const isActive = idx === nodeIdx;
                      return (
                        <button
                          key={node.id}
                          id={`h2-node-tab-${node.id}`}
                          type="button"
                          role="tab"
                          tabIndex={isActive ? 0 : -1}
                          aria-selected={isActive}
                          aria-controls="h2-node-inspector"
                          onClick={() => setNodeIdx(idx)}
                          onKeyDown={(e) => handleNodeKeyDown(e, idx)}
                          className={`h2-workbench__node ${
                            isActive ? "is-active" : ""
                          }`}
                        >
                          <span className="h2-workbench__node-step">
                            {node.step}
                          </span>
                          <strong className="h2-workbench__node-title">
                            {node.title}
                          </strong>
                          <span className="h2-workbench__node-count">
                            {node.tools.slice(0, 2).join(" / ")}
                          </span>
                        </button>
                      );
                    })}
                  </div>

                  {/* High-Contrast Specification Readout */}
                  <div
                    id="h2-node-inspector"
                    className="h2-workbench__inspector"
                    role="tabpanel"
                    aria-labelledby={`h2-node-tab-${activeNode.id}`}
                  >
                    <div className="h2-workbench__inspector-copy">
                      <span className="h2-workbench__inspector-stage">
                        {activeNode.step}
                      </span>
                      <h4 className="h2-workbench__inspector-title">
                        {activeNode.title}
                      </h4>
                      <p className="h2-workbench__inspector-detail">
                        {activeNode.detail}
                      </p>
                    </div>

                    <div className="h2-workbench__inspector-meta">
                      <div>
                        <span className="h2-workbench__meta-k">
                          Verified Stack
                        </span>
                        <div className="h2-workbench__tools">
                          {activeNode.tools.map((tool) => (
                            <span key={tool} className="h2-workbench__tool-pill">
                              {tool}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div className="h2-workbench__output">
                        <CheckCircle2
                          className="w-4 h-4 text-[#4E8A18] shrink-0 mt-0.5"
                          strokeWidth={1.75}
                          aria-hidden="true"
                        />
                        <div>
                          <span className="block text-[11px] font-mono text-[#525B68]">
                            Architecture Output
                          </span>
                          <strong className="block text-xs font-semibold text-[#162038]">
                            {activeNode.output}
                          </strong>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Roles, Deliverables & Connected Product Bridge */}
              <div className="h2-atlas-foot">
                <div className="h2-atlas-foot-col">
                  <span className="h2-atlas-foot-k">Key Engineering Roles</span>
                  <div className="h2-atlas-chip-row">
                    {activeCore.keyRoles.map((role) => (
                      <span key={role} className="h2-atlas-role-chip">
                        {role}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="h2-atlas-foot-col">
                  <span className="h2-atlas-foot-k">Core Deliverables</span>
                  <ul className="h2-atlas-deliv-list">
                    {activeCore.deliverables.map((d) => (
                      <li key={d}>
                        <CheckCircle2
                          className="w-3.5 h-3.5 text-[#1266BE] shrink-0"
                          strokeWidth={1.75}
                          aria-hidden="true"
                        />
                        <span>{d}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {activeCore.connectedProductId &&
                  activeCore.connectedProductName && (
                    <div className="h2-atlas-bridge">
                      <div className="flex items-center gap-2 min-w-0">
                        <Boxes
                          className="w-4 h-4 text-[#1266BE] shrink-0"
                          strokeWidth={1.75}
                          aria-hidden="true"
                        />
                        <span className="text-xs text-[#3f4b5e] truncate">
                          Powers KGS platform:{" "}
                          <strong className="text-[#162038]">
                            {activeCore.connectedProductName}
                          </strong>
                        </span>
                      </div>
                      <button
                        type="button"
                        onClick={() =>
                          onJumpToProduct(activeCore.connectedProductId!)
                        }
                        className="min-h-[44px] px-3 inline-flex items-center gap-1.5 text-xs font-semibold text-[#1266BE] hover:underline whitespace-nowrap shrink-0"
                      >
                        <span>Inspect in Products</span>
                        <ArrowRight
                          className="w-3.5 h-3.5"
                          strokeWidth={1.75}
                          aria-hidden="true"
                        />
                      </button>
                    </div>
                  )}
              </div>
            </div>
          </div>
        </div>

        {/* PART B: SIX ENTERPRISE CAPABILITIES BENTO (All 6 Visible at Once, Zero Buried Tabs) */}
        <div className="h2-cap-bento-wrap">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="space-y-1.5 max-w-[60ch]">
              <h3 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#162038]">
                Six Supporting Enterprise Capabilities.
              </h3>
              <p className="text-sm sm:text-base text-[#525B68] leading-relaxed">
                Surrounding our core engineering pillars with cloud operations, cybersecurity, corporate readiness, IT advisory, and Hire-Train-Deploy delivery.
              </p>
            </div>
            <Link
              href="/business/services"
              className="min-h-[44px] inline-flex items-center gap-1.5 text-sm font-semibold text-[#1266BE] hover:underline whitespace-nowrap"
            >
              <span>View full service matrix</span>
              <ArrowRight
                className="w-4 h-4"
                strokeWidth={1.75}
                aria-hidden="true"
              />
            </Link>
          </div>

          <div className="h2-cap-bento">
            {OTHER_LIST.map((cap, idx) => {
              const isDarkTile = idx === 1 || idx === 2;
              const isWideTile = idx === 1 || idx === 2 || idx === 5;
              const isFocused = focusedOtherId === cap.id;
              return (
                <article
                  key={cap.id}
                  id={`cap-${cap.id}`}
                  className={`h2-cap-card ${
                    isDarkTile ? "h2-cap-card--dark" : "h2-cap-card--light"
                  } ${isWideTile ? "h2-cap-card--wide" : ""} ${
                    isFocused ? "is-focused" : ""
                  }`}
                >
                  {(idx === 0 || idx === 5) && (
                    <div className="h2-cap-card__media" aria-hidden="true">
                      <Image
                        src={cap.image}
                        alt=""
                        fill
                        sizes="(max-width: 960px) 100vw, 440px"
                        className="object-cover"
                      />
                    </div>
                  )}

                  <div className="h2-cap-card__inner">
                    <div className="h2-cap-card__top">
                      <span className="h2-cap-card__icon">
                        <CompetencyIcon id={cap.id} className="w-4 h-4" />
                      </span>
                      <span className="h2-cap-card__code">{cap.code}</span>
                    </div>

                    <div className="h2-cap-card__body">
                      <h4 className="h2-cap-card__title">{cap.title}</h4>
                      <p className="h2-cap-card__summary">{cap.summary}</p>
                    </div>

                    <div className="h2-cap-card__foot">
                      {cap.proofHighlight && (
                        <span className="h2-cap-card__proof">
                          {cap.proofHighlight}
                        </span>
                      )}
                      {cap.connectedProductId && cap.connectedProductName && (
                        <button
                          type="button"
                          onClick={() => onJumpToProduct(cap.connectedProductId!)}
                          className="h2-cap-card__link min-h-[44px]"
                        >
                          <span>See {cap.connectedProductName}</span>
                          <ArrowRight
                            className="w-3.5 h-3.5"
                            strokeWidth={1.75}
                            aria-hidden="true"
                          />
                        </button>
                      )}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>

        {/* PART C: 6-PHASE CONVERGENCE CADENCE (Compact Scannable Timeline) */}
        <div className="h2-cadence-wrap">
          <div className="h2-cadence-head">
            <h3>One Coordinated Delivery Rhythm.</h3>
            <p>
              Core software, data, and AI teams work alongside cloud, security, infrastructure, and talent specialists across six phases.
            </p>
          </div>
          <ol className="h2-cadence-strip">
            {HOME2_EXECUTION_PHASES.map((phase) => (
              <li key={phase.num} className="h2-cadence-step">
                <span className="h2-cadence-step__num">{phase.num}</span>
                <strong className="h2-cadence-step__title">{phase.title}</strong>
                <p className="h2-cadence-step__detail">{phase.detail}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

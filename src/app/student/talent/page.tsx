/**
 * @file Student Portal Talent & Placement Route (/student/talent)
 * @module src/app/student/talent/page
 * @description Renders TalentPageContent scoped to the HTD student placement pipeline.
 */

import React from "react";
import TalentPageContent from "@/components/business/TalentPageContent";

export default function StudentTalentPage() {
  return <TalentPageContent portal="student" />;
}

/**
 * @file Business Talent Redirect Route (/business/talent)
 * @module src/app/business/talent/page
 * @description Redirects legacy /business/talent bookmarks cleanly to /student/talent.
 */

import { redirect } from "next/navigation";

export default function BusinessTalentRedirectPage() {
  redirect("/student/talent");
}

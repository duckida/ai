import { redirect } from "@sveltejs/kit";

import type { PageServerLoad } from "./$types";

/** The old Jev page moved to /decisions when the gateway added the Decisions API. */
export const load: PageServerLoad = () => {
  redirect(308, "/decisions");
};

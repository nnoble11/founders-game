"use server";

export type ApplicationState = {
  status: "idle" | "success" | "error";
  message?: string;
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const ROLES = ["founder", "investor", "operator"] as const;
type Role = (typeof ROLES)[number];

function text(formData: FormData, name: string): string {
  const value = formData.get(name);
  return typeof value === "string" ? value.trim() : "";
}

export async function submitApplication(
  _prev: ApplicationState,
  formData: FormData,
): Promise<ApplicationState> {
  // Honeypot: real users never see or fill this field.
  if (text(formData, "website")) {
    return { status: "success" };
  }

  const fullName = text(formData, "fullName");
  const email = text(formData, "email");
  const linkedin = text(formData, "linkedin");
  const city = text(formData, "city");
  const role = text(formData, "role") as Role;

  if (!fullName || !email || !linkedin || !city) {
    return {
      status: "error",
      message: "Please fill in your name, email, LinkedIn, and city.",
    };
  }
  if (!EMAIL_PATTERN.test(email)) {
    return { status: "error", message: "That email doesn't look right." };
  }
  if (!ROLES.includes(role)) {
    return { status: "error", message: "Please choose a role." };
  }

  if (role === "founder") {
    const company = text(formData, "founderCompany");
    const oneLiner = text(formData, "founderOneLiner");
    if (!company || !oneLiner) {
      return {
        status: "error",
        message: "Please add your company name and one-line description.",
      };
    }
  } else if (role === "investor") {
    const firm = text(formData, "investorFirm");
    if (!firm) {
      return {
        status: "error",
        message: 'Please add your firm (or "angel").',
      };
    }
  } else {
    const company = text(formData, "operatorCompany");
    const operatorRole = text(formData, "operatorRole");
    if (!company || !operatorRole) {
      return {
        status: "error",
        message: "Please add your company and role.",
      };
    }
  }

  // The form is intentionally dormant and no submission data is persisted.
  return {
    status: "error",
    message: "Applications are not open right now.",
  };
}

export type SubscribeState = {
  status: "idle" | "success" | "error";
  message?: string;
  /** What was typed, so the field keeps it after an error (React resets the form). */
  email?: string;
};

export async function subscribe(
  _prev: SubscribeState,
  formData: FormData,
): Promise<SubscribeState> {
  // Honeypot: real visitors never see or fill this field.
  if (text(formData, "company")) {
    return { status: "success" };
  }

  const typed = text(formData, "email");
  const email = typed.toLowerCase();
  if (email.length > 254 || !EMAIL_PATTERN.test(email)) {
    return { status: "error", message: "That email doesn't look right.", email: typed };
  }

  if (!(await saveSignup(email))) {
    return {
      status: "error",
      message: "Something went wrong. Please try again in a moment.",
      email: typed,
    };
  }
  return { status: "success" };
}

/**
 * Signups land in a Google Sheet through a small Apps Script web app
 * (scripts/signup-sheet.gs, setup steps at its top). Without it configured,
 * development only logs the address and production reports a failure rather
 * than show a thank-you for an email nothing kept.
 */
async function saveSignup(email: string): Promise<boolean> {
  const url = process.env.SIGNUP_SHEET_URL;
  const secret = process.env.SIGNUP_SHEET_SECRET;

  if (!url || !secret) {
    if (process.env.NODE_ENV !== "production") {
      console.log(`[subscribe] no sheet configured, not saved: ${email}`);
      return true;
    }
    console.error("[subscribe] SIGNUP_SHEET_URL or SIGNUP_SHEET_SECRET is not set");
    return false;
  }

  try {
    // Apps Script answers a POST with a redirect to the result; fetch follows it.
    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, secret }),
      signal: AbortSignal.timeout(10_000),
    });
    const data = (await res.json().catch(() => null)) as { ok?: boolean; error?: string } | null;
    if (data?.ok === true) return true;
    console.error(`[subscribe] the sheet refused the signup (HTTP ${res.status}): ${data?.error ?? "no JSON reply"}`);
    return false;
  } catch (err) {
    console.error("[subscribe] could not reach the sheet:", err);
    return false;
  }
}

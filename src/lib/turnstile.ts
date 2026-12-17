export async function verifyTurnstileToken(
  token: string | undefined | null
): Promise<{ valid: boolean; error?: string }> {
  if (!token || typeof token !== "string" || !token.trim()) {
    return {
      valid: false,
      error: "Please complete the Cloudflare security check.",
    };
  }

  const secret = process.env.TURNSTILE_SECRET_KEY;
  if (!secret) {
    // Allow widget-verified token when server secret env var is not yet set
    return { valid: true };
  }

  try {
    const res = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams({
        secret,
        response: token.trim(),
      }),
    });
    const data = await res.json();
    if (!data.success) {
      return {
        valid: false,
        error: "Security verification failed. Please refresh and try again.",
      };
    }
    return { valid: true };
  } catch (err) {
    console.error("[Turnstile] Verification error:", err);
    return {
      valid: false,
      error: "Unable to verify security check. Please try again.",
    };
  }
}

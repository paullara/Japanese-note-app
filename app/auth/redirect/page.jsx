import { Suspense } from "react";
import AuthRedirect from "@/app/auth/redirect/auth-redirect";

export default function AuthRedirectPage() {
  return (
    <Suspense fallback={<p>Checking your session...</p>}>
      <AuthRedirect />
    </Suspense>
  );
}

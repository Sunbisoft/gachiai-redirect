import RedirectNotice from "../redirect-notice";

// Catch-all so every path under the old domain shows the notice.
export default function Page() {
  return <RedirectNotice />;
}

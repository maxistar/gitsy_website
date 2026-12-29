// Public Play App Signing certificate for the Android release.
const playSigningCertificate = "51:47:48:5B:60:59:B7:69:AD:2B:6E:49:ED:98:4A:55:41:4F:43:25:74:1A:CD:6B:0B:4C:AC:0A:6F:47:F3:54";
const fingerprints = (process.env.GITSY_APP_SHA256?.trim() || playSigningCertificate)
  .split(",")
  .map(value => value.trim().toUpperCase())
  .filter(Boolean);

if (!fingerprints.length || fingerprints.some(value => !/^([0-9A-F]{2}:){31}[0-9A-F]{2}$/.test(value))) {
  throw new Error("Invalid GITSY_APP_SHA256 signing certificate");
}

export function GET() {
  const links = [{
    relation: ["delegate_permission/common.handle_all_urls"],
    target: {
      namespace: "android_app",
      package_name: "me.maxistar.gitsy",
      sha256_cert_fingerprints: fingerprints
    }
  }];
  return new Response(JSON.stringify(links), {
    headers: { "Content-Type": "application/json" }
  });
}

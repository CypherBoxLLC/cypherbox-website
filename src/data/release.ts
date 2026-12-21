// The newest Cypher Box release on GitHub that has the Android APK attached. The APK button and the /verify/ page
// read it, so update it once the APK of a new release is up, with the values from that release page.
// The APK comes a little after the release itself (it is signed by hand), so this can lag the newest release for a day
// or two.
const REPO = 'https://github.com/CypherBoxLLC/Cypher-Box';

export const APK_RELEASE = {
  version: '0.1.14',
  tag: 'v0.1.14-vc46',
  file: 'cypherbox-0.1.14-vc46.apk',
  sha256: '730f5c17eabe80523f80bd90231ea29c42619b6bfa242a88be06a7e05183a108',
} as const;

export const apkPage = `${REPO}/releases/tag/${APK_RELEASE.tag}`;
export const apkDownload = `${REPO}/releases/download/${APK_RELEASE.tag}/${APK_RELEASE.file}`;

// Fingerprints that stay the same from release to release.
export const KEYS = {
  // The key our GitHub APK is signed with (Android upload key).
  apkSigner: 'F0:85:82:11:0E:05:7A:F7:CA:A1:80:5A:2F:47:0D:73:12:F3:AF:6D:62:3A:A2:6A:AD:28:6C:2E:23:CE:3F:46',
  // The key Google Play signs the store app with (Play App Signing).
  playSigner: '25:5C:92:A4:55:9E:96:28:D2:97:F5:BE:EA:8B:F8:A8:7E:EF:BE:77:B5:9E:69:18:5B:DE:76:16:B6:4F:36:BA',
  // The OpenPGP key release tags are signed with, and where to get it.
  gpg: '1656 230A 46FA E9BC E713 4C12 48C8 5AD5 E8E6 F4CD',
  gpgUrl: 'https://github.com/Bamskki.gpg',
} as const;

export const REPO_DOCS = {
  security: `${REPO}/blob/main/SECURITY.md#verifying-a-published-android-release`,
  build: `${REPO}/blob/main/BUILD.md`,
  dockerfile: `${REPO}/blob/main/Dockerfile.build`,
  buildVerify: `${REPO}/actions/workflows/build-verify.yml`,
} as const;

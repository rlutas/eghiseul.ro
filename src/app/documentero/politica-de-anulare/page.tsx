import { permanentRedirect } from 'next/navigation';

/**
 * documentero.ro is an informational site (12.2026) and sells nothing, so
 * this page no longer has content of its own: it redirects (308) to the home
 * page. The file stays so the URL keeps answering for links and bookmarks.
 */
export default function RedirectToHome() {
  permanentRedirect('/');
}

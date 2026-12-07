import { permanentRedirect } from 'next/navigation';

/** The site sets no cookies (12.2026); the privacy policy says so. */
export default function Page() {
  permanentRedirect('/politica-de-confidentialitate/');
}

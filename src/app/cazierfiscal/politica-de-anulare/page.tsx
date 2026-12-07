import { permanentRedirect } from 'next/navigation';

/**
 * cazierfiscal.com is an informational guide since 07.12.2026: this page
 * described ordering, which the site no longer offers. Kept as a permanent
 * redirect to the home page so old links and search results still resolve.
 */
export default function Page() {
  permanentRedirect('/');
}

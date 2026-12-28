import { redirect } from 'next/navigation';
import { requireReader } from '@/lib/admin';
import { built } from '@/lib/city';

/** Every city has a page of its own. This address is from before that. */
export default async function Page() {
  await requireReader();
  redirect(`/admin/city/${built()[0]}`);
}

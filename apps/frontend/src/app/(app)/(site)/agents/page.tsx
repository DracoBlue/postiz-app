import { Metadata } from 'next';
import { redirect } from 'next/navigation';
import { brandName } from '@gitroom/helpers/utils/brand.name';

export const metadata: Metadata = {
  title: `${brandName()} - Agent`,
  description: '',
};

export default async function Page() {
  return redirect('/agents/new');
}

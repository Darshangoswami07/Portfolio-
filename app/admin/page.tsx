import { redirect } from 'next/navigation';
import { isAdmin } from '@/lib/admin-auth';
import { getCv } from '@/lib/cv-store';
import AdminDashboard from '@/app/components/admin/AdminDashboard';

export const dynamic = 'force-dynamic';

export default async function AdminPage() {
  if (!(await isAdmin())) redirect('/admin/login');

  const cv = await getCv().catch(() => ({
    exists: false,
    url: null,
    filename: 'Darshan_Goswami_CV.pdf',
    updatedAt: null,
    size: null,
    mimeType: 'application/pdf',
  }));

  return <AdminDashboard initialCv={cv} />;
}

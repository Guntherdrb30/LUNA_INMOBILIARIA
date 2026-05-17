
import { UserManagementTable } from '@/components/admin/UserManagementTable'

export default function AdminUsersPage() {
  return (
    <section className="page-shell py-10">
      <h1 className="text-3xl font-semibold">Gestión de usuarios</h1>
      <UserManagementTable />
    </section>
  )
}

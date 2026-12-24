import AdminNavContent from "./admin-nav-content";

export default function AdminSidebar() {
  return (
    <aside className="hidden w-[240px] shrink-0 border-r border-[#E8E8E8] bg-white lg:block">
      <AdminNavContent />
    </aside>
  );
}
import { getServerSession } from 'next-auth';
import { authOptions } from '@/app/api/auth/[...nextauth]/route';

export default async function DashboardPage() {
  const session = await getServerSession(authOptions);

  return (
    <div style={{
      minHeight: "calc(100vh - 56px)",
      background: "var(--nb-bg)",
      padding: "48px 24px",
    }}>
      <div style={{ maxWidth: "720px", margin: "0 auto" }}>
        <div style={{
          background: "var(--nb-card)",
          border: "var(--nb-border)",
          boxShadow: "var(--nb-shadow)",
          padding: "32px",
        }}>
          <h1 style={{
            fontSize: "32px",
            fontWeight: "900",
            marginBottom: "24px",
            letterSpacing: "-1px",
          }}>
            Dashboard
          </h1>

          <div style={{
            background: "var(--nb-accent)",
            border: "var(--nb-border)",
            boxShadow: "var(--nb-shadow-sm)",
            padding: "16px 20px",
            display: "inline-block",
          }}>
            <p style={{ margin: 0, fontWeight: "700", fontSize: "16px" }}>
              Bienvenido,{' '}
              <span style={{ textDecoration: "underline" }}>
                {session?.user?.name}
              </span>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

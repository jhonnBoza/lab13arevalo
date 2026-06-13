import { getServerSession } from 'next-auth';
import { authOptions } from '@/app/api/auth/[...nextauth]/route';
import Image from 'next/image';

export default async function ProfilePage() {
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
            Profile
          </h1>

          <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
            <div style={{
              background: "var(--nb-white)",
              border: "var(--nb-border)",
              boxShadow: "var(--nb-shadow-sm)",
              padding: "12px 16px",
            }}>
              <span style={{ fontSize: "12px", fontWeight: "700", textTransform: "uppercase", letterSpacing: "1px" }}>
                Name
              </span>
              <p style={{ margin: "4px 0 0", fontWeight: "700", fontSize: "18px" }}>
                {session?.user?.name}
              </p>
            </div>

            <div style={{
              background: "var(--nb-white)",
              border: "var(--nb-border)",
              boxShadow: "var(--nb-shadow-sm)",
              padding: "12px 16px",
            }}>
              <span style={{ fontSize: "12px", fontWeight: "700", textTransform: "uppercase", letterSpacing: "1px" }}>
                Email
              </span>
              <p style={{ margin: "4px 0 0", fontWeight: "700", fontSize: "18px" }}>
                {session?.user?.email}
              </p>
            </div>

            {session?.user?.image && (
              <div style={{
                background: "var(--nb-white)",
                border: "var(--nb-border)",
                boxShadow: "var(--nb-shadow-sm)",
                padding: "12px 16px",
              }}>
                <span style={{ fontSize: "12px", fontWeight: "700", textTransform: "uppercase", letterSpacing: "1px" }}>
                  Avatar
                </span>
                <div style={{ marginTop: "10px" }}>
                  <Image
                    height={80}
                    width={80}
                    src={session.user.image}
                    alt="Profile"
                    style={{
                      border: "var(--nb-border)",
                      boxShadow: "var(--nb-shadow-sm)",
                      borderRadius: "0",
                      display: "block",
                    }}
                  />
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

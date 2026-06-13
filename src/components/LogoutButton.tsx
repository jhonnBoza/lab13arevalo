'use client';

import { signOut } from 'next-auth/react';

export default function LogoutButton() {
  return (
    <button
      onClick={() => signOut({ callbackUrl: '/signIn' })}
      style={{
        fontWeight: "700",
        color: "var(--nb-black)",
        padding: "6px 14px",
        border: "var(--nb-border)",
        background: "#ff6b6b",
        boxShadow: "var(--nb-shadow-sm)",
        cursor: "pointer",
        fontSize: "14px",
      }}
    >
      Cerrar Sesión
    </button>
  );
}

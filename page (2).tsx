import { prisma } from "@/lib/db";
import { ProfileForm } from "@/components/admin/ProfileForm";

export const dynamic = "force-dynamic";

export default async function ProfileAdmin() {
  const profile = await prisma.profile.findUnique({ where: { id: "profile-singleton" } });
  return (
    <div>
      <h1 className="font-display text-2xl font-semibold text-ink">Profile</h1>
      <p className="mt-1 font-serif text-sm text-stone">
        The researcher identity shown across the magazine cover, profile, and contact sections.
      </p>
      <div className="mt-6">
        <ProfileForm initial={profile as unknown as Record<string, unknown> | null} />
      </div>
    </div>
  );
}

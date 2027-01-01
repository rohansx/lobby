import type { ReactNode } from "react"
import { StatusBadge } from "@/components/status-badge"
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle } from "@/components/ui/sheet"
import type { Signup } from "@/lib/api"
import { dateTime, num } from "@/lib/format"

interface SignupSheetProps {
  signup: Signup | undefined
  onClose: () => void
}

/** Everything known about one signup, with their full answer. */
export function SignupSheet({ signup: s, onClose }: SignupSheetProps) {
  const details: [string, ReactNode][] = s
    ? [
        ["Status", <StatusBadge key="status" status={s.status} />],
        ["Place", s.position ? `#${num(s.position)}` : ""],
        ["Referrals", String(s.referrals)],
        ["Signed up", dateTime(s.created_at)],
        ["Confirmed", s.confirmed_at && dateTime(s.confirmed_at)],
        ["Invited", s.invited_at && dateTime(s.invited_at)],
        ["Joined", s.joined_at && dateTime(s.joined_at)],
        ["Unsubscribed", s.unsubscribed_at && dateTime(s.unsubscribed_at)],
        ["Signup page", s.source_url],
        ["Referrer", s.referrer],
        ["UTM source", s.utm_source],
        ["UTM medium", s.utm_medium],
        ["UTM campaign", s.utm_campaign],
      ]
    : []
  return (
    <Sheet open={!!s} onOpenChange={(o) => !o && onClose()}>
      <SheetContent className="overflow-y-auto">
        {s && (
          <>
            <SheetHeader>
              <SheetTitle className="pr-8 break-all">{s.email}</SheetTitle>
              <SheetDescription>Signup details</SheetDescription>
            </SheetHeader>
            <div className="space-y-6 px-4 pb-6 text-sm">
              <section>
                <h3 className="mb-2 font-medium">Answer</h3>
                {s.answer ? (
                  // Forms that ask several things join them with " | "; give each its own line.
                  <p className="break-words whitespace-pre-wrap">{s.answer.split(" | ").join("\n")}</p>
                ) : (
                  <p className="text-muted-foreground">No answer.</p>
                )}
              </section>
              <dl className="grid grid-cols-[auto_1fr] gap-x-4 gap-y-2">
                {details
                  .filter(([, value]) => value)
                  .map(([label, value]) => (
                    <div key={label} className="contents">
                      <dt className="text-muted-foreground">{label}</dt>
                      <dd className="min-w-0 break-all">{value}</dd>
                    </div>
                  ))}
              </dl>
            </div>
          </>
        )}
      </SheetContent>
    </Sheet>
  )
}

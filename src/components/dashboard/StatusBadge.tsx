import { Badge, type BadgeVariant } from "@/components/ui/Badge";
import type {
  BookingStatus,
  PaymentStatus,
  UserRole,
  UserStatus,
} from "@/types";

export type StatusValue =
  | BookingStatus
  | PaymentStatus
  | UserStatus
  | UserRole;

const STATUS_VARIANTS: Record<StatusValue, BadgeVariant> = {
  PENDING: "amber",
  UNPAID: "amber",
  PAID: "blue",
  APPROVED: "emerald",
  ACTIVE: "emerald",
  COMPLETED: "teal",
  CANCELLED: "rose",
  BLOCKED: "rose",
  FAILED: "rose",
  PLAYER: "default",
  OWNER: "blue",
  ADMIN: "slate",
};

export interface StatusBadgeProps {
  value: StatusValue;
  className?: string;
}

export function StatusBadge({ value, className }: StatusBadgeProps) {
  return (
    <Badge variant={STATUS_VARIANTS[value]} className={className}>
      {value}
    </Badge>
  );
}

export const badgeVariants = ["High", "Medium", "Low"] as const;

export type BadgeVariant = (typeof badgeVariants)[number];

export interface BadgeProps {
  label: string;
  variant?: BadgeVariant;
}

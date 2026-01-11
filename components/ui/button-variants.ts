import { cva, type VariantProps } from "class-variance-authority";

export const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        default:
          "relative overflow-hidden bg-primary text-primary-foreground shadow hover:brightness-110 active:brightness-95 before:pointer-events-none before:absolute before:inset-y-0 before:left-0 before:w-20 before:-translate-x-28 before:skew-x-[-18deg] before:bg-white/20 before:opacity-0 before:transition-all before:duration-500 hover:before:translate-x-[420%] hover:before:opacity-100",
        secondary:
          "bg-secondary text-secondary-foreground hover:brightness-110 active:brightness-95",
        outline:
          "border border-border bg-transparent hover:bg-white/5 active:bg-white/10",
        ghost: "hover:bg-white/5 active:bg-white/10",
        destructive:
          "bg-red-600 text-white hover:bg-red-500 active:bg-red-700"
      },
      size: {
        default: "h-10 px-4 py-2",
        sm: "h-9 rounded-md px-3",
        lg: "h-11 rounded-md px-6",
        icon: "h-10 w-10"
      }
    },
    defaultVariants: {
      variant: "default",
      size: "default"
    }
  }
);

export type ButtonVariantProps = VariantProps<typeof buttonVariants>;


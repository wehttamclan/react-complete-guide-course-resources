type ButtonProps = {
  children: React.ReactNode;
  secondary?: boolean;
} & React.ComponentPropsWithoutRef<'button'>;

const secondaryClasses = "px-6 py-2 rounded-md text-stone-800 hover:text-stone-950";
const primaryClasses = 'px-6 py-2 rounded-md bg-stone-800 text-stone-50 hover:bg-stone-950'

export default function Button({ children, secondary, ...props }: ButtonProps) {
  const classNames = secondary ? secondaryClasses : primaryClasses;

  return <button className={classNames} {...props}>{children}</button>
}
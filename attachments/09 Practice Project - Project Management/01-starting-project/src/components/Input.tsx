import { ForwardedRef, forwardRef } from "react";

type InputProps = {
  label: string;
  textarea?: boolean;
} & React.ComponentPropsWithoutRef<'input'>
  & React.ComponentPropsWithoutRef<'textarea'>;

const classNames = 'w-full p-1 border-b-2 rounded-sm border-stone-300 bg-stone-200 text-stone-600 focus:outline-none focus:border-stone-600';

const Input = forwardRef<HTMLInputElement | HTMLTextAreaElement, InputProps>(
  ({ label, textarea = false, ...props }, ref) => {
    return (
      <p className="flex flex-col gap-1 my-4">
        <label className="text-sm font-bold uppercase text-stone-500">{label}</label>
        {textarea
          ? <textarea className={classNames} ref={ref as React.Ref<HTMLTextAreaElement>} {...props}/>
          : <input className={classNames} ref={ref as React.Ref<HTMLInputElement>} {...props} />}
      </p>
    );
  });

export default Input;
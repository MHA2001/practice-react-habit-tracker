export default function Button({children, type="button",className="", disabled=false , ...props}) {
  return (
		<button 
      type={type}
      disabled={disabled}
      {...props}
      className={
        `bg-accent hover:opacity-90 active:scale-95 transition-all px-4 py-2 rounded-md font-medium 
        focus-visible:outline-2 focus-visible:outline-white cursor-pointer
        disabled:bg-btn-disabled-bg disabled:text-btn-disabled-text disabled:cursor-default disabled:active:scale-100
         ${className}`}>
      {children}
    </button>
	);
}

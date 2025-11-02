import {twMerge} from "tailwind-merge";
export default function Pointer(props:{
    name:string;color?:'red'|'blue'
}) {
    const {name,color='red'}=props;
return(
    <div className="relative">
            <svg
      xmlns="http://www.w3.org/2000/svg"
      width="32"
      height="32"
      fill="currentColor"
      viewBox="0 0 24 24"
    >
      <path d="M3 2l8.485 8.485-3.536.707 5.657 9.9 1.414-.707-5.657-9.9 3.536-.707L3 2z" className="text-white size-5" />
    </svg>
    <div className="absolute top-full left-full">
        <div className={twMerge ("inline-flex rounded-full font-bold text-sm bg-blue-500 px-2 rounded-tl-none,color==='red' && 'bg-red-500'" )}>
            {name}
        </div>
    </div>
    </div>
)
}
import Link from 'next/link';

export default function Button(props: {
  label: string;
  icon: string;
  link: string;
}) {
  return (
    <Link
      href={props.link}
      target='_blank'
      rel='noopener noreferrer'>
      <button className='px-4 py-2 inline-flex justify-center items-center gap-2 rounded-2xl cursor-pointer text-white bg-foreground/85 hover:bg-[#bb004d] shadow-xl shadow-foreground/45 hover:shadow-[#bb004ed4] transition-[background-color,box-shadow,scale] max-sm:w-44 max-sm:py-3.5 max-sm:gap-3 max-sm:justify-start max-sm:active:scale-[1.03] max-sm:active:bg-[#bb004d] max-sm:active:shadow-[#bb004ed4] max-sm:will-change-transform'>
        <img
          src={props.icon}
          className='size-7 brightness-0 invert max-sm:size-6'
        />
        <p className='text-2xl font-bold max-sm:text-2xl'>{props.label}</p>
      </button>
    </Link>
  );
}

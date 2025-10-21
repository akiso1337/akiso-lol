import Link from 'next/link';

export default function NotFound() {
  return (
    <div className='w-full min-h-screen flex flex-col items-center justify-center font-sans'>
      <img
        src='/Obanai.jpg'
        className='size-64 rounded-full object-cover'
      />
      <h1 className='mt-8 mb-4 text-5xl text-white'>404 Not Found</h1>
      <Link href='/'>
        <button className='px-4 py-2 inline-flex justify-center items-center gap-2 rounded-2xl cursor-pointer text-white bg-foreground/85 hover:bg-[#bb004d] shadow-xl shadow-foreground/45 hover:shadow-[#bb004ed4] transition-[background-color,box-shadow,scale] max-sm:w-44 max-sm:py-3.5 max-sm:gap-3 max-sm:justify-start max-sm:active:scale-[1.03] max-sm:active:bg-[#bb004d] max-sm:active:shadow-[#bb004ed4] max-sm:will-change-transform'>
          <img
            src='/svg/home.svg'
            className='size-7 brightness-0 invert'
          />
          <p className='text-2xl font-bold'>Return home</p>
        </button>
      </Link>
    </div>
  );
}

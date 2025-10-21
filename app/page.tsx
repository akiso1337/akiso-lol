import BackgroundVideo from './components/background-video';
import Button from './components/button';

const githubUrl = 'https://github.com/akiso1337';
const telegramUrl = 'https://t.me/akisoafk';
const spotifyUrl =
  'https://open.spotify.com/user/0crvkf9kem1ktizzp3lgxfhri?si=1c7451c3b74e4d8c';

export default function Home() {
  return (
    <div className='w-full min-h-svh flex flex-col items-center justify-center font-sans overflow-hidden'>
      <BackgroundVideo />
      <div className='z-10 flex flex-col items-center'>
        <h2 className='z-20 text-3xl font-bold font-jp tracking-widest text-white opacity-80 text-shadow-[0_0_20px_rgb(256_256_256/0.75)] max-sm:text-2xl'>
          黒い死神
        </h2>
        <h1 className='my-[-4px] text-9xl font-bold font-name text-white text-shadow-[0_0_70px_rgb(256_256_256/0.85)] select-none max-sm:text-8xl'>
          AKISO
        </h1>
      </div>
      <div className='z-20 flex gap-2 max-sm:flex-col max-sm:mt-5 max-sm:gap-3.5 max-sm:items-center'>
        <Button
          label='Github'
          icon='/svg/github.svg'
          link={githubUrl}
        />
        <Button
          label='Telegram'
          icon='/svg/telegram.svg'
          link={telegramUrl}
        />
        <Button
          label='Spotify'
          icon='/svg/spotify.svg'
          link={spotifyUrl}
        />
      </div>
    </div>
  );
}

import heroPattern from '../assets/img/bg-pattern-1.svg'
import logo from '../assets/img/logo.svg'
import bgDesktop from '../assets/img/bg-main-desktop.png'
import bgTablet from '../assets/img/bg-main-tablet.png'
import bgMobile from '../assets/img/bg-main-mobile.png'

export default function Hero(props) {
  return (
    <section className='py-10'>

      <div className="absolute inset-0 -z-10">
        <picture>
          <source media="(min-width: 768px)" srcSet={bgTablet} />
          <source media="(min-width: 1024px)" srcSet={bgDesktop} />
          <img 
            src={bgMobile} 
            alt="Background" 
            className="w-full h-full object-cover" 
          />
        </picture>
      </div>

      <div className='relative 
                      max-w-maxContent mx-auto px-6'>

        <img src={logo} alt="equalizer Logo" className='w-[144px] mb-[64px] sm:mb-[128px]'/>
        <h1 className='mb-[40px]
                      max-w-[12ch] lg:max-w-[15ch] text-[40px] sm:text-[64px] lg:text-[88px]'>{props.heroTitle}</h1>
        <p className='max-w-[40ch] lg:max-w-[60ch]'>{props.heroIntro}</p>

        <img src={heroPattern} alt="pattern" className='w-[260px] hidden absolute -z-2 top-0 right-0 translate-x-1/4 -translate-y-1/5 sm:block lg:-translate-x-1/5'/>
      </div>
    </section>
  )
}

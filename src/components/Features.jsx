import appleIcon from '../assets/img/icon-apple.svg'
import androidIcon from '../assets/img/icon-android.svg'
import mockup from '../assets/img/illustration-app.png'
import featurepattern from '../assets/img/bg-pattern-2.svg'

export default function Features(props) {
    return (
        <section className='my-40 sm:px-6'>

            <div className='relative max-w-maxContent mx-auto sm:rounded-2xl
                            bg-body'>

                <img src={mockup} alt="a phone mockup" className='relative -top-25 left-1/2 -translate-x-1/2 sm:left-[26%]
                                                                w-[200px] sm:w-[270px] lg:w-[350px] z-3'/>

                <div className='sm:rounded-2xl relative z-4 sm:absolute sm:right-1/10 sm:top-20 lg:top-50 sm:max-w-[360px] lg:max-w-[450px]
                                py-15 px-6 lg:py-20
                                bg-cardBg'>
                    <h2 className='mb-8 text-[40px]'>{props.featureTitle}</h2>
                    <p className='mb-8'>{props.featureIntro}</p>
                    <h3 className='mb-8'><span className='text-bold text-[70px]'>$4</span> / month</h3>
                    <button className='btn-primary mb-2'><img src={appleIcon} alt="icon" className='w-[17px]'/>{props.iosBtn}</button> 
                    <button className='btn-secondary'><img src={androidIcon} alt="icon" className='w-[17px]'/>{props.AndroidBtn}</button>
                </div>

                <img src={featurepattern} alt="pattern2" className='w-[300px] absolute z-1 top-0 left-1/2 -translate-x-1/2 sm:left-0 sm:translate-x-0 lg:left-1/2 lg:-translate-x-1/2' />

            </div>
        </section>
    )
}













import Hero from './components/Hero.jsx'
import Footer from './components/Footer.jsx'
import Features from './components/Features.jsx'
import content from './data/content.json'


export default function App() {

  return (
    <main className="w-full overflow-hidden relative">

      <Hero heroTitle={content.heroTitle} heroIntro={content.heroIntro}/>
      <Features featureTitle={content.featureTitle} featureIntro={content.featureIntro} featurePrice={content.featurePrice} iosBtn={content.iosBtn} AndroidBtn={content.AndroidBtn}/>
      <Footer copyRight={content.copyRight}/>

    </main>
  )
}


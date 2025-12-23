
import BasicBox from '@/components/BasicBox'
import StaggerImages from '@/components/StaggerImages'
import ScrollRevealText from '@/components/ScrollRevealText'
import ZoomImage from '../components/ZoomImage'
import Header from '@/components/Header'
import GradientTitle from '@/components/GradientTitle'
import ImageCompareSlider from '@/components/ImageCompareSlider'
import UnderlinedHeading from '../components/UnderlinedHeading'
import StickySplitSection from '@/components/StickySplitSection'
import WhileInView from '@/components/WhileInView'

export default function Home() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main className="flex min-h-screen w-full max-w-3xl flex-col items-center justify-between py-32 px-16 bg-white dark:bg-black sm:items-start">
        <Header />
        <div className="flex flex-col items-center gap-6 text-center sm:items-start sm:text-left mt-16">
          <BasicBox />
          <StaggerImages />
          <ScrollRevealText />
          <ZoomImage />
        </div>
        <div className={'w-full flex justify-center items-center my-6'}>
          <GradientTitle
            text="Vibrant Headphone Choices"
            startColor="#F6C38B"
            endColor="#2E2D2B"
          />
        </div>
        <div className={'w-full'}>
          <ImageCompareSlider
            leftSrc="/images/headphones/headphones-left.jpg"
            rightSrc="/images/headphones/headphones-right.jpg"
          />
        </div>
        <div className={'w-full flex justify-center items-center my-6'}>
          <UnderlinedHeading
            text="Experience the Difference"
            underlineIndex={2}
          />
        </div>
        <div className={'w-full flex justify-center items-center my-6'}>
          <WhileInView imageSrc="/images/skater-2.png" />
        </div>
        <div className={'w-full flex justify-center items-center my-6'}>
          <StickySplitSection allowReverse={false} imageSrc="/images/skater-1.png" />
        </div>
        <div className="flex flex-col gap-4 text-base font-medium sm:flex-row"></div>
      </main>
    </div>
  )
}

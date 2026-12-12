import CoverageSection from './home/CoverageSection'
import FrameworksSection from './home/FrameworksSection'
import HeroSection from './home/HeroSection'
import SizeScaleSection from './home/SizeScaleSection'
import SpecSection from './home/SpecSection'

interface HomePageProps {
  flagCount: number
  onBrowse: () => void
  onFlagSelect: (code: string) => void
}

export default function HomePage({ flagCount, onBrowse, onFlagSelect }: HomePageProps) {
  return (
    <>
      <HeroSection flagCount={flagCount} onBrowse={onBrowse} />
      <SpecSection />
      <SizeScaleSection />
      <FrameworksSection />
      <CoverageSection flagCount={flagCount} onBrowse={onBrowse} onFlagSelect={onFlagSelect} />
    </>
  )
}

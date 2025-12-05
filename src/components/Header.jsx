'use client'

import ShrinkingTitle from '@/components/ShrinkingTitle'
import ShrinkingLogo from '@/components/ShrinkingLogo'
import TranslateMe from '@/utils/translating/translating'

const Header = () => {
  return (
    <header className="fixed top-0 left-0 w-full z-50 h-16">
      {/* фон/бордер хедера */}
      <div className="absolute inset-0 border-b shadow-sm border-gray-300 backdrop-blur-md bg-white/70">
        <div className={'h-full w-full flex items-center justify-end'}>
          <TranslateMe />
        </div>
      </div>

      {/* сам заголовок */}
      {/* <ShrinkingTitle /> */}
      <ShrinkingLogo />
    </header>
  )
}

export default Header
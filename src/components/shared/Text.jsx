'use client'

import clsx from 'clsx'
import { useEffect, useState } from 'react'
import { TranslatedText } from '@/utils/translating/translating'

// === Хук для визначення типу екрана ===========================
const getScreenTypeByWidth = (width) => {
  if (width < 640) return 'isMobile' // ~sm
  if (width < 1024) return 'isTablet' // ~md/lg
  if (width < 1440) return 'isLaptop' // ~xl
  return 'isDesktop' // ≥1440
}

const useScreenType = () => {
  const [screenType, setScreenType] = useState('isMobile')

  useEffect(() => {
    const update = () => {
      setScreenType(getScreenTypeByWidth(window.innerWidth))
    }

    update() // одразу при маунті
    window.addEventListener('resize', update)
    return () => window.removeEventListener('resize', update)
  }, [])

  return screenType
}
// =============================================================

const Text = ({
  type = 'normal',
  as: Tag = 'p',
  fontFamily = 'urbanist',
  fontWeight = 'normal',
  lineHeight = 'tight',
  children,
  className,
  noTranslate = false,
  textShadow = null, // 'black' | 'white' | null
  color,
}) => {
  const screenType = useScreenType()

  const sizeMap = {
    xxl: {
      isMobile: 'text-[30px]',
      isTablet: 'text-[36px]',
      isLaptop: 'text-[48px]',
      isDesktop: 'text-[48px]',
    },
    banner: {
      isMobile: 'text-[28px]',
      isTablet: 'text-[36px]',
      isLaptop: 'text-[36px]',
      isDesktop: 'text-[36px]',
    },
    title: {
      isMobile: 'text-[20px]',
      isTablet: 'text-[30px]',
      isLaptop: 'text-[36px]',
      isDesktop: 'text-[36px]',
    },
    normal: {
      isMobile: 'text-[22px]',
      isTablet: 'text-[22px]',
      isLaptop: 'text-[24px]',
      isDesktop: 'text-[24px]',
    },
    regular: {
      isMobile: 'text-[19px]',
      isTablet: 'text-[19px]',
      isLaptop: 'text-[22px]',
      isDesktop: 'text-[22px]',
    },
    tiny: {
      isMobile: 'text-[17px]',
      isTablet: 'text-[17px]',
      isLaptop: 'text-[19px]',
      isDesktop: 'text-[19px]',
    },
    small: {
      isMobile: 'text-[16px]',
      isTablet: 'text-[16px]',
      isLaptop: 'text-[17px]',
      isDesktop: 'text-[17px]',
    },
    extraSmall: {
      isMobile: 'text-[14px]',
      isTablet: 'text-[14px]',
      isLaptop: 'text-[15px]',
      isDesktop: 'text-[15px]',
    },
  }

  const sizeClass =
    (sizeMap[type] && sizeMap[type][screenType]) || 'text-[16px]'

  const fontClasses = {
    josefin: 'font-josefin',
    maven: 'font-maven',
    oblik: 'font-oblik',
    fraunces: 'font-fraunces',
    urbanist: 'font-urbanist',
  }

  const fontWeightClasses = {
    thin: 'font-thin',
    light: 'font-light',
    normal: 'font-normal',
    medium: 'font-medium',
    bold: 'font-bold',
    extrabold: 'font-extrabold',
  }

  const lineHeightValues = {
    none: '1',
    tight: '1.2',
    snug: '1.3',
    normal: '1.5',
    relaxed: '1.6',
    loose: '1.7',
  }

  return (
    <Tag
      className={clsx(
        sizeClass,
        fontClasses[fontFamily],
        fontWeightClasses[fontWeight],
        className
      )}
      style={{
        lineHeight: lineHeightValues[lineHeight],
        color,
        ...(textShadow === 'black' && {
          textShadow: '1px 1px 1px rgba(25, 25, 112, 0.7)',
        }),
        ...(textShadow === 'white' && {
          textShadow: '1px 1px 1px rgba(255, 255, 255, 0.7)',
        }),
      }}
    >
      {typeof children === 'string' || typeof children === 'number' ? (
        noTranslate ? (
          children
        ) : (
          <TranslatedText text={String(children)} />
        )
      ) : (
        children
      )}
    </Tag>
  )
}

export default Text

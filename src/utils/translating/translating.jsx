'use client'

import { useEffect, useState } from 'react'
import translate from 'translate'
import languagesAndCodes from './languagesAndCodes'
import SelectField from '@/components/shared/SelectField'
import { useLanguage } from './language-context'

translate.key = process.env.NEXT_PUBLIC_TRANSLATE_API_KEY || ''

// Допоміжна функція: визначає тип екрана по ширині
const getScreenTypeFromWidth = (width) => {
  if (width < 640) return 'isMobile'
  if (width < 1024) return 'isTablet'
  if (width < 1280) return 'isLaptop'
  return 'isDesktop'
}

export default function TranslateMe({ textColor = 'black' }) {
  const { updateLanguageIndex } = useLanguage()
  const [languageIndex, setLanguageIndex] = useState(0)

  // 🔹 Локальний screenType без Redux
  const [screenType, setScreenType] = useState('isMobile')

  useEffect(() => {
    // визначаємо розмір при першому маунті
    const updateScreenType = () => {
      const width = window.innerWidth
      setScreenType(getScreenTypeFromWidth(width))
    }

    updateScreenType()
    window.addEventListener('resize', updateScreenType)
    return () => window.removeEventListener('resize', updateScreenType)
  }, [])

  // 🔹 відновлюємо мову з localStorage
  useEffect(() => {
    const savedIndex = localStorage.getItem('next-test-motion.languageIndex')
    if (savedIndex !== null) {
      const parsed = Number(savedIndex)
      if (!Number.isNaN(parsed) && parsed !== languageIndex) {
        setLanguageIndex(parsed)
        updateLanguageIndex(parsed)
      }
    }
  }, [languageIndex, updateLanguageIndex])

  const options = languagesAndCodes.languages.map((language, index) => ({
    value: index.toString(),
    label:
      screenType !== 'isDesktop' ? language.code.toUpperCase() : language.lang,
  }))

  const handleChange = async (selectedOption) => {
    const selectedIndex = Number(selectedOption.value)
    setLanguageIndex(selectedIndex)
    updateLanguageIndex(selectedIndex)
    localStorage.setItem(
      'next-test-motion.languageIndex',
      selectedIndex.toString()
    )
  }

  return (
    <div>
      <SelectField
        name="language"
        value={options[languageIndex]}
        handleChange={handleChange}
        placeholder="Language"
        required={true}
        options={options}
        width={screenType !== 'isDesktop' ? 80 : 125}
        topPlaceholder={false}
        textColor={textColor}
      />
    </div>
  )
}

// =================== далі без змін ===================

export async function translateMyText(text = '', languageIndex) {
  const { languages } = languagesAndCodes
  const lang = languages[languageIndex]

  if (lang) {
    const result = await translate(text, lang.code)
    return result
  } else {
    throw new Error('Language not found')
  }
}

export const useTranslate = (text) => {
  const [translatedText, setTranslatedText] = useState(text)
  const { languageIndex } = useLanguage()

  const normalizeCase = (text) => {
    if (typeof text === 'string') {
      return text.replace(
        /(^|\.\s+)([a-z])/g,
        (_, prefix, letter) => prefix + letter.toUpperCase()
      )
    }

    if (Array.isArray(text)) {
      return text
        .join('')
        .replace(
          /(^|\.\s+)([a-z])/g,
          (_, prefix, letter) => prefix + letter.toUpperCase()
        )
    }

    return ''
  }

  useEffect(() => {
    translateMyText(text, languageIndex)
      .then((res) => {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
        if (emailRegex.test(res)) {
          setTranslatedText(res)
        } else {
          setTranslatedText(normalizeCase(res))
        }
      })
      .catch((err) => console.error(err))
  }, [text, languageIndex])

  return translatedText
}

export const TranslatedText = ({ text }) => {
  const translatedText = useTranslate(text)
  return <>{translatedText}</>
}

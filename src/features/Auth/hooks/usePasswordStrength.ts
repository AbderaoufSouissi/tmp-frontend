import { useMemo, useState } from 'react'

const requirements = [
  { regex: /.{12,}/, text: 'At least 12 characters' },
  { regex: /[a-z]/, text: 'At least 1 lowercase letter' },
  { regex: /[A-Z]/, text: 'At least 1 uppercase letter' },
  { regex: /[0-9]/, text: 'At least 1 number' },
  {
    regex: /[!@#$%^&*()_+-=\[\]{};':"\\|,.<>/?]/,
    text: 'At least 1 special character'
  }
]

export function usePasswordStrength() {
  const [password, setPassword] = useState('')
  const [isVisible, setIsVisible] = useState(false)

  const strength = requirements.map(req => ({
    met: req.regex.test(password),
    text: req.text
  }))

  const strengthScore = useMemo(() => {
    return strength.filter(req => req.met).length
  }, [strength])

  const getColor = (score: number) => {
    if (score === 0) return 'bg-border'
    if (score <= 1) return 'bg-destructive'
    if (score <= 2) return 'bg-orange-500 '
    if (score <= 3) return 'bg-amber-500'
    if (score === 4) return 'bg-yellow-400'

    return 'bg-green-500'
  }

 

  const toggleVisibility = () => setIsVisible(prevState => !prevState)

  return {
    password,
    setPassword,
    isVisible,
    strength,
    strengthScore,
    getColor,
    toggleVisibility
  }
}
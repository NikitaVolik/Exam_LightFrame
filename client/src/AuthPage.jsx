import { useState } from "react";
import { api } from "./api.js";

const registerFields = [
  ['login', 'Логин', 'text', 'username'],
  ['password', 'Пароль', 'password', 'new-password'],
  ['full_name', 'ФИО', 'text', 'name'],
  ['phone_number', 'Телефон', 'tel', 'tel'],
  ['email', 'Email', 'text', 'email']
]

const loginFields = [
  ['login', 'Логин', 'text', 'username'],
  ['password', 'Пароль', 'password', 'current-password']
]

export default function AuthPage({ register = false }) {
  const [form, setForm] = useState({
    login: '',
    password: '',
    full_name: '',
    phone_number: '',
    email: ''
  })
  const [error, setError] = useState('')
  const [errors, setErrors] = useState({})
  const [message, setMessage] = useState('')
  const [saving, setSaving] = useState(false)
  const fields = register ? registerFields : loginFields

  function formatPhone(value) {
    let digits = value.replace(/\D/g, '')

    if (digits.startsWith('8')) {
      digits = digits.slice(1)
    } else if (digits.length === 11 && digits.startsWith('7')) {
      digits = digits.slice(1)
    }

    digits = digits.slice(0, 10)

    if (!digits) return ''

    let result = `8(${digits.slice(0, 3)}`

    if (digits.length > 3) result += `)${digits.slice(3, 6)}`
    if (digits.length > 6) result += `-${digits.slice(6, 8)}`
    if (digits.length > 8) result += `-${digits.slice(8, 10)}`

    return result
  }

  async function submit(event) {
    event.preventDefault()

    if (saving) return

    setSaving(true)
    setError('')
    setErrors({})
    setMessage('')
    
    try {
      const data = await api(register ? '/register' : '/login', {
        method: 'POST',
        body: JSON.stringify(form)
      })

      if (register) {
        setForm({
          login: '',
          password: '',
          full_name: '',
          phone_number: '',
          email: ''
        })
        setMessage(data.message)
      } else {
        sessionStorage.setItem('exam-token', data.token)
        window.location.assign(data.user.role === 'admin' ? '/admin' : '/')
      }
    } catch (err) {
      setError(err.message)
      setErrors(err.fields || {})
    } finally {
      setSaving(false)
    }
  }

  return (
    <>
      <h1>{register ? 'Регистрация' : 'Вход'}</h1>
      <form className="card stack" onSubmit={submit} noValidate>
        {fields.map(([name, label, type, autoComplete]) => (
          <label className="field" key={name}>
            <span>{label}</span>
            <input
              type={type}
              name={name}
              value={form[name]}
              autoComplete={autoComplete}
              required
              disabled={saving}
              aria-invalid={Boolean(errors[name])}
              aria-describedby={errors[name] ? `${name}-error` : undefined}
              onChange={event => {
                const value = event.target.value

                setForm(current => ({
                  ...current,
                  [name]: name === 'phone_number' ? formatPhone(value) : value
                }))
              }}
              placeholder={name === 'phone_number' ? '8(XXX)XXX-XX-XX' : undefined}
            />
            {errors[name] && (
              <small className="field-error" id={`${name}-error`}>
                {errors[name]}
              </small>
            )}
          </label>
        ))}
        {error && <p className="form-error" role="alert">{error}</p>}
        {message && <p className="form-message" role="status">{message} <a href="/login">Войти</a></p>}
        <button className="btn" disabled={saving}>
          {saving ? "Подождите..." : register ? "Создать пользователя" : "Войти"}
        </button>
        <a href={register ? "/login" : "/register"}>
          {register ? "Уже зарегистрированы? Вход" : "Ещё не зарегистрированы? Регистрация"}
        </a>
      </form>
    </>
  )
}

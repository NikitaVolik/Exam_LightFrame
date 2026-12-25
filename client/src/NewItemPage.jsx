import { useState } from "react";
import { api } from "./api.js";

export default function NewItemPage() {
  const [form, setForm] = useState({
    title: '',
    category: '',
    type_space: '',
    organizing_shoot: '',
    start_date: '',
    start_time: '',
    payment_method: ''
  })
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')
  const [message, setMessage] = useState('')

  function change(event) {
    const { name, value } = event.target
    setForm(current => ({ ...current, [name]: value }))
    setMessage('')
  }

  async function submit(event) {
    event.preventDefault()

    if (saving) return

    setSaving(true)
    setError('')
    setMessage('')
    
    try {
      const data = await api('/items', {
        method: 'POST',
        body: JSON.stringify(form)
      })

      setForm({
        title: '',
        category: '',
        type_space: '',
        organizing_shoot: '',
        start_date: '',
        start_time: '',
        payment_method: ''
      })
      setMessage(`${data.message}. Номер: ${data.id}`)
    } catch (err) {
      setError(err.message)
    } finally {
      setSaving(false)
    }
  }

  if (message) {
    return (
      <section className="card stack">
        <h1>Заявка оформлена</h1>
        <p className="form-message" role="status">{message}</p>
        <button type="button" className="btn" onClick={() => window.location.assign("/account")}>Мои заявки</button>
      </section>
    )
  }

  return (
    <>
      <h1>Новая заявка</h1>
      <form className="card stack" onSubmit={submit} noValidate>
        <label className="field">
          <span>Зал</span>
          <input
            name="title"
            value={form.title}
            onChange={change}
            required
            maxLength={150}
            disabled={saving}
          />
        </label>
        <label className="field">
          <span>Категория</span>
          <select
            name="category"
            value={form.category}
            onChange={change}
            required
            disabled={saving}
          >
            <option value="" disabled hidden>Выберите категорию</option>
            <option value="Стандарт">Стандарт</option>
            <option value="Комфорт">Комфорт</option>
            <option value="Премиум">Премиум</option>
          </select>
        </label>
        <label className="field">
          <span>Тип пространства</span>
          <select
            name="type_space"
            value={form.type_space}
            onChange={change}
            required
            disabled={saving}
          >
            <option value="" disabled hidden>Выберите тип пространства</option>
            <option value="Циклорама">Циклорама</option>
            <option value="Интерьерный зал">Интерьерный зал</option>
            <option value="Цветные фоны">Цветные фоны</option>
            <option value="Универсальная студия">Универсальная студия</option>
          </select>
        </label>
        <label className="field">
          <span>Организация съёмки</span>
          <select
            name="organizing_shoot"
            value={form.organizing_shoot}
            onChange={change}
            required
            disabled={saving}
          >
            <option value="" disabled hidden>Выберите организацию съёмки</option>
            <option value="Самостоятельно">Самостоятельно</option>
            <option value="С ассистентом студии">С ассистентом студии</option>
          </select>
        </label>
        <label className="field">
          <span>Дата начала съёмки</span>
          <input
            type="date"
            name="start_date"
            value={form.start_date}
            onChange={change}
            required
            disabled={saving}
          />
        </label>
        <label className="field">
          <span>Время начала съёмки</span>
          <input
            type="time"
            name="start_time"
            step={60}
            value={form.start_time}
            onChange={change}
            required
            disabled={saving}
          />
        </label>
        <label className="field">
          <span>Способ оплаты</span>
          <select
            name="payment_method"
            value={form.payment_method}
            onChange={change}
            required
            disabled={saving}
          >
            <option value="" disabled hidden>Выберите способ оплаты</option>
            <option value="При посещении">При посещении</option>
            <option value="Переводом по СБП">Переводом по СБП</option>
          </select>
        </label>
        {error && <p className="form-error" role="alert">{error}</p>}
        <button className="btn" disabled={saving}>
          {saving ? "Сохранение.." : "Отправить"}
        </button>
      </form>
    </>
  )
}
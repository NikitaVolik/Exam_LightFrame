import { useEffect, useState } from "react";
import { api } from "./api.js";
import { statusLabel } from "./statuses.js";
import Review from "./Review.jsx";
import Slider from "./Slider.jsx";

const slides = [
  { src: '/images/reserve-chair.webp', alt: 'Изображение 1' },
  { src: '/images/reserve-light.webp', alt: 'Изображение 2' },
  { src: '/images/reserve-orange.webp', alt: 'Изображение 3' }
]

export default function Dashboard({ user }) {
  const [items, setItems] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    let active = true

    api('/items').then(data => { if (active) setItems(data) })
      .catch(err => { if (active) setError(err.message) })
      .finally(() => { if (active) setLoading(false) })
    
    return () => {
      active = false
    }
  }, [])

  return (
    <>
      <h1>Личный кабинет</h1>
      <p>Пользователь: {user.login}</p>
      <Slider slides={slides}/>
      <div className="row">
        <h2>Мои заявки</h2>
        <a href="/">Обновить список</a>
      </div>

      {loading && <p>Загрузка...</p>}
      {error && <p className="form-error" role="alert">{error}</p>}
      {!loading && !error && items.length === 0 && (
        <p>Заявок пока нет. <a href="/new">Добавить заявку</a></p>
      )}
      <div className="grid cols-2">
        {items.map(item => (
          <article key={item.id} className="card stack">
            <h3>{item.title}</h3>
            <p>Категория: {item.category}</p>
            <p>Тип пространства: {item.type_space}</p>
            <p>Организация съёмки: {item.organizing_shoot}</p>
            <p>Дата начала съёмки: {item.start_date}</p>
            <p>Время начала съёмки: {item.start_time}</p>
            <p>Способ оплаты: {item.payment_method}</p>
            <p>Статус: {statusLabel(item.status)}</p>
            <Review item={item} />
          </article>
        ))}
      </div>
    </>
  )
}
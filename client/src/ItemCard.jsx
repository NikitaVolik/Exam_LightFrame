const imageNames = new Map([
  ["Циклорама", "cyclorama.webp"],
  ["Интерьерный зал", "sunlit.webp"],
  ["Цветные фоны", "color-background.webp"],
  ["Универсальная студия", "mocha.webp"]
])

export default function ItemCard({item, children}) {
  const image = imageNames.get(item.type_space)

  return (
    <article className="card item-card">
      <img className="card-cover" src={"/images/" + image} alt="" loading="lazy" />
      <div className="card-body">
        {children}
      </div>
    </article>
  )
}
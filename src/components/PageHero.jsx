import './PageHero.css'

export default function PageHero({ tag, title, desc }) {
  return (
    <section className="page-hero">
      <div className="container">
        {tag && <div className="tag tag-blue page-hero-tag">{tag}</div>}
        <h1 className="page-hero-title">{title}</h1>
        {desc && <p className="page-hero-desc">{desc}</p>}
      </div>
    </section>
  )
}

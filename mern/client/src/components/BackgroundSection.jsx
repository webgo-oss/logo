import BackgroundCard from './BackgroundCard.jsx';

// One section per set: a Primary (green) grid followed by a Secondary (red) grid.
// `orientation` is "landscape" or "portrait" and is shown in every group label.
export default function BackgroundSection({ id, number, title, subtitle, data, orientation }) {
  const o = orientation === 'portrait' ? 'Portrait' : 'Landscape';
  return (
    <section id={id}>
      <div className="sec-head">
        <span className="num">{number}</span>
        <h2>{title}</h2>
      </div>
      <p className="sec-sub">{subtitle}</p>

      {data.primary.length > 0 && <>
        <div className="sub-label"><i className="g" />Primary · Green · {o}</div>
        <div className={`grid grid-${orientation}`}>
          {data.primary.map((b) => <BackgroundCard key={b.code} item={b} orientation={orientation} />)}
        </div>
      </>}

      {data.secondary.length > 0 && <>
        <div className="sub-label"><i className="r" />Secondary · Red · {o}</div>
        <div className={`grid grid-${orientation}`}>
          {data.secondary.map((b) => <BackgroundCard key={b.code} item={b} orientation={orientation} />)}
        </div>
      </>}
    </section>
  );
}

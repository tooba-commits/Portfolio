function SectionTitle({ eyebrow, title, subtitle }) {
  return (
    <div className="mb-16">

      <p className="text-pink-500 uppercase tracking-[0.3em] text-sm mb-3">
        {eyebrow}
      </p>

      <h2 className="text-5xl font-bold text-white">
        {title}
      </h2>

      <p className="text-zinc-400 mt-5 max-w-2xl leading-8">
        {subtitle}
      </p>

    </div>
  );
}

export default SectionTitle;
const steps = [
  {
    num: "1",
    title: "Залиште заявку",
    desc: "Заповніть форму бронювання або зателефонуйте нам — це займе менше хвилини.",
  },
  {
    num: "2",
    title: "Підтвердження",
    desc: "Менеджер зв'яжеться з вами протягом 15 хвилин та підтвердить деталі поїздки.",
  },
  {
    num: "3",
    title: "Водій прибуває",
    desc: "Професійний водій прибуде заздалегідь у вказане місце та час.",
  },
  {
    num: "4",
    title: "Насолоджуйтесь",
    desc: "Розслабтеся та отримуйте задоволення від поїздки — решту беремо на себе.",
  },
];

export default function HowItWorks() {
  return (
    <section className="fade-section py-24 bg-white text-black" id="how">
      <div className="max-w-6xl mx-auto px-4">
        <div className="flex items-baseline gap-4 mb-14">
          <span className="text-[11px] font-bold uppercase tracking-[0.15em] text-accent">03</span>
          <h2 className="text-[clamp(1.8rem,3.5vw,2.8rem)] font-black tracking-tight">Як це працює</h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((s, i) => (
            <div key={s.num} className="relative">
              {/* Connector line */}
              {i < steps.length - 1 && (
                <div className="hidden lg:block absolute top-6 left-[calc(50%+26px)] right-0 h-px bg-gray-200" />
              )}
              <div className="flex flex-col items-center text-center">
                <div className="w-12 h-12 rounded-full border-2 border-accent text-accent text-xl font-black flex items-center justify-center mb-5 bg-white relative z-10">
                  {s.num}
                </div>
                <h3 className="text-[1rem] font-bold mb-2">{s.title}</h3>
                <p className="text-sm text-gray-500 leading-relaxed">{s.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

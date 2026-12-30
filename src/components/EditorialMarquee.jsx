const ITEMS = [
  'ARTIFICIAL INTELLIGENCE',
  'OPERATING SYSTEMS',
  'MACHINE LEARNING',
  'WEB DEVELOPMENT',
  'SOFTWARE ENGINEERING',
  'SYSTEMS THINKING',
  'AMRITA CHENNAI',
];

export default function EditorialMarquee() {
  const repeated = [...ITEMS, ...ITEMS];
  return (
    <div
      aria-label="Core areas marquee"
      className="relative overflow-hidden border-y border-[#D4D0C5] bg-[#161614] py-3.5 text-[#F4F1EA]"
    >
      <div className="animate-marquee flex w-max items-center gap-10 whitespace-nowrap">
        {repeated.map((item, i) => (
          <div key={`${item}-${i}`} className="flex items-center gap-10">
            <span className="font-mono text-[11px] font-medium tracking-[0.2em]">
              {item}
            </span>
            <span className="h-1.5 w-1.5 rounded-full bg-[#FF4D00]" />
          </div>
        ))}
      </div>
    </div>
  );
}

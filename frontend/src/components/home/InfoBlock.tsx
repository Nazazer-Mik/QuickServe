interface Props {
  value: any;
  subtitle: string;
}

export default function InfoBlock({ value, subtitle }: Props) {
  return (
    <div className="relative bg-main-yellow shadow-[5px_5px_1px_rgba(0_0_0_/_1)] aspect-square p-10 flex items-center justify-center">
      <p className="text-main-black font-[Black_Ops_One] text-4xl">{value}</p>
      <p className="text-main-black absolute inset-x-0 bottom-2 font-bold font-[Inter] text-nowrap text-center">
        {subtitle}
      </p>
    </div>
  );
}

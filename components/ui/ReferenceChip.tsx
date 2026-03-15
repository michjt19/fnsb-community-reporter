interface Props {
  referenceNumber: string;
}

export default function ReferenceChip({ referenceNumber }: Props) {
  return (
    <span className="inline-block rounded-md bg-primary/10 px-3 py-1 text-base font-mono font-semibold text-primary tracking-wider">
      {referenceNumber}
    </span>
  );
}

import Image from "next/image";

export default function ProductCard() {
  return (
    <div className="border rounded-2xl p-4">
      <Image
        src="/images/bagmockup"
        alt="shirt"
        width={500}
        height={500}
        className="rounded-xl"
      />

      <h2 className="text-xl font-semibold mt-4">
        Oversized Tee
      </h2>

      <p>$45</p>
    </div>
  );
}
import Image from "next/image";

// Stock portraits under the Unsplash License (unsplash.com/photos/<id>).
const PORTRAITS = [
  "/learners/1.webp", // Nolan Manning, Ll9YOG20UFI
  "/learners/2.webp", // Akshar Dave, FesBEkrimHs
  "/learners/3.webp", // Michael Dam, mEZ3PoFGs_k
  "/learners/4.webp", // Joseph Gonzalez, iFgRcqHznqg
  "/learners/5.webp", // Ernest Flowers, RtKn1I85Nhw
];

export default function LearnerStack({ className = "" }: { className?: string }) {
  return (
    <div className={`flex items-center gap-3 ${className}`}>
      <div className="flex -space-x-2.5">
        {PORTRAITS.map((src) => (
          <Image
            key={src}
            src={src}
            alt=""
            width={40}
            height={40}
            loading="eager"
            className="size-10 rounded-full object-cover ring-2 ring-[#eee9e3]"
          />
        ))}
      </div>
      <p className="text-base font-semibold text-black">1000+ learners</p>
    </div>
  );
}

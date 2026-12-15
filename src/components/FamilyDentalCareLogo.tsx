
import Image from "next/image";

type FamilyDentalCareLogoProps = {
  className?: string;
};

export default function FamilyDentalCareLogo({
  className = "",
}: FamilyDentalCareLogoProps) {
  return (
    <Image
      src="/images/Family-Dental-Care-Logo.png"
      alt="Family Dental Care"
      width={600}
      height={400}
      priority
      className={`h-auto w-full object-contain ${className}`}
    />
  );
}

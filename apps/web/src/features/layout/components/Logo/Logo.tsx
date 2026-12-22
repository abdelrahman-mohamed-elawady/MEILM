import Image from "next/image";
import Link from "next/link";

export default function Logo() {
  return (
    <Link href="/" className="flex items-center justify-center">
      <Image
        src="/logo-black.svg"
        alt="MEILM"
        width={80}
        height={20}
        priority
        className="h-[20px] w-[80px] md:h-[25px] md:w-[100px]"
      />
    </Link>
  );
}

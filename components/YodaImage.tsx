"use client";

import Image from "next/image";
import { useState } from "react";

export function YodaImage() {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return null;
  }

  return (
    <div className="pointer-events-none fixed bottom-0 right-0 z-10 animate-float opacity-80 sm:opacity-100">
      <Image
        src="/yoda.png"
        alt="Yoda"
        width={200}
        height={200}
        className="h-32 w-32 drop-shadow-[0_0_15px_rgba(74,222,128,0.3)] sm:h-48 sm:w-48"
        onError={() => setHasError(true)}
        priority
      />
    </div>
  );
}

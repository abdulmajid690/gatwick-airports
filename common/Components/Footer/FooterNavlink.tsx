import React from "react";
import Link from "next/link";

interface FooterNavlink {
  title: string;
  url: string;
}

export default function FooterNavlink({ title, url }: FooterNavlink) {
  return (
    <li className="mb-3">
      <Link className="text-[14px] text-white" href={url}>
        {title}
      </Link>
    </li>
  );
}

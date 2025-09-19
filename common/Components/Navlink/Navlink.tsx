import React from "react";
import Link from "next/link";
import { useRouter, usePathname } from "next/navigation";
import { airportsPages } from "@/common/libs/airportsPages";

interface NavlinkProps {
  url: string;
  title: string;
  type?: string;
  isHover?: boolean;
  setIsHover?: (value: boolean) => void;
}

const Navlink = ({ url, title, type, isHover, setIsHover }: NavlinkProps) => {
  const pathname = usePathname();

  const handleEnter = () => {
    if (setIsHover) {
      setIsHover(true);
    }
  };

  const handleLeave = () => {
    if (setIsHover) {
      setIsHover(false);
    }
  };

  const handleClickRemove = () => {
    if (setIsHover) {
      setIsHover(false);
    }
  };

  return (
    <li
      className={`px-3 tablet:mx-2 mx-0 capitalize font-medium relative z-[2]`}
      onMouseEnter={handleEnter}
      onMouseLeave={handleLeave}
    >
      {type === "dropdown" ? (
        <h4 className="xl:text-[16px] text-[14px] text-[#000] cursor-pointer">
          {title}
        </h4>
      ) : (
        <Link
          className={`xl:text-[16px] text-[14px] ${
            pathname === url
              ? "text-secondary border-b-2 border-secondary"
              : "text-[#000]"
          }`}
          href={url}
        >
          {title}
        </Link>
      )}
      {isHover && type === "dropdown" ? (
        <div className="hover-dropdown-links absolute top-[30px] left-0 z-[2] bg-[#f7a04a] w-[380px] rounded">
          <ul className="nav-links px-2 pt-2">
            {airportsPages?.map((p, index) => {
              return (
                <li
                  key={index}
                  className="nav-item px-2 py-2 mb-2 hover:bg-primary rounded scale-[1] hover:scale-[1.03]"
                  onClick={handleClickRemove}
                >
                  <Link
                    href={p.url}
                    className="text-sm text-white"
                    target="_blank"
                  >
                    {p.title}
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      ) : null}
    </li>
  );
};

export default Navlink;

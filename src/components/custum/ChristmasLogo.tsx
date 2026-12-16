import Image from "next/image";
import logo from "../../assets/logo_fiadec.jpg";

type ChristmasLogoProps = Readonly<{
  isChristmas?: boolean;
  width: number;
  height: number;
  imageClassName?: string;
  priority?: boolean;
}>;

/** Shared FIADEC logo with a seasonal Santa hat that never changes the source logo. */
export default function ChristmasLogo({
  isChristmas = false,
  width,
  height,
  imageClassName = "object-contain",
  priority = false,
}: ChristmasLogoProps) {
  return (
    <span className="fiadec-logo-wrap" data-christmas-logo={isChristmas ? "active" : undefined}>
      <Image
        src={logo}
        alt="FIADEC-COOP-CA"
        width={width}
        height={height}
        className={imageClassName}
        priority={priority}
      />
      {isChristmas && (
        <span className="fiadec-santa-hat" aria-hidden="true">
          <svg viewBox="0 0 64 50" role="presentation" focusable="false">
            <path
              d="M7 36C15 20 27 8 47 5c-2 13 3 21 12 28-15 7-36 8-52 3Z"
              fill="#C62828"
              stroke="#8F171D"
              strokeWidth="1.5"
              strokeLinejoin="round"
            />
            <path
              d="M46 5c-1 9 4 20 13 28"
              fill="none"
              stroke="#F28B82"
              strokeWidth="2"
              strokeLinecap="round"
              opacity=".75"
            />
            <path
              d="M5 34c15 7 36 7 55-1l3 7c-17 10-43 10-60 1l2-7Z"
              fill="#FFFDF7"
              stroke="#D9D4CB"
              strokeWidth="1.5"
              strokeLinejoin="round"
            />
            <path
              d="M9 37c14 6 34 6 48 0"
              fill="none"
              stroke="#E8E2D8"
              strokeWidth="1.5"
              strokeLinecap="round"
            />
            <circle cx="49" cy="5" r="6" fill="#FFFDF7" stroke="#D9D4CB" strokeWidth="1.2" />
            <circle cx="47" cy="3" r="1.5" fill="#FFFFFF" />
          </svg>
        </span>
      )}
    </span>
  );
}

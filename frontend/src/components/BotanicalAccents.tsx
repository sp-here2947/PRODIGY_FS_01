export function BotanicalSprig({
  className = "",
  color = "#F5F2EA",
  accentColor = "#C4775B",
}: {
  className?: string;
  color?: string;
  accentColor?: string;
}) {
  return (
    <svg
      viewBox="0 0 180 180"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M22 158C54 118 96 76 154 28"
        stroke={color}
        strokeWidth="1.35"
        strokeLinecap="round"
        strokeOpacity="0.45"
      />
      <path
        d="M54 123C42 104 42 84 55 71C68 85 67 105 54 123Z"
        fill={color}
        fillOpacity="0.22"
      />
      <path
        d="M66 111C85 113 102 105 110 90C93 88 76 96 66 111Z"
        fill={accentColor}
        fillOpacity="0.35"
      />
      <path
        d="M90 84C79 68 80 51 92 40C103 52 102 69 90 84Z"
        fill={color}
        fillOpacity="0.24"
      />
      <path
        d="M106 70C122 72 137 64 145 52C129 49 114 57 106 70Z"
        fill={color}
        fillOpacity="0.18"
      />
      <path
        d="M128 49C123 36 126 25 137 18C142 30 139 41 128 49Z"
        fill={accentColor}
        fillOpacity="0.3"
      />
    </svg>
  );
}

export function DashboardBannerBotanical({
  className = "",
}: {
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 280 160"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Layered editorial arches */}
      <path
        d="M40 160C40 94 94 40 160 40C226 40 280 94 280 160H40Z"
        fill="#D9D3C7"
        fillOpacity="0.42"
      />
      <path
        d="M100 160C100 112 138 74 186 74C234 74 272 112 272 160H100Z"
        fill="#C4775B"
        fillOpacity="0.18"
      />
      <path
        d="M148 160C148 124 176 96 212 96C248 96 276 124 276 160H148Z"
        fill="#315747"
        fillOpacity="0.16"
      />
      {/* Botanical stem and leaves */}
      <path
        d="M198 158C202 114 218 76 244 36"
        stroke="#315747"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeOpacity="0.5"
      />
      <path
        d="M204 128C185 117 177 98 184 82C201 92 209 111 204 128Z"
        fill="#315747"
        fillOpacity="0.34"
      />
      <path
        d="M214 102C232 99 248 86 254 70C236 72 221 84 214 102Z"
        fill="#C4775B"
        fillOpacity="0.42"
      />
      <path
        d="M224 72C210 61 206 45 214 31C228 42 232 58 224 72Z"
        fill="#315747"
        fillOpacity="0.28"
      />
      <path
        d="M242 44C244 30 253 19 266 15C264 29 255 40 242 44Z"
        fill="#C4775B"
        fillOpacity="0.45"
      />
    </svg>
  );
}

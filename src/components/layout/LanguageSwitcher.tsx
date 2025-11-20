"use client";

import { useLocale } from "next-intl";
import { usePathname, useRouter } from "@/navigation";
import { Languages } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { SVGProps } from "react";

const USFlag = (props: SVGProps<SVGSVGElement>) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 24" {...props}>
        <path fill="#002868" d="M0 0h32v24H0z" />
        <path
        fill="#fff"
        d="M19 0h13v2.4H19zm0 4.8h13v2.4H19zm0 4.8h13v2.4H19zM0 14.4h32v2.4H0zm0 4.8h32v2.4H0z"
        />
        <path fill="#bf0a30" d="M0 2.4h32v2.4H0zm0 4.8h32v2.4H0zm0 4.8h32v2.4H0zm0 4.8h32v2.4H0z" />
        <path fill="#fff" d="M0 0h19v12H0z" />
        <path
        fill="#002868"
        d="M1.3 1.2h2.4l.7 2.2.7-2.2h2.4l-1.9 1.4.7 2.2-1.9-1.4-1.9 1.4.7-2.2zm8 0h2.4l.7 2.2.7-2.2h2.4l-1.9 1.4.7 2.2-1.9-1.4-1.9 1.4.7-2.2zm-4 2.4h2.4l.7 2.2.7-2.2h2.4l-1.9 1.4.7 2.2-1.9-1.4-1.9 1.4.7-2.2zm8 0h2.4l.7 2.2.7-2.2h2.4l-1.9 1.4.7 2.2-1.9-1.4-1.9 1.4.7-2.2zm-4 2.4h2.4l.7 2.2.7-2.2h2.4l-1.9 1.4.7 2.2-1.9-1.4-1.9 1.4.7-2.2zm8 0h2.4l.7 2.2.7-2.2h2.4l-1.9 1.4.7 2.2-1.9-1.4-1.9 1.4.7-2.2z"
        />
    </svg>
);

const FRFlag = (props: SVGProps<SVGSVGElement>) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 24" {...props}>
        <path fill="#fff" d="M0 0h32v24H0z" />
        <path fill="#002654" d="M0 0h10v24H0z" />
        <path fill="#ce1126" d="M22 0h10v24H22z" />
    </svg>
);

const TNFlag = (props: SVGProps<SVGSVGElement>) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 24" {...props}>
        <path fill="#e70013" d="M0 0h32v24H0z" />
        <path
        fill="#fff"
        d="M16 6.4a5.6 5.6 0 100 11.2 5.6 5.6 0 000-11.2zm.4 8.7a3.2 3.2 0 110-6.2 3.2 3.2 0 010 6.2z"
        />
        <path
        fill="#e70013"
        d="M16.4 8.8a3.2 3.2 0 100 6.2 3.2 3.2 0 000-6.2zm-.8 4.6-1.5-.9.3-1.6-1.6-.5 1-1.3-.2-1.7 1.6.4 1.2-1.1L15.9 9l1.4.9-.4 1.6 1.6.5-1 1.3.2 1.7-1.6-.4-1.2 1z"
        />
    </svg>
);

type LocaleInfo = {
  name: string;
  flag: React.ComponentType<SVGProps<SVGSVGElement>>;
};

const locales: Record<string, LocaleInfo> = {
  en: { name: 'English', flag: USFlag },
  fr: { name: 'Français', flag: FRFlag },
  ar: { name: 'العربية', flag: TNFlag },
};


export default function LanguageSwitcher() {
  const router = useRouter();
  const pathname = usePathname();
  const locale = useLocale() as "en" | "fr" | "ar";

  const changeLanguage = (newLocale: string) => {
    router.replace(pathname, { locale: newLocale });
  };

  const CurrentFlag = locales[locale].flag;

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline" size="icon">
          <CurrentFlag className="h-5 w-5 rounded-sm" />
          <span className="sr-only">Change language</span>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        {Object.entries(locales).map(([key, { name, flag: Flag }]) => (
          <DropdownMenuItem key={key} onClick={() => changeLanguage(key)} disabled={locale === key}>
            <Flag className="mr-2 h-4 w-4" />
            <span>{name}</span>
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

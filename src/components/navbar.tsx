import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  navigationMenuTriggerStyle,
} from "@/components/ui/navigation-menu";
import Link from "next/link";

const NAV_LINKS = [
  { label: "Starter Pack", href: "/starter-pack" },
  { label: "Stuff I Built", href: "/stuff-i-built" },
  { label: "Blog", href: "/blog" },
  { label: "Free Stuff", href: "#" },
  { label: "Contact Me", href: "/contact" },
];

export default function Navbar() {
  return (
    <header className="flex h-16 items-center justify-between border-b px-6">
      <Link href="/">JoshRiding</Link>
      <NavigationMenu>
        <NavigationMenuList>
          {NAV_LINKS.map(({ label, href }) => (
            <NavigationMenuItem key={label}>
              <NavigationMenuLink href={href} className={navigationMenuTriggerStyle()}>
                {label}
              </NavigationMenuLink>
            </NavigationMenuItem>
          ))}
        </NavigationMenuList>
      </NavigationMenu>
    </header>
  );
}

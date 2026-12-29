import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Mail, MapPin } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";

const quickLinks = [
  { name: "About", path: "/about" },
  { name: "Our Story", path: "/our-story" },
  { name: "Programs", path: "/programs" },
  { name: "Vision 2025–2030", path: "/vision" },
  { name: "Gallery", path: "/gallery" },
  { name: "Get Involved", path: "/get-involved" },
  { name: "Contact", path: "/contact" },
];

export function Footer() {
  const [settings, setSettings] = useState<Record<string, string>>({});

  useEffect(() => {
    supabase.from("site_settings").select("setting_key, setting_value").then(({ data }) => {
      if (data) {
        const map: Record<string, string> = {};
        data.forEach((s: any) => { map[s.setting_key] = s.setting_value; });
        setSettings(map);
      }
    });
  }, []);
  return (
    <footer className="bg-forest text-forest-foreground">
      <div className="container mx-auto px-4 py-14 md:py-16">
        <div className="grid md:grid-cols-3 gap-10 md:gap-16">
          <div>
            <h3 className="font-serif text-xl font-bold mb-4">{settings.site_name || "Honeybee Ministries"}</h3>
            <p className="text-sm leading-relaxed opacity-85 mb-6">
              {settings.site_description || "A faith-based organization dedicated to empowering vulnerable children and communities in Eastern Uganda."}
            </p>
            <p className="text-xs opacity-60 italic leading-relaxed">"Together we build a hive of hope — one act of kindness at a time."</p>
          </div>

          <div>
            <h4 className="font-serif text-base font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              {quickLinks.map((link) => (
                <li key={link.path}>
                  <Link to={link.path} className="opacity-80 hover:opacity-100 transition-opacity">{link.name}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-serif text-base font-semibold mb-4">Contact</h4>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-2">
                <MapPin size={15} className="mt-0.5 flex-shrink-0 opacity-80" />
                <span className="opacity-85">{settings.location || "Naminya Ward, Wakisi Division, Buikwe District, Uganda"}</span>
              </li>
              <li className="flex items-center gap-2">
                <Mail size={15} className="flex-shrink-0 opacity-80" />
                <a href={`mailto:${settings.contact_email || "honeybeeministriesug@gmail.com"}`} className="opacity-85 hover:opacity-100">
                  {settings.contact_email || "honeybeeministriesug@gmail.com"}
                </a>
              </li>
            </ul>
            <div className="mt-5">
              <p className="text-xs font-medium opacity-70 mb-3">Follow us</p>
              <div className="flex items-center gap-4">
                {(settings.facebook_url || "https://facebook.com/honeybeeministriesug") && (
                  <a href={settings.facebook_url || "https://facebook.com/honeybeeministriesug"} target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="opacity-80 hover:opacity-100 transition-opacity">
                    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>
                  </a>
                )}
                {(settings.instagram_url || "https://instagram.com/honeybeeministriesug") && (
                  <a href={settings.instagram_url || "https://instagram.com/honeybeeministriesug"} target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="opacity-80 hover:opacity-100 transition-opacity">
                    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z"/></svg>
                  </a>
                )}
                {settings.youtube_url && (
                  <a href={settings.youtube_url} target="_blank" rel="noopener noreferrer" aria-label="YouTube" className="opacity-80 hover:opacity-100 transition-opacity">
                    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg>
                  </a>
                )}
                {settings.whatsapp_number && (
                  <a href={`https://wa.me/${settings.whatsapp_number.replace(/[^0-9]/g, "")}`} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp" className="opacity-80 hover:opacity-100 transition-opacity">
                    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.144 7.521h-.004c-1.346 0-2.674-.353-3.847-1.02l-.276-.164-2.867.752.765-2.795-.18-.288C4.759 15.466 4 13.488 4 11.395 4 6.886 7.745 3.14 12.252 3.14c2.184 0 4.237.852 5.78 2.398a8.13 8.13 0 0 1 2.394 5.779c0 4.507-3.746 8.251-8.253 8.251M12.252 0C5.51 0 0 5.508 0 12.252c0 2.154.563 4.26 1.633 6.125L.112 24l5.73-1.503a11.436 11.436 0 0 0 6.41 1.94h.004c6.742 0 12.25-5.51 12.25-12.253C24.502 5.51 19.101 0 12.253 0"/></svg>
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-forest-foreground/15 text-center text-xs opacity-60">
          <div>
            © {new Date().getFullYear()} {settings.site_name || "Honeybee Ministries"}. All rights reserved.
          </div>
          <div className="mt-4 flex items-center justify-center gap-2">
            <span>Developed by</span>
            <a href="https://afuchat.com" target="_blank" rel="noopener noreferrer" aria-label="AfuChat - afuchat.com" className="inline-block hover:opacity-90 transition-opacity">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1254 1254" role="img" aria-labelledby="afuchat-title" fill="currentColor" className="h-6 w-6">
                <title id="afuchat-title">AfuChat</title>
                <path fillRule="evenodd" d="M939 216 L870 164 L784 122 L700 100 L653 95 L602 95 L508 110 L428 139 L345 189 L288 240 L241 299 L209 355 L183 422 L169 484 L164 560 L172 627 L197 701 L237 776 L167 989 L165 1004 L174 1020 L187 1025 L200 1024 L434 945 L518 979 L582 993 L665 995 L733 984 L791 966 L857 935 L918 894 L977 839 L1025 775 L1063 698 L1085 613 L1089 535 L1076 446 L1049 368 L1028 327 L1000 284 Z M901 260 L954 319 L996 390 L1019 454 L1031 526 L1029 593 L1011 668 L979 736 L932 800 L885 845 L830 883 L769 912 L712 929 L648 937 L581 933 L516 916 L451 887 L430 885 L237 953 L299 782 L301 768 L263 708 L234 637 L222 567 L225 499 L242 424 L263 373 L295 320 L328 280 L385 230 L453 190 L536 162 L615 152 L684 156 L766 177 L836 211 Z M619 767 L597 774 L579 789 L570 804 L565 829 L572 855 L590 876 L608 885 L630 888 L659 879 L675 865 L687 841 L688 819 L679 795 L663 778 L641 768 Z M876 657 L875 638 L868 617 L835 577 L774 656 L753 674 L737 680 L705 676 L637 629 L600 615 L557 616 L533 627 L522 640 L524 652 L537 665 L652 752 L687 773 L723 783 L755 782 L782 775 L826 748 L862 704 L871 683 Z M919 485 L897 493 L879 509 L869 529 L867 553 L875 576 L891 594 L911 604 L936 606 L954 601 L976 584 L987 564 L989 536 L979 511 L964 496 L942 486 Z M316 485 L294 493 L277 508 L266 530 L264 551 L271 574 L288 594 L308 604 L333 606 L358 597 L372 585 L383 567 L387 542 L378 514 L365 499 L343 487 Z M532 453 L522 454 L503 471 L406 583 L389 609 L379 643 L379 662 L385 688 L399 716 L413 734 L449 764 L472 775 L497 781 L537 777 L586 743 L505 685 L492 670 L486 655 L491 629 L543 565 L559 538 L564 522 L565 502 L561 486 L551 469 Z M379 439 L379 463 L384 480 L392 493 L418 519 L475 442 L491 426 L514 415 L546 419 L618 470 L660 486 L681 487 L705 481 L721 468 L727 457 L725 447 L716 437 L595 344 L560 324 L530 317 L482 322 L454 334 L435 347 L396 391 L384 417 Z M743 314 L721 315 L704 321 L666 354 L738 408 L756 429 L761 443 L761 460 L755 477 L706 543 L693 576 L692 594 L698 617 L709 634 L723 644 L733 642 L842 518 L857 493 L866 460 L865 431 L858 405 L831 361 L792 329 L769 319 Z M620 207 L597 215 L579 231 L569 251 L567 274 L575 298 L590 315 L614 327 L637 328 L658 321 L677 305 L688 284 L690 261 L682 237 L667 220 L646 209 Z" />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

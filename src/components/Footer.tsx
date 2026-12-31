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
            <a href="https://afuchat.com" target="_blank" rel="noopener noreferrer" aria-label="ATL Uganda - afuchat.com" className="inline-flex items-center gap-2 hover:opacity-90 transition-opacity">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" role="img" aria-labelledby="afuchat-title" className="h-6 w-6">
              <title id="afuchat-title">AfuChat Technologies Limited — Logo Symbol</title>
              <desc>Single-color vector trace of the original AfuChat logo.</desc>
              <g fill="currentColor" fillRule="evenodd">
              <path d="M 248.83 398.34 L 247.81 399.36 L 242.69 399.36 L 234.5 402.43 L 228.35 406.53 L 222.21 412.67 L 216.06 423.94 L 215.04 433.15 L 214.02 434.18 L 214.02 439.3 L 215.04 440.32 L 215.04 445.44 L 218.11 453.63 L 220.16 455.68 L 221.18 458.75 L 229.38 466.94 L 241.66 473.09 L 244.74 473.09 L 245.76 474.11 L 257.02 474.11 L 258.05 473.09 L 265.22 472.06 L 271.36 468.99 L 281.6 459.78 L 287.74 448.51 L 287.74 445.44 L 288.77 444.42 L 288.77 429.06 L 284.67 417.79 L 276.48 407.55 L 264.19 400.38 L 256 399.36 L 254.98 398.34 Z"/>
              <path d="M 391.17 318.46 L 390.14 317.44 L 390.14 311.3 L 386.05 300.03 L 375.81 285.7 L 369.66 279.55 L 368.64 279.55 L 350.21 302.08 L 331.78 327.68 L 321.54 336.9 L 311.3 340.99 L 303.1 340.99 L 302.08 339.97 L 297.98 339.97 L 294.91 337.92 L 292.86 337.92 L 284.67 332.8 L 259.07 313.34 L 252.93 310.27 L 249.86 310.27 L 244.74 308.22 L 239.62 308.22 L 238.59 307.2 L 222.21 307.2 L 221.18 308.22 L 215.04 308.22 L 214.02 309.25 L 203.78 311.3 L 193.54 316.42 L 191.49 318.46 L 190.46 323.58 L 225.28 353.28 L 231.42 357.38 L 237.57 363.52 L 277.5 393.22 L 294.91 401.41 L 303.1 402.43 L 304.13 403.46 L 318.46 403.46 L 319.49 402.43 L 328.7 401.41 L 346.11 394.24 L 359.42 385.02 L 371.71 372.74 L 377.86 364.54 L 386.05 349.18 L 389.12 339.97 L 389.12 335.87 L 390.14 334.85 Z"/>
              <path d="M 422.91 223.23 L 411.65 227.33 L 403.46 233.47 L 398.34 239.62 L 393.22 250.88 L 393.22 254.98 L 392.19 256 L 392.19 267.26 L 393.22 268.29 L 394.24 274.43 L 398.34 282.62 L 402.43 287.74 L 408.58 292.86 L 416.77 296.96 L 422.91 297.98 L 423.94 299.01 L 436.22 299.01 L 437.25 297.98 L 443.39 296.96 L 452.61 291.84 L 461.82 281.6 L 466.94 269.31 L 466.94 264.19 L 467.97 263.17 L 466.94 251.9 L 460.8 238.59 L 448.51 227.33 L 437.25 223.23 Z"/>
              <path d="M 68.61 222.21 L 67.58 223.23 L 59.39 224.26 L 53.25 227.33 L 41.98 237.57 L 35.84 249.86 L 35.84 253.95 L 34.82 254.98 L 34.82 267.26 L 39.94 280.58 L 50.18 291.84 L 62.46 297.98 L 65.54 297.98 L 66.56 299.01 L 77.82 299.01 L 78.85 297.98 L 86.02 296.96 L 92.16 293.89 L 102.4 284.67 L 108.54 273.41 L 109.57 264.19 L 110.59 263.17 L 110.59 257.02 L 109.57 256 L 108.54 247.81 L 104.45 239.62 L 97.28 231.42 L 93.18 228.35 L 81.92 223.23 Z"/>
              <path d="M 194.56 202.75 L 191.49 202.75 L 183.3 210.94 L 159.74 241.66 L 143.36 260.1 L 122.88 285.7 L 114.69 300.03 L 112.64 306.18 L 112.64 309.25 L 111.62 310.27 L 111.62 314.37 L 110.59 315.39 L 110.59 331.78 L 111.62 332.8 L 112.64 340.99 L 115.71 350.21 L 125.95 368.64 L 139.26 382.98 L 148.48 390.14 L 163.84 398.34 L 173.06 401.41 L 176.13 401.41 L 177.15 402.43 L 182.27 402.43 L 183.3 403.46 L 192.51 403.46 L 193.54 402.43 L 198.66 402.43 L 204.8 400.38 L 215.04 394.24 L 221.18 388.1 L 222.21 388.1 L 228.35 380.93 L 211.97 368.64 L 177.15 345.09 L 169.98 337.92 L 166.91 331.78 L 166.91 323.58 L 171.01 313.34 L 203.78 270.34 L 208.9 256 L 208.9 250.88 L 209.92 249.86 L 209.92 236.54 L 208.9 235.52 L 207.87 224.26 L 200.7 207.87 Z"/>
              <path d="M 110.59 192.51 L 110.59 206.85 L 111.62 207.87 L 112.64 216.06 L 119.81 229.38 L 132.1 242.69 L 133.12 242.69 L 139.26 233.47 L 140.29 230.4 L 146.43 222.21 L 150.53 214.02 L 164.86 192.51 L 175.1 183.3 L 186.37 179.2 L 194.56 179.2 L 207.87 184.32 L 247.81 214.02 L 264.19 220.16 L 268.29 220.16 L 269.31 221.18 L 287.74 221.18 L 288.77 220.16 L 295.94 219.14 L 305.15 214.02 L 311.3 206.85 L 311.3 200.7 L 307.2 195.58 L 256 155.65 L 229.38 133.12 L 218.11 125.95 L 216.06 125.95 L 212.99 123.9 L 203.78 120.83 L 199.68 120.83 L 198.66 119.81 L 181.25 119.81 L 180.22 120.83 L 172.03 121.86 L 153.6 130.05 L 144.38 136.19 L 134.14 145.41 L 122.88 159.74 L 114.69 176.13 L 112.64 182.27 L 112.64 185.34 L 111.62 186.37 L 111.62 191.49 Z"/>
              <path d="M 319.49 117.76 L 304.13 117.76 L 297.98 119.81 L 291.84 123.9 L 275.46 142.34 L 284.67 150.53 L 316.42 174.08 L 324.61 183.3 L 329.73 195.58 L 329.73 204.8 L 328.7 205.82 L 327.68 211.97 L 320.51 224.26 L 301.06 249.86 L 295.94 260.1 L 293.89 266.24 L 293.89 269.31 L 292.86 270.34 L 291.84 286.72 L 292.86 287.74 L 293.89 299.01 L 300.03 314.37 L 302.08 317.44 L 306.18 320.51 L 309.25 320.51 L 316.42 313.34 L 330.75 294.91 L 336.9 288.77 L 340.99 282.62 L 377.86 239.62 L 387.07 223.23 L 389.12 212.99 L 390.14 211.97 L 390.14 205.82 L 391.17 204.8 L 390.14 188.42 L 389.12 187.39 L 389.12 184.32 L 388.1 183.3 L 388.1 180.22 L 386.05 174.08 L 378.88 159.74 L 369.66 147.46 L 359.42 137.22 L 345.09 126.98 L 331.78 120.83 L 328.7 120.83 Z"/>
              <path d="M 243.71 48.13 L 231.42 53.25 L 221.18 62.46 L 217.09 69.63 L 215.04 75.78 L 215.04 79.87 L 214.02 80.9 L 215.04 95.23 L 220.16 106.5 L 223.23 110.59 L 231.42 117.76 L 242.69 122.88 L 248.83 122.88 L 249.86 123.9 L 252.93 122.88 L 259.07 122.88 L 271.36 117.76 L 281.6 108.54 L 286.72 99.33 L 287.74 93.18 L 288.77 92.16 L 288.77 78.85 L 283.65 65.54 L 274.43 55.3 L 268.29 51.2 L 259.07 48.13 Z"/>
              </g>
              </svg>
              <span className="font-serif text-sm font-semibold tracking-wide">ATL Uganda</span>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

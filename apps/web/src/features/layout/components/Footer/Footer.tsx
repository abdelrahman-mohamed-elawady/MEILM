import Link from "next/link";
import Image from "next/image";

export function Footer() {
  return (
    <footer className="w-full bg-[#212121] text-black pt-8 pb-2 px-6">
      <div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-8">
          {/* Brand - Left side */}
          <div>
            <p className="text-sm font-light text-white/70 leading-relaxed max-w-md mb-6">
              <img
                src="/logo-white.svg"
                alt="MEILM"
                className="inline-block h-4 w-auto align-middle"
              />
              <span> — </span>
              Minimalism with Meaning
            </p>
            {/* Follow Us */}
            <div className="space-y-4 text-sm font-light text-white/70">
              <p className="font-light text-[16px] text-white mb-3 mt-3">
                Follow Us
              </p>

              <div className="flex flex-col items-left gap-4">
                {/* Instagram */}
                <a
                  href="https://www.instagram.com/meilmagency/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                  className="flex items-center gap-2 hover:text-white transition-colors"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                  >
                    <path d="M0 0h24v24H0z" fill="none" />
                    <path
                      fill="currentColor"
                      d="M16 7a1 1 0 1 1 2 0a1 1 0 0 1-2 0"
                    />
                    <path
                      fill="currentColor"
                      clipRule="evenodd"
                      d="M12 7.25a4.75 4.75 0 1 0 0 9.5a4.75 4.75 0 0 0 0-9.5M8.75 12a3.25 3.25 0 1 1 6.5 0a3.25 3.25 0 0 1-6.5 0"
                      clip-rule="evenodd"
                    />
                    <path
                      fill="currentColor"
                      fill-rule="evenodd"
                      d="M17.258 2.833a47.7 47.7 0 0 0-10.516 0c-2.012.225-3.637 1.81-3.873 3.832a46 46 0 0 0 0 10.67c.236 2.022 1.86 3.607 3.873 3.832a47.8 47.8 0 0 0 10.516 0c2.012-.225 3.637-1.81 3.873-3.832a46 46 0 0 0 0-10.67c-.236-2.022-1.86-3.607-3.873-3.832m-10.35 1.49a46.2 46.2 0 0 1 10.184 0c1.33.15 2.395 1.199 2.55 2.517a44.4 44.4 0 0 1 0 10.32a2.89 2.89 0 0 1-2.55 2.516a46.2 46.2 0 0 1-10.184 0a2.89 2.89 0 0 1-2.55-2.516a44.4 44.4 0 0 1 0-10.32a2.89 2.89 0 0 1 2.55-2.516"
                      clip-rule="evenodd"
                    />
                  </svg>

                  <span className="text-[10px] font-light">Instagram</span>
                </a>

                {/* Pinterest */}
                <a
                  href="https://www.pinterest.com/meilmAgency/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Pinterest"
                  className="flex items-center gap-2 hover:text-white transition-colors"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                  >
                    <path d="M0 0h24v24H0z" fill="none" />
                    <path
                      fill="currentColor"
                      fill-rule="evenodd"
                      d="M12 2.25c-5.385 0-9.75 4.365-9.75 9.75s4.365 9.75 9.75 9.75s9.75-4.365 9.75-9.75S17.385 2.25 12 2.25M3.75 12a8.25 8.25 0 1 1 5.789 7.877a9.2 9.2 0 0 0 1-2.128l.516-1.977a2.23 2.23 0 0 0 1.906.95c2.535 0 4.317-2.304 4.317-5.166c0-2.749-2.245-4.803-5.124-4.803c-3.587 0-5.492 2.41-5.492 5.029c0 1.223.647 2.737 1.686 3.224c.154.071.255 0 .279-.113s.166-.682.231-.944a.26.26 0 0 0-.059-.237a3.2 3.2 0 0 1-.594-1.894a3.6 3.6 0 0 1 3.753-3.61a3.283 3.283 0 0 1 3.473 3.384c0 2.244-1.14 3.806-2.612 3.806a1.188 1.188 0 0 1-1.235-1.502c.084-.35.196-.711.304-1.063c.197-.638.385-1.245.385-1.704a1.046 1.046 0 0 0-1.051-1.188c-.832 0-1.503.867-1.503 2.019c-.006.407.07.811.226 1.188l-.98 4.156a7.9 7.9 0 0 0 0 2.37a8.2 8.2 0 0 1-1.818-1.002a8.3 8.3 0 0 1-2.964-4.027A8.2 8.2 0 0 1 3.75 12"
                      clip-rule="evenodd"
                    />
                  </svg>

                  <span className="text-[10px] font-light">Pinterest</span>
                </a>
              </div>
            </div>

            {/* Contact Us */}
            <div className="space-y-3 pt-6 text-sm font-light text-white/70">
              <p className="font-light text-[16px] text-white">Contact Us</p>

              {/* WhatsApp */}
              <a
                href="https://wa.me/201061287006"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                className="flex items-center gap-2 hover:text-white transition-colors"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                >
                  <path d="M0 0h24v24H0z" fill="none" />
                  <path
                    fill="currentColor"
                    d="M8.886 7.17c.183.005.386.015.579.443c.128.285.343.81.519 1.238c.137.333.249.607.277.663c.064.128.104.275.02.448l-.028.058a1.4 1.4 0 0 1-.23.37l-.143.17c-.085.104-.17.206-.242.278c-.129.128-.262.266-.114.522s.668 1.098 1.435 1.777a6.6 6.6 0 0 0 1.903 1.2q.105.045.17.076c.257.128.41.108.558-.064c.149-.173.643-.749.817-1.005c.168-.256.34-.216.578-.128c.238.089 1.504.71 1.761.837l.143.07c.179.085.3.144.352.23c.064.109.064.62-.148 1.222c-.218.6-1.267 1.176-1.742 1.22l-.135.016c-.436.052-.988.12-2.956-.655c-2.426-.954-4.027-3.32-4.35-3.799l-.053-.076l-.006-.008c-.147-.197-1.048-1.402-1.048-2.646c0-1.19.587-1.81.854-2.092l.047-.05a.95.95 0 0 1 .687-.32c.173 0 .347 0 .495.005"
                  />
                  <path
                    fill="currentColor"
                    fill-rule="evenodd"
                    d="M2.184 21.331a.4.4 0 0 0 .487.494l4.607-1.204a10 10 0 0 0 4.76 1.207h.004c5.486 0 9.958-4.446 9.958-9.912a9.83 9.83 0 0 0-2.914-7.011A9.92 9.92 0 0 0 12.042 2c-5.486 0-9.958 4.446-9.958 9.911c0 1.739.458 3.447 1.33 4.954zm2.677-4.068a1.5 1.5 0 0 0-.148-1.15a8.4 8.4 0 0 1-1.129-4.202c0-4.63 3.793-8.411 8.458-8.411c2.27 0 4.388.877 5.986 2.468a8.33 8.33 0 0 1 2.472 5.948c0 4.63-3.793 8.412-8.458 8.412h-.005a8.5 8.5 0 0 1-4.044-1.026a1.5 1.5 0 0 0-1.094-.132l-2.762.721z"
                    clip-rule="evenodd"
                  />
                </svg>

                <span className="text-[10px] font-light">WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom section */}
      <div className="border-t border-[#666666] -mx-6 px-6 pt-2">
        <div className="flex flex-col gap-1 md:flex-row justify-between items-center">
          <p className="text-sm font-light text-white/70 mb-1 md:mb-0">
            © 2026 MEILM All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}

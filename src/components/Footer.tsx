import { SITE } from "@/lib/content";

export function Footer() {
  return (
    <footer className="border-t border-black/[0.06] bg-[#f5f5f7]">
      <div className="mx-auto flex max-w-5xl flex-col gap-6 px-5 py-12 md:flex-row md:items-start md:justify-between md:px-6">
        <div>
          <div className="text-[17px] font-semibold text-[#1d1d1f]">
            {SITE.name}
            <span className="ml-2 text-[13px] font-normal text-[#6e6e73]">
              {SITE.nameEn}
            </span>
          </div>
          <p className="mt-2 max-w-md text-[13px] leading-6 text-[#6e6e73]">
            {SITE.description}
          </p>
        </div>
        <div className="text-[13px] text-[#6e6e73]">
          <div>
            客服：
            <a className="font-medium text-[#1d1d1f]" href={`tel:${SITE.phone}`}>
              {SITE.phone}
            </a>
          </div>
          <div className="mt-1">
            系统：
            <a
              className="font-medium text-[#0071e3]"
              href={SITE.demoUrl}
              target="_blank"
              rel="noreferrer"
            >
              {SITE.demoUrl.replace("https://", "")}
            </a>
          </div>
          <div className="mt-4 text-[12px] text-[#86868b]">
            © {new Date().getFullYear()} {SITE.name}
          </div>
        </div>
      </div>
    </footer>
  );
}

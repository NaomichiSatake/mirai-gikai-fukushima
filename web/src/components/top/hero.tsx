import Image from "next/image";
import { Container } from "@/components/layouts/container";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/config/site.config";
import { BillsLink } from "@/features/bills/client/components/bills-link";

export function Hero() {
  return (
    <section className="relative isolate overflow-hidden border-b border-border bg-background">
      <div className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-[55%] md:inset-y-0 md:left-auto md:h-full md:w-[90%] md:max-w-[1240px]">
        <Image
          src="/fukushima/peach.jpg"
          alt=""
          fill
          priority
          sizes="(min-width: 1400px) 1240px, (min-width: 700px) 90vw, 100vw"
          className="object-cover object-[88%_30%]"
        />
        <div className="absolute inset-0 bg-linear-to-b from-background via-background/65 via-21% to-transparent to-49% md:bg-linear-to-r md:via-background/95 md:via-36% md:to-64%" />
      </div>
      <Container className="flex min-h-[32rem] items-start pt-8 pb-52 md:min-h-[27rem] md:items-center md:py-14">
        <div>
          <p className="text-sm font-bold text-primary">
            {siteConfig.councilName}の提出議案
          </p>
          <h1 className="mt-3 text-4xl leading-tight font-bold md:text-5xl">
            {siteConfig.councilName}で
            <br />
            何が話し合われる？
          </h1>
          <p className="mt-4 max-w-xs text-sm leading-relaxed">
            市の予算や条例をキーワードで検索。審議結果と市の公式資料を確認できます。
          </p>
          <Button
            asChild
            size="lg"
            className="mt-5 h-auto min-h-10 max-w-full rounded-full border-[#ed9eae] bg-none bg-[#ffced9] hover:bg-[#ffbacb] px-3 py-2 whitespace-normal text-[#72213c] sm:px-6"
          >
            <BillsLink>
              議案を探す <span aria-hidden="true">↓</span>
            </BillsLink>
          </Button>
        </div>
      </Container>
    </section>
  );
}

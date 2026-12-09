import type { Metadata } from "next";
import { pageSeo } from "@/data/seo";
import LocationMap from "@/app/contact/LocationMap";
import SectionTitle from "@/components/SectionTitle";
import { ICON_IMAGE } from "@/data/source_path";
import Access from "./Access";
import { MapPinHouse, Phone } from "lucide-react";

export const metadata: Metadata = {
  title: pageSeo.contact.title,
  description: pageSeo.contact.description,
};

export default function Page() {
  // 문의 정보 (필요하면 바꿔 넣기)
  const ORG = {
    email: "ksafm1@gmail.com",
    phone: "070-4417-7125",
    address: "(08826) 서울특별시 관악구 관악로 1 서울대학교 36동 108호",
  };

  return (
    <main className="mx-auto max-w-6xl px-4 py-8">
      <SectionTitle icon={ICON_IMAGE} as="h1" className="text-2xl">
        행사장소
      </SectionTitle>
      <section className="space-y-5">
        <div className="space-y-2">
          <div className="flex items-start gap-2 text-base leading-relaxed sm:text-lg">
            <MapPinHouse className="mt-1 h-5 w-5 shrink-0" aria-hidden="true" />
            <p className="min-w-0 break-words">
              주소 : 부산 해운대구 마린시티3로 52 (
              <a
                href="https://www.hanwharesort.co.kr/irsweb/resort3/resort/rs_contact.do?bp_cd=0801"
                className="text-indigo-600 underline underline-offset-2"
                rel="noopener noreferrer"
                target="_blank"
              >
                한화리조트 해운대
              </a>
              )
            </p>
          </div>
          <p className="flex items-center gap-2 text-base sm:text-lg">
            <Phone className="h-5 w-5 shrink-0" aria-hidden="true" />
            <a href="tel:0517495500"> 전화 : 051-749-5500</a>
          </p>
        </div>

        {/* 지도 */}
        <LocationMap
          title="한화리조트 해운대"
          point={{ lat: 35.1544884734, lng: 129.1451010152 }}
          initLevel={3}
        />
      </section>

      {/* 오시는 길 (How to go there) */}

      <section className="mt-8 min-w-0 rounded-2xl border bg-white p-4 shadow-sm sm:p-6">
        <SectionTitle icon={ICON_IMAGE} as="h2" className="text-2xl">
          오시는 길
        </SectionTitle>
        <Access embedded />
      </section>

      {/* 문의 (Inquiry) */}
      <section className="mt-6 rounded-2xl border bg-white p-4 shadow-sm sm:p-6">
        <SectionTitle icon={ICON_IMAGE} as="h2" className="text-2xl">
          문의
        </SectionTitle>
        <div className="grid gap-3 text-sm text-gray-800">
          <div className="grid grid-cols-[3rem_minmax(0,1fr)] items-start gap-2">
            <span className="text-gray-600">
              이메일
            </span>
            <a
              href="mailto:ksafm1@gmail.com"
              className="min-w-0 break-words underline underline-offset-2"
            >
              {ORG.email}
            </a>
          </div>
          <div className="grid grid-cols-[3rem_minmax(0,1fr)] items-start gap-2">
            <span className="text-gray-600">
              전화
            </span>
            <a href="tel:07044177125" className="underline underline-offset-2">
              {ORG.phone}
            </a>
          </div>
          <div className="grid grid-cols-[3rem_minmax(0,1fr)] items-start gap-2">
            <span className="text-gray-600">
              주소
            </span>
            <span className="min-w-0 break-words">{ORG.address}</span>
          </div>
        </div>
      </section>
    </main>
  );
}

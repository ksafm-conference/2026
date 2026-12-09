import type { Metadata } from "next";
import { pageSeo } from "@/data/seo";
import Link from "next/link";
import Image from "next/image";
import { asset } from "@/lib/paths";
import { invitationData } from "@/data/invitation";

export const metadata: Metadata = {
  title: pageSeo.invitation.title,
  description: pageSeo.invitation.description,
};

export default function Page() {
  const paragraphs = invitationData.letter.split("\n\n");

  return (
    <main className="mx-auto max-w-6xl px-4 py-10">
      {/* breadcrumb */}
      <nav className="mb-6 text-sm text-gray-600" aria-label="breadcrumb">
        <ol className="flex flex-wrap items-center gap-2">
          <li>
            <Link href="/" className="hover:underline">
              홈
            </Link>
          </li>
          <li className="text-gray-400">/</li>
          <li>
            <span className="text-gray-700">학술대회 안내</span>
          </li>
          <li className="text-gray-400">/</li>
          <li aria-current="page" className="font-medium text-indigo-500">
            초대의 말씀
          </li>
        </ol>
      </nav>
      <section className="rounded-2xl border bg-white p-5 shadow-sm sm:p-8 lg:p-10">
        <h1 className="mx-auto mb-8 max-w-4xl break-keep text-center text-xl/[1.4] font-bold text-gray-900 sm:mb-10 sm:text-2xl/[1.4] md:text-3xl/[1.4]">
          {invitationData.title}
        </h1>
        <div className="mx-auto max-w-[60rem]">
          <div className="mx-auto flex max-w-[52rem] flex-col items-center gap-5 sm:flex-row sm:gap-8 lg:gap-10">
            <Image
              src={asset("/files/sim.jpg")}
              alt="한국농림기상학회장 심교문"
              width={600}
              height={777}
              className="h-auto w-28 shrink-0 sm:w-36 lg:w-44"
            />
            <p className="w-full min-w-0 flex-1 break-words break-keep whitespace-pre-line text-center text-base/[1.8] font-medium sm:w-auto sm:text-lg/[1.8] lg:text-[1.375rem]/[1.8]">
              {invitationData.greeting}
            </p>
          </div>
          <div className="mt-8 space-y-5 text-base/[1.8] sm:mt-10 sm:space-y-6 sm:text-lg/[1.8] lg:text-xl/[1.8]">
            {paragraphs.map((paragraph) => (
              <p key={paragraph} className="break-words whitespace-pre-wrap text-justify">
                {paragraph}
              </p>
            ))}
          </div>
          <div className="mt-10 space-y-3 text-right text-sm/[1.7] text-black sm:mt-12 sm:text-lg/[1.7]">
            <p>{invitationData.signature.date}</p>
            <p className="break-words break-keep">
              {invitationData.signature.organization}
            </p>
            <p className="text-2xl font-bold text-gray-700 sm:text-3xl">
              {invitationData.signature.name}
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}

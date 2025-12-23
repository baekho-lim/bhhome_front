import Link from "next/link";
import { Github, Linkedin, Mail } from "lucide-react";
import { siteConfig, footerContent } from "@/content/site";

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          {/* Brand */}
          <div className="lg:col-span-2">
            <Link href="/" className="text-2xl font-bold tracking-tight">
              {siteConfig.title}
            </Link>
            <p className="mt-4 text-slate-400 max-w-md">
              {siteConfig.description}
            </p>
            <div className="flex gap-4 mt-6">
              <a
                href={siteConfig.github.main}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-lg bg-slate-800 hover:bg-slate-700 flex items-center justify-center text-slate-400 hover:text-white transition-colors"
                aria-label="GitHub"
              >
                <Github size={20} />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-lg bg-slate-800 hover:bg-slate-700 flex items-center justify-center text-slate-400 hover:text-white transition-colors"
                aria-label="LinkedIn"
              >
                <Linkedin size={20} />
              </a>
              <a
                href={`mailto:${siteConfig.email}`}
                className="w-10 h-10 rounded-lg bg-slate-800 hover:bg-slate-700 flex items-center justify-center text-slate-400 hover:text-white transition-colors"
                aria-label="Email"
              >
                <Mail size={20} />
              </a>
            </div>
          </div>

          {/* Links */}
          <div>
            <h4 className="font-semibold text-white mb-4">서비스</h4>
            <ul className="space-y-3">
              <li>
                <Link
                  href="/services#mvp-sprint"
                  className="text-slate-400 hover:text-white transition-colors"
                >
                  MVP Sprint
                </Link>
              </li>
              <li>
                <Link
                  href="/services#automation-sprint"
                  className="text-slate-400 hover:text-white transition-colors"
                >
                  Automation Sprint
                </Link>
              </li>
              <li>
                <Link
                  href="/services#build-ticket"
                  className="text-slate-400 hover:text-white transition-colors"
                >
                  빌드 티켓
                </Link>
              </li>
              <li>
                <Link
                  href="/services#website-pack"
                  className="text-slate-400 hover:text-white transition-colors"
                >
                  Website Launch Pack
                </Link>
              </li>
            </ul>
          </div>

          {/* More Links */}
          <div>
            <h4 className="font-semibold text-white mb-4">더 보기</h4>
            <ul className="space-y-3">
              <li>
                <Link
                  href="/work"
                  className="text-slate-400 hover:text-white transition-colors"
                >
                  포트폴리오
                </Link>
              </li>
              <li>
                <Link
                  href="/about"
                  className="text-slate-400 hover:text-white transition-colors"
                >
                  소개
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="text-slate-400 hover:text-white transition-colors"
                >
                  문의하기
                </Link>
              </li>
              <li>
                <a
                  href={siteConfig.github.showcase}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-slate-400 hover:text-white transition-colors"
                >
                  GitHub Showcase
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-12 pt-8 border-t border-slate-800 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-slate-500 text-sm">{footerContent.copyright}</p>
          <p className="text-slate-500 text-sm">
            월 3개 팀만 진행 ·{" "}
            <Link href="/contact" className="text-indigo-400 hover:text-indigo-300">
              상담 신청
            </Link>
          </p>
        </div>
      </div>
    </footer>
  );
}

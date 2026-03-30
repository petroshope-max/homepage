'use client'

import { ArrowRight, Mail, MapPin, Phone, X, Menu } from 'lucide-react'
import { useCallback, useEffect, useId, useState } from 'react'
import { Button } from './ui/button'
import { Input } from './ui/input'

const scrollTo = (id: string) => {
  const el = document.getElementById(id)
  if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
}

type FormStatus = 'idle' | 'sending' | 'sent' | 'error'

const AJAX_ENDPOINT = 'https://formsubmit.co/ajax/taedobooks@naver.com'

export default function PublisherWebsite() {
  const [menuOpen, setMenuOpen] = useState(false)
  const mobileNavId = useId()
  const [newsletterStatus, setNewsletterStatus] = useState<FormStatus>('idle')
  const [inquiryStatus, setInquiryStatus] = useState<FormStatus>('idle')

  const closeMenu = useCallback(() => setMenuOpen(false), [])

  const handleNewsletter = useCallback(async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setNewsletterStatus('sending')
    const data = Object.fromEntries(new FormData(e.currentTarget))
    try {
      const res = await fetch(AJAX_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          _subject: '[Taedo Books] 뉴스레터 구독 신청',
          이메일: data.newsletterEmail,
        }),
      })
      if (!res.ok) throw new Error()
      setNewsletterStatus('sent')
    } catch {
      setNewsletterStatus('error')
    }
  }, [])

  const handleInquiry = useCallback(async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setInquiryStatus('sending')
    const data = Object.fromEntries(new FormData(e.currentTarget))
    try {
      const res = await fetch(AJAX_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          _subject: '[Taedo Books] 홈페이지 문의 접수',
          성명: data.name,
          이메일: data.email,
          제목: data.subject,
          메시지: data.message,
        }),
      })
      if (!res.ok) throw new Error()
      setInquiryStatus('sent')
      ;(e.target as HTMLFormElement).reset()
    } catch {
      setInquiryStatus('error')
    }
  }, [])

  useEffect(() => {
    if (!menuOpen) return
    document.documentElement.style.overflow = 'hidden'
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeMenu()
    }
    window.addEventListener('keydown', onKey)
    return () => {
      document.documentElement.style.overflow = ''
      window.removeEventListener('keydown', onKey)
    }
  }, [menuOpen, closeMenu])

  return (
    <div className="min-h-[100dvh] min-w-0 bg-background text-foreground">
      {/* Navigation */}
      <nav
        className="sticky top-0 z-50 border-b border-border bg-background/95 pt-[env(safe-area-inset-top)] backdrop-blur supports-[backdrop-filter]:bg-background/60"
        aria-label="주요 메뉴"
      >
        <div className="mx-auto flex h-[3.5rem] min-h-14 max-w-7xl items-center gap-2 px-3 sm:h-16 sm:px-6 lg:px-8">
          <div className="flex min-w-0 flex-1 items-center gap-2 sm:gap-2.5 md:flex-initial">
            <div className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-accent text-sm font-bold text-white sm:size-9">
              T
            </div>
            <span className="truncate text-base font-semibold sm:text-lg md:text-xl">Taedo Books</span>
          </div>

          <div className="hidden min-w-0 flex-1 items-center justify-center gap-6 md:flex lg:gap-8">
            <button
              type="button"
              onClick={() => scrollTo('books')}
              className="shrink-0 rounded-md px-2 py-2 text-sm transition hover:text-accent lg:text-base"
            >
              도서
            </button>
            <button
              type="button"
              onClick={() => scrollTo('about')}
              className="shrink-0 rounded-md px-2 py-2 text-sm transition hover:text-accent lg:text-base"
            >
              소개
            </button>
            <button
              type="button"
              onClick={() => scrollTo('contact')}
              className="shrink-0 rounded-md px-2 py-2 text-sm transition hover:text-accent lg:text-base"
            >
              연락처
            </button>
            <button
              type="button"
              onClick={() => scrollTo('inquiry')}
              className="shrink-0 rounded-md px-2 py-2 text-sm transition hover:text-accent lg:text-base"
            >
              문의
            </button>
          </div>

          <Button
            type="button"
            variant="outline"
            size="sm"
            className="h-10 min-h-10 shrink-0 px-2.5 sm:px-3 md:hidden"
            aria-expanded={menuOpen}
            aria-controls={mobileNavId}
            aria-label={menuOpen ? '메뉴 닫기' : '메뉴 열기'}
            onClick={() => setMenuOpen((o) => !o)}
          >
            {menuOpen ? <X className="size-5 shrink-0" aria-hidden /> : <Menu className="size-5 shrink-0" aria-hidden />}
            <span className="ml-1 hidden min-[360px]:inline">메뉴</span>
          </Button>
        </div>

        {menuOpen ? (
          <div
            id={mobileNavId}
            className="max-h-[min(70vh,calc(100dvh-3.5rem-env(safe-area-inset-bottom)))] overflow-y-auto overscroll-contain border-t border-border bg-background px-3 py-2 sm:min-h-0 md:hidden"
            role="dialog"
            aria-modal="true"
            aria-label="모바일 내비게이션"
          >
            <div className="flex flex-col gap-1 pb-[env(safe-area-inset-bottom)]">
              {(
                [
                  ['books', '도서'],
                  ['about', '소개'],
                  ['contact', '연락처'],
                  ['inquiry', '문의'],
                ] as const
              ).map(([id, label]) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => {
                    scrollTo(id)
                    closeMenu()
                  }}
                  className="min-h-11 w-full rounded-lg px-3 py-3 text-left text-base transition hover:bg-muted active:bg-muted/80"
                >
                  {label}
                </button>
              ))}
            </div>
          </div>
        ) : null}
      </nav>

      {/* Hero Section */}
      <section className="hero-gradient px-[max(0.75rem,env(safe-area-inset-left))] py-14 pr-[max(0.75rem,env(safe-area-inset-right))] sm:px-4 sm:py-20 md:py-28 lg:py-32">
        <div className="mx-auto max-w-7xl sm:px-2 lg:px-4">
          <div className="w-full max-w-full space-y-5 sm:space-y-6">
            <div className="max-w-full overflow-x-auto overscroll-x-contain [scrollbar-width:none] [-webkit-overflow-scrolling:touch] [&::-webkit-scrollbar]:hidden">
              <h1 className="whitespace-nowrap font-serif text-[clamp(1.375rem,4.5vw,3.75rem)] font-normal leading-[1.2] tracking-tight text-foreground">
                문학의 새로운 가능성을 여는 출판사
              </h1>
            </div>
            <div className="max-w-full overflow-x-auto overscroll-x-contain [scrollbar-width:none] [-webkit-overflow-scrolling:touch] [&::-webkit-scrollbar]:hidden">
              <p className="whitespace-nowrap text-sm leading-normal text-muted-foreground sm:text-base md:text-lg lg:text-xl">
                Taedo Books는 우수한 작품을 발굴하고 독자들에게 의미 있는 이야기를 전달하는 현대적인 출판사입니다.
              </p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row sm:gap-4">
              <Button
                size="lg"
                className="min-h-11 w-full bg-accent text-white hover:bg-accent/90 sm:w-auto"
                onClick={() => scrollTo('books')}
              >
                신작 둘러보기
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Book - Main */}
      <section
        id="books"
        className="px-[max(0.75rem,env(safe-area-inset-left))] py-14 pr-[max(0.75rem,env(safe-area-inset-right))] sm:px-4 md:py-24 lg:py-32"
      >
        <div className="mx-auto max-w-7xl sm:px-2 lg:px-4">
          <div className="mb-8 sm:mb-12">
            <h2 className="mb-3 break-keep font-serif text-2xl sm:text-3xl md:text-4xl">판매 중인 도서</h2>
            <p className="break-keep text-base text-muted-foreground sm:text-lg">
              Taedo Books에서 출판한 도서를 만나보세요
            </p>
          </div>

          <div className="mb-12 overflow-hidden rounded-xl border border-border bg-card sm:mb-16 sm:rounded-2xl">
            <div className="grid grid-cols-1 md:grid-cols-2">
              <div className="relative flex min-h-[min(60vw,20rem)] items-center justify-center bg-muted p-4 sm:min-h-[14rem] sm:p-6 md:aspect-auto md:min-h-[20rem] md:p-8">
                <img
                  src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/61PZWfCM7HL._SL1500_-ud3suhUe4hajyfvzUFffGKmvzSf7vl.jpg"
                  alt="The Purpose of Time 표지"
                  width={560}
                  height={840}
                  sizes="(max-width: 768px) 85vw, 280px"
                  className="h-auto w-full max-w-[min(17.5rem,calc(100vw-2.5rem))] rounded-lg object-contain shadow-2xl sm:max-w-[18rem] md:max-w-[280px]"
                  decoding="async"
                />
              </div>
              <div className="flex min-w-0 flex-col justify-center p-5 sm:p-8 md:p-10 lg:p-12">
                <div className="mb-3 inline-flex w-fit max-w-full items-center rounded-full bg-accent/10 px-3 py-1 text-xs font-medium text-accent break-keep sm:mb-4 sm:text-sm">
                  Amazon에서 판매중
                </div>
                <h3 className="mb-2 font-serif text-2xl break-words sm:text-3xl md:text-4xl">The Purpose of Time</h3>
                <p className="mb-3 font-serif text-base break-words text-accent/80 sm:mb-4 sm:text-lg">
                  The Secret Of Personal Growth
                </p>
                <p className="mb-2 break-keep text-sm font-medium text-muted-foreground sm:text-base">
                  저자: Peter Kim
                </p>
                <p className="mb-6 break-keep text-sm leading-relaxed text-muted-foreground sm:text-base">
                  이 책은 개인의 성장과 자기계발을 위한 깊이 있는 통찰력을 제공합니다. 시간의 의미를 재발견하고, 더 의미 있는 삶을 살기 위한 실질적인 조언과 영감을 담고 있습니다. 현대인이 놓치고 있는 성장의 비결을 찾아보세요.
                </p>
                <div className="flex flex-col gap-3 sm:flex-row sm:gap-4">
                  <a
                    href="https://a.co/d/05OzVg6t"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-w-0"
                  >
                    <Button
                      size="lg"
                      className="min-h-11 w-full bg-accent text-white hover:bg-accent/90 sm:w-auto"
                    >
                      Amazon에서 구매하기
                      <ArrowRight className="ml-2 size-4 shrink-0" />
                    </Button>
                  </a>
                </div>
              </div>
            </div>
          </div>

          <div className="mb-8 sm:mb-12">
            <h3 className="break-keep font-serif text-xl text-muted-foreground sm:text-2xl">출간 예정</h3>
          </div>

          <div className="grid grid-cols-1 gap-8 sm:gap-10 md:grid-cols-2">
            <article className="group min-w-0 cursor-pointer">
              <div className="relative mb-4 aspect-[3/4] max-h-[min(70vw,28rem)] overflow-hidden rounded-lg bg-muted sm:max-h-none">
                <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-accent/20 to-transparent">
                  <p className="px-4 text-center font-serif text-lg text-muted-foreground sm:text-xl">Coming Soon</p>
                </div>
                <div className="absolute inset-0 bg-black/0 transition duration-300 group-hover:bg-black/20" />
              </div>
              <h3 className="mb-2 break-keep font-serif text-lg sm:text-xl">시간의 목적</h3>
              <p className="mb-2 break-keep text-sm text-muted-foreground sm:mb-3 sm:text-base">출간 예정</p>
              <p className="break-keep text-sm leading-relaxed text-muted-foreground">곧 공개될 새로운 작품을 기대해주세요.</p>
            </article>

            <article className="group min-w-0 cursor-pointer">
              <div className="relative mb-4 aspect-[3/4] max-h-[min(70vw,28rem)] overflow-hidden rounded-lg bg-muted sm:max-h-none">
                <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-accent/20 to-transparent">
                  <p className="px-4 text-center font-serif text-lg text-muted-foreground sm:text-xl">Coming Soon</p>
                </div>
                <div className="absolute inset-0 bg-black/0 transition duration-300 group-hover:bg-black/20" />
              </div>
              <h3 className="mb-2 break-keep font-serif text-lg sm:text-xl">사람은 문제다</h3>
              <p className="mb-2 break-keep text-sm text-muted-foreground sm:mb-3 sm:text-base">출간 예정</p>
              <p className="break-keep text-sm leading-relaxed text-muted-foreground">준비 중인 작품입니다.</p>
            </article>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section
        id="about"
        className="bg-card px-[max(0.75rem,env(safe-area-inset-left))] py-14 pr-[max(0.75rem,env(safe-area-inset-right))] sm:px-4 md:py-24 lg:py-32"
      >
        <div className="mx-auto max-w-5xl sm:px-2 lg:px-4">
          <div className="grid grid-cols-1 items-center gap-10 md:grid-cols-[minmax(0,0.7fr)_minmax(0,1.3fr)] md:gap-12">
            <div className="order-2 flex min-w-0 flex-col justify-center md:order-1">
              <h2 className="mb-5 break-keep font-serif text-2xl sm:mb-6 sm:text-3xl md:text-4xl">우리에 대해</h2>
              <p className="break-keep text-sm leading-relaxed text-muted-foreground sm:text-base">
                Taedo Books는 2024년에 설립되어 독자의 생활과 삶에 도움을 주기 위해 노력하는 출판사입니다. 의미 있고 재미있는 이야기들이 세상에 전해지도록 하는 것이 우리의 목표입니다. 품질 있는 출판, 창의로운 편집, 그리고 진정성 있는 마케팅을 통해 한국 출판 산업의 발전에 기여하겠습니다.
              </p>
            </div>
            <div className="order-1 min-h-[12rem] overflow-hidden rounded-lg sm:min-h-[16rem] md:order-2 md:min-h-[20rem]">
              <img
                src="/office-illustration.jpg"
                alt="Taedo Books 사무 공간 일러스트"
                width={800}
                height={600}
                sizes="(max-width: 768px) 100vw, 50vw"
                className="h-full min-h-[12rem] w-full object-cover sm:min-h-[16rem] md:min-h-[20rem]"
                decoding="async"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Our Services */}
      <section className="px-[max(0.75rem,env(safe-area-inset-left))] py-14 pr-[max(0.75rem,env(safe-area-inset-right))] sm:px-4 md:py-24 lg:py-32">
        <div className="mx-auto max-w-7xl sm:px-2 lg:px-4">
          <h2 className="mb-8 break-keep font-serif text-2xl sm:mb-10 sm:text-3xl md:mb-12 md:text-4xl">
            우리의 서비스
          </h2>
          <div className="grid grid-cols-1 gap-6 sm:gap-8 md:grid-cols-2">
            <div className="min-w-0 rounded-lg border border-border bg-card p-5 sm:p-8">
              <div className="mb-4 flex size-11 shrink-0 items-center justify-center rounded-lg bg-accent/10 sm:size-12">
                <span className="text-xl text-accent sm:text-2xl" aria-hidden>
                  📚
                </span>
              </div>
              <h3 className="mb-2 break-keep text-lg font-semibold sm:mb-3 sm:text-xl">도서 출판</h3>
              <p className="break-keep text-sm leading-relaxed text-muted-foreground sm:text-base">
                다양한 분야의 우수 도서를 정성스럽게 출판합니다.
              </p>
            </div>
            <div className="min-w-0 rounded-lg border border-border bg-card p-5 sm:p-8">
              <div className="mb-4 flex size-11 shrink-0 items-center justify-center rounded-lg bg-accent/10 sm:size-12">
                <span className="text-xl text-accent sm:text-2xl" aria-hidden>
                  ✏️
                </span>
              </div>
              <h3 className="mb-2 break-keep text-lg font-semibold sm:mb-3 sm:text-xl">편집 컨설팅</h3>
              <p className="break-keep text-sm leading-relaxed text-muted-foreground sm:text-base">
                전문 편집인의 맞춤형 컨설팅으로 작품의 완성도를 높입니다.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="bg-card px-[max(0.75rem,env(safe-area-inset-left))] py-12 pr-[max(0.75rem,env(safe-area-inset-right))] sm:px-4 md:py-20 lg:py-24">
        <div className="mx-auto max-w-2xl sm:px-2 lg:px-4">
          <h2 className="mb-3 text-center font-serif text-2xl break-keep sm:mb-4 sm:text-3xl">신간 소식 구독하기</h2>
          <p className="mb-6 break-keep text-center text-sm text-muted-foreground sm:mb-8 sm:text-base">
            Taedo Books의 최신 소식과 신간 정보를 이메일로 받아보세요.
          </p>
          {newsletterStatus === 'sent' ? (
            <div className="flex min-h-11 items-center justify-center rounded-lg border border-accent/30 bg-accent/10 px-4 py-3 text-center text-sm font-medium text-accent sm:text-base">
              ✓ 이메일이 전송되었습니다. 구독해 주셔서 감사합니다!
            </div>
          ) : (
            <form
              className="flex flex-col gap-3 sm:flex-row sm:items-stretch"
              onSubmit={handleNewsletter}
            >
              <Input
                type="email"
                name="newsletterEmail"
                placeholder="이메일을 입력해주세요"
                required
                disabled={newsletterStatus === 'sending'}
                className="min-h-11 flex-1 bg-background text-foreground"
              />
              <Button
                type="submit"
                disabled={newsletterStatus === 'sending'}
                className="min-h-11 w-full shrink-0 bg-accent text-white hover:bg-accent/90 disabled:opacity-60 sm:w-auto sm:px-6"
              >
                {newsletterStatus === 'sending' ? '전송 중…' : '구독하기'}
              </Button>
              {newsletterStatus === 'error' && (
                <p className="mt-1 text-xs text-destructive sm:col-span-2">
                  전송에 실패했습니다. 잠시 후 다시 시도해 주세요.
                </p>
              )}
            </form>
          )}
        </div>
      </section>

      {/* Contact Section */}
      <section
        id="contact"
        className="px-[max(0.75rem,env(safe-area-inset-left))] pt-14 pb-14 pr-[max(0.75rem,env(safe-area-inset-right))] sm:px-4 md:pt-24 md:pb-24 lg:pt-32 lg:pb-32"
      >
        <div className="mx-auto max-w-7xl sm:px-2 lg:px-4">
          <h2 className="mb-8 break-keep font-serif text-2xl sm:mb-10 sm:text-3xl md:mb-12 md:text-4xl">연락처</h2>
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-10">
            <div className="flex min-w-0 gap-3 sm:gap-4">
              <Mail className="mt-0.5 size-5 shrink-0 text-accent sm:size-6" aria-hidden />
              <div className="min-w-0">
                <h3 className="mb-1 text-sm font-semibold sm:mb-2 sm:text-base">이메일</h3>
                <p className="max-w-full break-keep text-sm text-muted-foreground sm:text-base">
                  <a
                    href="mailto:taedobooks@naver.com"
                    className="underline-offset-4 hover:underline"
                  >
                    taedobooks@naver.com
                  </a>
                </p>
              </div>
            </div>
            <div className="flex min-w-0 gap-3 sm:gap-4">
              <Phone className="mt-0.5 size-5 shrink-0 text-accent sm:size-6" aria-hidden />
              <div className="min-w-0">
                <h3 className="mb-1 text-sm font-semibold sm:mb-2 sm:text-base">전화</h3>
                <p className="text-sm text-muted-foreground sm:text-base">
                  <a href="tel:01072078385" className="rounded-sm underline-offset-4 hover:underline">
                    010-7207-8385
                  </a>
                </p>
              </div>
            </div>
            <div className="flex min-w-0 gap-3 sm:gap-4">
              <Phone className="mt-0.5 size-5 shrink-0 text-accent sm:size-6" aria-hidden />
              <div className="min-w-0">
                <h3 className="mb-1 text-sm font-semibold sm:mb-2 sm:text-base">팩스</h3>
                <p className="text-sm text-muted-foreground sm:text-base">0504-054-8385</p>
              </div>
            </div>
            <div className="flex min-w-0 gap-3 sm:gap-4 sm:col-span-2 lg:col-span-1">
              <MapPin className="mt-0.5 size-5 shrink-0 text-accent sm:size-6" aria-hidden />
              <div className="min-w-0">
                <h3 className="mb-1 text-sm font-semibold sm:mb-2 sm:text-base">주소</h3>
                <p className="break-keep text-sm leading-relaxed text-muted-foreground sm:text-base">
                  경기도 용인시 수지구 광교마을로 83, 5층 (상현동, 위너스타워)
                </p>
              </div>
            </div>
          </div>

          <div
            id="inquiry"
            className="mt-10 rounded-lg border border-border bg-card p-5 sm:mt-12 sm:p-8 md:p-10 lg:p-12"
          >
            <h3 className="mb-5 break-keep font-serif text-xl sm:mb-6 sm:text-2xl">문의</h3>
            {inquiryStatus === 'sent' ? (
              <div className="flex min-h-[8rem] items-center justify-center rounded-lg border border-accent/30 bg-accent/10 px-4 py-6 text-center text-sm font-medium text-accent sm:text-base">
                ✓ 이메일이 전송되었습니다. 빠른 시일 내에 답변 드리겠습니다!
              </div>
            ) : (
              <form className="space-y-4" onSubmit={handleInquiry}>
                <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                  <Input
                    required
                    name="name"
                    placeholder="성명"
                    disabled={inquiryStatus === 'sending'}
                    className="min-h-11 bg-background text-foreground"
                  />
                  <Input
                    required
                    name="email"
                    type="email"
                    placeholder="이메일"
                    disabled={inquiryStatus === 'sending'}
                    className="min-h-11 bg-background text-foreground"
                  />
                </div>
                <Input
                  required
                  name="subject"
                  placeholder="제목"
                  disabled={inquiryStatus === 'sending'}
                  className="min-h-11 bg-background text-foreground"
                />
                <textarea
                  required
                  name="message"
                  placeholder="메시지를 입력해주세요"
                  rows={5}
                  disabled={inquiryStatus === 'sending'}
                  className="min-h-[7.5rem] w-full min-w-0 resize-y rounded-md border border-input bg-background px-3 py-2 text-base text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:opacity-60 md:text-sm"
                />
                {inquiryStatus === 'error' && (
                  <p className="text-xs text-destructive">
                    전송에 실패했습니다. 잠시 후 다시 시도해 주세요.
                  </p>
                )}
                <Button
                  type="submit"
                  disabled={inquiryStatus === 'sending'}
                  className="min-h-11 w-full bg-accent text-white hover:bg-accent/90 disabled:opacity-60"
                >
                  {inquiryStatus === 'sending' ? '전송 중…' : '보내기'}
                </Button>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border bg-card px-[max(0.75rem,env(safe-area-inset-left))] pt-10 pb-[max(2.5rem,env(safe-area-inset-bottom))] pr-[max(0.75rem,env(safe-area-inset-right))] sm:px-4 sm:pt-12 sm:pb-[max(3rem,env(safe-area-inset-bottom))]">
        <div className="mx-auto max-w-7xl sm:px-2 lg:px-4">
          <div className="mb-8 grid grid-cols-1 gap-8 sm:grid-cols-2 md:grid-cols-3 md:gap-10">
            <div className="min-w-0">
              <div className="mb-3 flex items-center gap-2 sm:mb-4">
                <div className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-accent text-sm font-bold text-white">
                  T
                </div>
                <span className="font-semibold">Taedo Books</span>
              </div>
              <p className="break-keep text-sm text-muted-foreground">미래를 열어가는 출판사</p>
            </div>
            <div>
              <h4 className="mb-3 font-semibold sm:mb-4">빠른 링크</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>
                  <button
                    type="button"
                    onClick={() => scrollTo('books')}
                    className="min-h-9 w-full rounded-md text-left hover:text-accent sm:w-auto"
                  >
                    도서
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => scrollTo('about')}
                    className="min-h-9 w-full rounded-md text-left hover:text-accent sm:w-auto"
                  >
                    소개
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => scrollTo('contact')}
                    className="min-h-9 w-full rounded-md text-left hover:text-accent sm:w-auto"
                  >
                    연락처
                  </button>
                </li>
              </ul>
            </div>
            <div className="sm:col-span-2 md:col-span-1">
              <h4 className="mb-3 font-semibold sm:mb-4">법적</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>
                  <button
                    type="button"
                    className="min-h-9 w-full rounded-md text-left hover:text-accent sm:w-auto"
                  >
                    이용약관
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    className="min-h-9 w-full rounded-md text-left hover:text-accent sm:w-auto"
                  >
                    개인정보처리방침
                  </button>
                </li>
              </ul>
            </div>
          </div>
          <div className="border-t border-border pt-6 text-center text-xs text-muted-foreground sm:pt-8 sm:text-sm">
            <p>&copy; 2024 Taedo Books. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}

import {
  Zap,
  Brain,
  GitBranch,
  ClipboardList,
  Rocket,
  TestTube,
  Search,
  MessageSquare,
  Users,
  Code2,
  CheckCircle,
  ArrowDown,
  Star,
  BookOpen,
  Settings,
  Shield,
  Layers,
  Play,
  Target,
  Lightbulb,
  GitMerge,
  Eye,
  PenTool,
  ChevronRight,
  ExternalLink,
} from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Separator } from "@/components/ui/separator";

function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-violet-600 via-purple-600 to-indigo-700 text-white">
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iMC4wNSI+PGNpcmNsZSBjeD0iMzAiIGN5PSIzMCIgcj0iMiIvPjwvZz48L2c+PC9zdmc+')] opacity-50" />
      <div className="relative mx-auto max-w-5xl px-6 py-24 text-center">
        <Badge variant="secondary" className="mb-6 text-sm px-4 py-1.5">
          GitHub Stars 151,000+
        </Badge>
        <h1 className="text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
          Superpowers
        </h1>
        <p className="mt-4 text-xl text-purple-100 sm:text-2xl">
          AI 코딩 에이전트를 위한 완벽한 개발 워크플로우
        </p>
        <p className="mx-auto mt-6 max-w-2xl text-lg text-purple-200">
          코딩 에이전트가 혼자서 똑똑하게 일할 수 있도록 도와주는 &quot;스킬&quot;
          모음집이에요. 마치 로봇 비서에게 일 잘하는 법을 가르쳐주는 매뉴얼 같은
          거예요!
        </p>
        <div className="mt-10 flex flex-wrap justify-center gap-4">
          <a
            href="#what-is"
            className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-purple-700 shadow-lg transition hover:bg-purple-50"
          >
            <BookOpen className="h-4 w-4" />
            시작하기
          </a>
          <a
            href="https://github.com/obra/superpowers"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-white/30 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
          >
            <Star className="h-4 w-4" />
            GitHub 보기
            <ExternalLink className="h-3 w-3" />
          </a>
        </div>
        <div className="mt-12 animate-bounce">
          <ArrowDown className="mx-auto h-6 w-6 text-purple-300" />
        </div>
      </div>
    </section>
  );
}

function NavBar() {
  const links = [
    { href: "#what-is", label: "소개" },
    { href: "#how-it-works", label: "작동 원리" },
    { href: "#skills", label: "스킬 목록" },
    { href: "#workflow", label: "워크플로우" },
    { href: "#install", label: "설치" },
    { href: "#faq", label: "FAQ" },
  ];
  return (
    <nav className="sticky top-0 z-50 border-b bg-background/80 backdrop-blur-md">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-3">
        <a href="#" className="flex items-center gap-2 font-bold text-lg">
          <Zap className="h-5 w-5 text-purple-600" />
          Superpowers
        </a>
        <div className="hidden md:flex items-center gap-6">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm text-muted-foreground transition hover:text-foreground"
            >
              {link.label}
            </a>
          ))}
        </div>
      </div>
    </nav>
  );
}

function WhatIsSection() {
  return (
    <section id="what-is" className="mx-auto max-w-5xl px-6 py-20">
      <div className="text-center">
        <Badge variant="outline" className="mb-4">
          기초 개념
        </Badge>
        <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
          Superpowers가 뭐예요?
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">
          한마디로 말하면, AI 코딩 도우미에게 &quot;일 잘하는 법&quot;을
          가르쳐주는 도구예요.
        </p>
      </div>

      <div className="mt-12 grid gap-6 md:grid-cols-3">
        <Card className="border-purple-200 bg-purple-50/50">
          <CardHeader>
            <div className="mb-2 flex h-10 w-10 items-center justify-center rounded-lg bg-purple-100">
              <Brain className="h-5 w-5 text-purple-600" />
            </div>
            <CardTitle>AI 에이전트란?</CardTitle>
            <CardDescription>
              코드를 대신 짜주는 AI 도우미예요. Claude Code, Cursor, Copilot 같은
              도구들이 있어요.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground">
              마치 숙제를 도와주는 똑똑한 친구처럼, 코드를 작성하고, 버그를
              찾고, 테스트도 만들어줘요.
            </p>
          </CardContent>
        </Card>

        <Card className="border-blue-200 bg-blue-50/50">
          <CardHeader>
            <div className="mb-2 flex h-10 w-10 items-center justify-center rounded-lg bg-blue-100">
              <Layers className="h-5 w-5 text-blue-600" />
            </div>
            <CardTitle>스킬이란?</CardTitle>
            <CardDescription>
              AI 에이전트가 배울 수 있는 &quot;기술&quot; 하나하나를 말해요.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground">
              게임 캐릭터가 스킬을 배우듯이, AI 에이전트도 다양한 스킬을 장착해서
              더 잘 일할 수 있어요.
            </p>
          </CardContent>
        </Card>

        <Card className="border-green-200 bg-green-50/50">
          <CardHeader>
            <div className="mb-2 flex h-10 w-10 items-center justify-center rounded-lg bg-green-100">
              <Settings className="h-5 w-5 text-green-600" />
            </div>
            <CardTitle>왜 필요해요?</CardTitle>
            <CardDescription>
              AI 에이전트가 그냥 코드만 짜면 품질이 들쑥날쑥해요.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground">
              Superpowers를 쓰면 체계적으로 생각하고, 테스트도 하고, 검토도 하는
              프로 개발자처럼 일해요!
            </p>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}

function HowItWorksSection() {
  const steps = [
    {
      number: "1",
      title: "질문하기",
      subtitle: "Initial Assessment",
      description:
        '바로 코딩을 시작하지 않아요! 먼저 "정확히 뭘 만들고 싶으세요?" 같은 질문을 해서 요구사항을 정확히 파악해요.',
      icon: MessageSquare,
      color: "purple",
      analogy: '마치 요리사가 "매운 걸 좋아하세요?"라고 물어보는 것처럼요!',
    },
    {
      number: "2",
      title: "설계하기",
      subtitle: "Design Specification",
      description:
        "코드를 짜기 전에 먼저 설계도를 그려요. 큰 그림을 작은 조각으로 나눠서 하나씩 확인받아요.",
      icon: PenTool,
      color: "blue",
      analogy: "레고를 조립하기 전에 설명서를 먼저 보는 것과 같아요!",
    },
    {
      number: "3",
      title: "계획 세우기",
      subtitle: "Implementation Planning",
      description:
        '아주 상세한 작업 목록을 만들어요. "초보 개발자도 따라할 수 있을 정도로" 자세하게요.',
      icon: ClipboardList,
      color: "green",
      analogy: "여행 계획표처럼 뭘 먼저 하고, 다음에 뭘 할지 정리해요!",
    },
    {
      number: "4",
      title: "자동 실행",
      subtitle: "Autonomous Execution",
      description:
        "하위 에이전트(작은 AI 도우미들)를 보내서 각 작업을 동시에 처리해요. 마치 팀 프로젝트처럼요!",
      icon: Rocket,
      color: "orange",
      analogy: "여러 명이 분업해서 동시에 일하는 것처럼요!",
    },
    {
      number: "5",
      title: "검증하기",
      subtitle: "Quality Assurance",
      description:
        "다 만들고 나면 스스로 검사해요. 테스트를 돌리고, 코드를 리뷰하고, 문제가 없는지 확인해요.",
      icon: Shield,
      color: "red",
      analogy: "시험지를 제출하기 전에 한 번 더 확인하는 것과 같아요!",
    },
  ];

  const colorClasses: Record<
    string,
    { bg: string; text: string; border: string; light: string }
  > = {
    purple: {
      bg: "bg-purple-600",
      text: "text-purple-600",
      border: "border-purple-200",
      light: "bg-purple-100",
    },
    blue: {
      bg: "bg-blue-600",
      text: "text-blue-600",
      border: "border-blue-200",
      light: "bg-blue-100",
    },
    green: {
      bg: "bg-green-600",
      text: "text-green-600",
      border: "border-green-200",
      light: "bg-green-100",
    },
    orange: {
      bg: "bg-orange-600",
      text: "text-orange-600",
      border: "border-orange-200",
      light: "bg-orange-100",
    },
    red: {
      bg: "bg-red-600",
      text: "text-red-600",
      border: "border-red-200",
      light: "bg-red-100",
    },
  };

  return (
    <section id="how-it-works" className="border-t bg-muted/30 px-6 py-20">
      <div className="mx-auto max-w-5xl">
        <div className="text-center">
          <Badge variant="outline" className="mb-4">
            작동 원리
          </Badge>
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
            어떻게 작동하나요?
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">
            Superpowers는 5단계로 일해요. 마치 프로 개발자가 일하는 순서와
            똑같아요!
          </p>
        </div>

        <div className="mt-12 space-y-6">
          {steps.map((step) => {
            const colors = colorClasses[step.color];
            return (
              <div
                key={step.number}
                className={`flex gap-6 rounded-xl border ${colors.border} bg-card p-6 shadow-sm`}
              >
                <div className="flex flex-col items-center">
                  <div
                    className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-full ${colors.bg} text-lg font-bold text-white`}
                  >
                    {step.number}
                  </div>
                  {step.number !== "5" && (
                    <div className="mt-2 h-full w-0.5 bg-border" />
                  )}
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-3">
                    <h3 className="text-xl font-bold">{step.title}</h3>
                    <Badge variant="secondary" className="text-xs">
                      {step.subtitle}
                    </Badge>
                  </div>
                  <p className="mt-2 text-muted-foreground">
                    {step.description}
                  </p>
                  <div
                    className={`mt-3 inline-flex items-center gap-2 rounded-lg ${colors.light} px-3 py-1.5 text-sm`}
                  >
                    <Lightbulb className={`h-4 w-4 ${colors.text}`} />
                    <span className={colors.text}>{step.analogy}</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function SkillsSection() {
  const categories = [
    {
      name: "테스팅 (Testing)",
      icon: TestTube,
      color: "text-green-600",
      bgColor: "bg-green-100",
      skills: [
        {
          name: "test-driven-development",
          title: "테스트 주도 개발 (TDD)",
          description:
            '코드를 짜기 전에 먼저 "이렇게 동작해야 해"라는 테스트를 만들어요.',
          detail:
            "RED(실패) -> GREEN(성공) -> REFACTOR(정리)의 3단계를 반복해요. 빨간불이 켜지는 테스트를 먼저 만들고, 초록불로 바꾸고, 코드를 깔끔하게 정리해요.",
          analogy:
            "답안지를 먼저 만들고, 그 답을 맞추는 코드를 작성하는 거예요!",
        },
      ],
    },
    {
      name: "디버깅 (Debugging)",
      icon: Search,
      color: "text-red-600",
      bgColor: "bg-red-100",
      skills: [
        {
          name: "systematic-debugging",
          title: "체계적 디버깅",
          description: "버그를 찾을 때 감으로 찾지 않고, 4단계 과정을 밟아요.",
          detail:
            "1) 증상 관찰 2) 가설 세우기 3) 실험으로 확인 4) 원인 찾기. 마치 탐정이 범인을 찾는 것처럼 단서를 하나씩 추적해요.",
          analogy:
            '의사가 환자를 진찰하듯이, "어디가 아프세요?"부터 시작해요!',
        },
        {
          name: "verification-before-completion",
          title: "완료 전 검증",
          description:
            '"다 했어요!"라고 말하기 전에 정말 다 됐는지 확인해요.',
          detail:
            "코드가 실제로 동작하는지, 테스트는 통과하는지, 기존 기능은 안 깨졌는지 하나하나 체크해요.",
          analogy:
            "시험지 제출하기 전에 이름을 썼는지 확인하는 것과 같아요!",
        },
      ],
    },
    {
      name: "협업 (Collaboration)",
      icon: Users,
      color: "text-blue-600",
      bgColor: "bg-blue-100",
      skills: [
        {
          name: "brainstorming",
          title: "브레인스토밍",
          description:
            "아이디어를 함께 다듬어요. 소크라테스식 질문법으로 더 좋은 방향을 찾아요.",
          detail:
            '"이건 어때요?", "이 방법은 어떤 장단점이 있을까요?" 같은 질문을 주고받으면서 최선의 설계를 찾아요.',
          analogy:
            "친구랑 같이 아이디어를 나누면 혼자 생각할 때보다 더 좋은 답을 찾는 것처럼요!",
        },
        {
          name: "writing-plans",
          title: "계획 작성",
          description:
            "각 작업을 2~5분 안에 끝낼 수 있는 작은 단위로 쪼개요.",
          detail:
            "정확한 파일 경로, 변경할 내용, 확인 방법까지 적어요. 아무나 따라할 수 있을 만큼 자세하게!",
          analogy:
            "요리 레시피처럼 재료, 순서, 완성 사진까지 다 적어두는 거예요!",
        },
        {
          name: "executing-plans",
          title: "계획 실행",
          description:
            "세운 계획을 하나씩 실행해요. 중간중간 체크포인트를 둬요.",
          detail:
            "일정 작업이 끝나면 멈추고 확인해요. 잘못된 방향으로 너무 멀리 가지 않도록 중간점검을 해요.",
          analogy:
            '네비게이션이 "500m 앞에서 우회전"이라고 안내하는 것처럼 단계별로 가이드해요!',
        },
        {
          name: "dispatching-parallel-agents",
          title: "병렬 에이전트 배치",
          description:
            "여러 AI 도우미를 동시에 보내서 일을 빠르게 처리해요.",
          detail:
            "서로 관련 없는 작업은 동시에 진행! A 파일 수정과 B 파일 수정을 동시에 하면 시간이 절반으로 줄어요.",
          analogy:
            "피자 반죽하는 사람, 토핑 준비하는 사람, 오븐 예열하는 사람이 동시에 일하는 거예요!",
        },
        {
          name: "requesting-code-review",
          title: "코드 리뷰 요청",
          description: "코드를 제출하기 전에 미리 스스로 검토해요.",
          detail:
            "다른 사람(또는 다른 AI)에게 코드 리뷰를 요청하기 전에, 먼저 자기가 작성한 코드를 한 번 더 확인해요.",
          analogy:
            "편지를 보내기 전에 맞춤법 검사를 먼저 하는 것과 같아요!",
        },
        {
          name: "receiving-code-review",
          title: "코드 리뷰 반영",
          description: "받은 피드백을 코드에 반영해요.",
          detail:
            "리뷰에서 지적받은 부분을 이해하고, 우선순위별로 수정해요. 심각한 문제부터 먼저 고쳐요.",
          analogy:
            "선생님 채점 후 틀린 문제를 오답 노트에 정리하는 것과 같아요!",
        },
        {
          name: "using-git-worktrees",
          title: "Git 워크트리 사용",
          description:
            "같은 프로젝트를 여러 버전으로 동시에 작업할 수 있어요.",
          detail:
            "메인 코드는 그대로 두고, 별도의 작업 공간을 만들어서 새로운 기능을 개발해요. 실패해도 원본은 안전!",
          analogy:
            '그림을 그릴 때 원본 위에 바로 그리지 않고 "트레이싱지"를 올려서 연습하는 것과 같아요!',
        },
        {
          name: "finishing-a-development-branch",
          title: "개발 브랜치 마무리",
          description:
            "작업이 끝나면 메인 코드에 합치는 과정을 진행해요.",
          detail:
            "테스트 통과 확인, 충돌 해결, PR(Pull Request) 생성까지 깔끔하게 마무리해요.",
          analogy:
            "조별 과제에서 각자 맡은 부분을 최종 보고서에 합치는 것과 같아요!",
        },
        {
          name: "subagent-driven-development",
          title: "하위 에이전트 주도 개발",
          description:
            "메인 AI가 여러 작은 AI 도우미를 관리하면서 개발해요.",
          detail:
            "각 작은 AI에게 하나의 작업을 맡기고, 결과를 모아서 최종 검토해요. 2단계 리뷰 시스템으로 품질을 보장해요.",
          analogy:
            "감독이 여러 배우에게 각자의 역할을 지시하고, 최종 편집하는 것과 같아요!",
        },
      ],
    },
    {
      name: "메타 (Meta)",
      icon: Code2,
      color: "text-purple-600",
      bgColor: "bg-purple-100",
      skills: [
        {
          name: "writing-skills",
          title: "스킬 만들기",
          description: "나만의 새로운 스킬을 만들 수 있어요!",
          detail:
            "자주 하는 작업 패턴이 있다면 그걸 스킬로 만들어서 재사용할 수 있어요. 커스텀 프레임워크를 만드는 거예요.",
          analogy: "자주 쓰는 문장을 단축키로 저장해두는 것과 같아요!",
        },
        {
          name: "using-superpowers",
          title: "Superpowers 사용법",
          description:
            "Superpowers 시스템 자체를 소개하고 사용법을 알려줘요.",
          detail:
            "처음 사용하는 사람을 위한 안내서예요. 어떤 스킬이 있고, 어떻게 활용하는지 설명해요.",
          analogy: "게임을 처음 시작할 때 나오는 튜토리얼 같은 거예요!",
        },
      ],
    },
  ];

  return (
    <section id="skills" className="mx-auto max-w-5xl px-6 py-20">
      <div className="text-center">
        <Badge variant="outline" className="mb-4">
          스킬 라이브러리
        </Badge>
        <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
          어떤 스킬들이 있나요?
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">
          Superpowers에는 4가지 카테고리, 총 13개의 스킬이 있어요. 각 스킬을
          클릭하면 자세한 설명을 볼 수 있어요!
        </p>
      </div>

      <div className="mt-12 space-y-10">
        {categories.map((category) => {
          const CategoryIcon = category.icon;
          return (
            <div key={category.name}>
              <div className="mb-4 flex items-center gap-3">
                <div
                  className={`flex h-8 w-8 items-center justify-center rounded-lg ${category.bgColor}`}
                >
                  <CategoryIcon className={`h-4 w-4 ${category.color}`} />
                </div>
                <h3 className="text-xl font-bold">{category.name}</h3>
                <Badge variant="secondary">{category.skills.length}개</Badge>
              </div>

              <Accordion className="rounded-xl border bg-card shadow-sm">
                {category.skills.map((skill) => (
                  <AccordionItem key={skill.name} value={skill.name}>
                    <AccordionTrigger className="px-4 hover:no-underline">
                      <div className="flex items-center gap-3">
                        <ChevronRight className="h-4 w-4 text-muted-foreground" />
                        <div className="text-left">
                          <div className="font-semibold">{skill.title}</div>
                          <div className="text-xs text-muted-foreground font-normal">
                            {skill.description}
                          </div>
                        </div>
                      </div>
                    </AccordionTrigger>
                    <AccordionContent className="px-4">
                      <div className="space-y-3 pl-7">
                        <p className="text-muted-foreground">{skill.detail}</p>
                        <div className="flex items-start gap-2 rounded-lg bg-amber-50 p-3 text-sm text-amber-800">
                          <Lightbulb className="mt-0.5 h-4 w-4 shrink-0" />
                          <span>{skill.analogy}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Badge variant="outline" className="text-xs">
                            {skill.name}
                          </Badge>
                        </div>
                      </div>
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </div>
          );
        })}
      </div>
    </section>
  );
}

function WorkflowSection() {
  const steps = [
    {
      icon: MessageSquare,
      title: "브레인스토밍",
      description:
        "아이디어를 다듬고, 대안을 탐색하고, 설계 문서를 저장해요.",
    },
    {
      icon: GitBranch,
      title: "Git 워크트리 생성",
      description:
        "격리된 작업 공간을 만들고, 셋업을 실행하고, 기본 테스트를 확인해요.",
    },
    {
      icon: ClipboardList,
      title: "계획 작성",
      description:
        "2~5분짜리 작업 단위로 나누고, 정확한 파일 경로와 검증 방법을 적어요.",
    },
    {
      icon: Play,
      title: "실행",
      description:
        "작업별로 새로운 하위 에이전트를 보내거나 일괄 실행해요.",
    },
    {
      icon: TestTube,
      title: "테스트 주도 개발",
      description:
        "RED(실패) -> GREEN(성공) -> REFACTOR(정리) 사이클을 강제해요.",
    },
    {
      icon: Eye,
      title: "코드 리뷰",
      description:
        "계획 대비 결과를 검토하고, 심각도별로 이슈를 보고해요.",
    },
    {
      icon: GitMerge,
      title: "브랜치 마무리",
      description:
        "테스트 통과를 확인하고, 머지 옵션을 제시하고, 정리해요.",
    },
  ];

  return (
    <section id="workflow" className="border-t bg-muted/30 px-6 py-20">
      <div className="mx-auto max-w-5xl">
        <div className="text-center">
          <Badge variant="outline" className="mb-4">
            전체 흐름
          </Badge>
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
            전체 워크플로우
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">
            처음부터 끝까지, 하나의 기능을 개발하는 전체 과정이에요.
          </p>
        </div>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {steps.map((step, index) => {
            const Icon = step.icon;
            return (
              <Card key={index}>
                <CardHeader>
                  <div className="flex items-center gap-3">
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-purple-100 text-sm font-bold text-purple-600">
                      {index + 1}
                    </div>
                    <Icon className="h-5 w-5 text-muted-foreground" />
                  </div>
                  <CardTitle className="mt-2">{step.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">
                    {step.description}
                  </p>
                </CardContent>
              </Card>
            );
          })}
        </div>

        <div className="mt-10 rounded-xl border bg-card p-6 shadow-sm">
          <h3 className="flex items-center gap-2 text-lg font-bold">
            <Target className="h-5 w-5 text-purple-600" />
            핵심 철학
          </h3>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            {[
              {
                title: "테스트 먼저!",
                desc: "코드보다 테스트를 먼저 만들어서 품질을 보장해요.",
              },
              {
                title: "체계적인 과정",
                desc: "감에 의존하지 않고, 정해진 절차를 따라요.",
              },
              {
                title: "단순하게",
                desc: "복잡한 것을 단순하게 만드는 것을 중요하게 생각해요.",
              },
              {
                title: "증거 기반",
                desc: '"되는 것 같아요"가 아니라 "테스트가 통과했어요"로 확인해요.',
              },
            ].map((item) => (
              <div key={item.title} className="flex items-start gap-3">
                <CheckCircle className="mt-0.5 h-5 w-5 shrink-0 text-green-600" />
                <div>
                  <p className="font-medium">{item.title}</p>
                  <p className="text-sm text-muted-foreground">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function InstallSection() {
  const platforms = [
    {
      name: "Claude Code",
      desc: "공식 마켓플레이스에서 바로 설치",
      badge: "추천",
      steps: [
        "Claude Code를 실행해요",
        "/install-plugin obra/superpowers 명령어를 입력해요",
        "자동으로 설치가 완료돼요!",
      ],
    },
    {
      name: "Cursor",
      desc: "플러그인 마켓플레이스에서 설치",
      badge: "인기",
      steps: [
        "Cursor 설정을 열어요",
        "Plugin Marketplace에서 Superpowers를 검색해요",
        "Install 버튼을 클릭해요",
      ],
    },
    {
      name: "GitHub Copilot CLI",
      desc: "커스텀 마켓플레이스로 설치",
      badge: null,
      steps: [
        "GitHub Copilot CLI를 실행해요",
        "마켓플레이스에서 Superpowers를 검색해요",
        "설치를 진행해요",
      ],
    },
    {
      name: "Codex / OpenCode",
      desc: "수동으로 instruction URL 설정",
      badge: null,
      steps: [
        "설정 파일을 열어요",
        "instruction URL에 Superpowers 주소를 입력해요",
        "재시작하면 적용돼요",
      ],
    },
    {
      name: "Gemini CLI",
      desc: "GitHub에서 직접 설치",
      badge: null,
      steps: [
        "Gemini CLI를 실행해요",
        "GitHub 레포에서 직접 설치해요",
        "설정 완료!",
      ],
    },
  ];

  return (
    <section id="install" className="mx-auto max-w-5xl px-6 py-20">
      <div className="text-center">
        <Badge variant="outline" className="mb-4">
          설치 가이드
        </Badge>
        <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
          어떻게 설치하나요?
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">
          사용하는 도구에 따라 설치 방법이 달라요. 아래에서 찾아보세요!
        </p>
      </div>

      <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {platforms.map((platform) => (
          <Card key={platform.name}>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle>{platform.name}</CardTitle>
                {platform.badge && (
                  <Badge variant="default" className="text-xs">
                    {platform.badge}
                  </Badge>
                )}
              </div>
              <CardDescription>{platform.desc}</CardDescription>
            </CardHeader>
            <CardContent>
              <ol className="space-y-2">
                {platform.steps.map((step, i) => (
                  <li key={i} className="flex items-start gap-2 text-sm">
                    <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-purple-100 text-xs font-bold text-purple-600">
                      {i + 1}
                    </span>
                    <span className="text-muted-foreground">{step}</span>
                  </li>
                ))}
              </ol>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  );
}

function FAQSection() {
  const faqs = [
    {
      q: "Superpowers를 쓰려면 프로그래밍을 알아야 하나요?",
      a: '기본적인 이해가 있으면 좋지만, 꼭 전문가일 필요는 없어요! Superpowers의 목적은 AI 에이전트가 더 잘 일하게 만드는 거라서, "이런 기능 만들어줘"라고 말하는 것만으로도 시작할 수 있어요.',
    },
    {
      q: "무료인가요?",
      a: "네! Superpowers는 MIT 라이선스로 완전 무료예요. 누구나 자유롭게 사용하고 수정할 수 있어요.",
    },
    {
      q: "어떤 AI 코딩 도구와 함께 쓸 수 있나요?",
      a: "Claude Code, Cursor, GitHub Copilot CLI, Codex, OpenCode, Gemini CLI 등 다양한 도구에서 사용할 수 있어요!",
    },
    {
      q: "TDD(테스트 주도 개발)가 뭔가요?",
      a: '코드를 짜기 전에 "이렇게 동작해야 해"라는 테스트를 먼저 만드는 방식이에요. 1) 실패하는 테스트 작성 (RED) 2) 테스트를 통과하는 코드 작성 (GREEN) 3) 코드를 깔끔하게 정리 (REFACTOR). 이 3단계를 계속 반복해요!',
    },
    {
      q: "하위 에이전트(Sub-agent)가 뭔가요?",
      a: '메인 AI가 "이 작업은 네가 해줘"라고 보내는 작은 AI 도우미예요. 각각 독립적으로 일하고, 결과를 메인 AI에게 보고해요. 마치 팀장이 팀원들에게 업무를 나눠주는 것과 같아요!',
    },
    {
      q: "Git 워크트리가 뭔가요?",
      a: "같은 프로젝트를 여러 개의 폴더에 복사해서, 각각 다른 작업을 할 수 있게 하는 Git 기능이에요. 원본 코드를 건드리지 않고 안전하게 실험할 수 있어요!",
    },
    {
      q: "스킬을 직접 만들 수 있나요?",
      a: "네! writing-skills 기능을 사용하면 자기만의 스킬을 만들 수 있어요. 자주 반복하는 작업 패턴이 있다면 스킬로 만들어서 재사용하면 효율적이에요.",
    },
    {
      q: "Superpowers를 쓰면 뭐가 좋아지나요?",
      a: "AI 에이전트가 1) 질문을 먼저 해서 정확한 결과물을 만들고 2) 테스트를 통해 품질을 보장하고 3) 체계적인 프로세스로 실수를 줄이고 4) 여러 작업을 동시에 처리해서 빠르게 개발할 수 있어요!",
    },
  ];

  return (
    <section id="faq" className="border-t bg-muted/30 px-6 py-20">
      <div className="mx-auto max-w-3xl">
        <div className="text-center">
          <Badge variant="outline" className="mb-4">
            자주 묻는 질문
          </Badge>
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
            FAQ
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">
            궁금한 점이 있으신가요? 자주 묻는 질문을 모아봤어요!
          </p>
        </div>

        <div className="mt-12">
          <Accordion>
            {faqs.map((faq, index) => (
              <AccordionItem key={index} value={`faq-${index}`}>
                <AccordionTrigger className="px-2 text-left">
                  {faq.q}
                </AccordionTrigger>
                <AccordionContent className="px-2">
                  <p className="text-muted-foreground">{faq.a}</p>
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t bg-card px-6 py-10">
      <div className="mx-auto max-w-5xl text-center">
        <div className="flex items-center justify-center gap-2 text-lg font-bold">
          <Zap className="h-5 w-5 text-purple-600" />
          Superpowers Guide
        </div>
        <p className="mt-2 text-sm text-muted-foreground">
          AI 코딩 에이전트를 위한 완벽한 개발 워크플로우
        </p>
        <Separator className="my-6" />
        <div className="flex flex-wrap items-center justify-center gap-6 text-sm text-muted-foreground">
          <a
            href="https://github.com/obra/superpowers"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1 transition hover:text-foreground"
          >
            GitHub
            <ExternalLink className="h-3 w-3" />
          </a>
          <span>MIT License</span>
          <span>Created by Jesse Vincent</span>
        </div>
        <p className="mt-6 text-xs text-muted-foreground">
          이 가이드는 obra/superpowers 레포지토리의 내용을 기반으로 초보자를 위해
          쉽게 정리한 것입니다.
        </p>
      </div>
    </footer>
  );
}

export default function Home() {
  return (
    <main className="flex-1">
      <NavBar />
      <HeroSection />
      <WhatIsSection />
      <HowItWorksSection />
      <SkillsSection />
      <WorkflowSection />
      <InstallSection />
      <FAQSection />
      <Footer />
    </main>
  );
}

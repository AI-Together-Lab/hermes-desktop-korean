// Korean labels for the Connections page: the page heading and description,
// the tab strip, the search box, filters, the app cards, their sheets and
// dialogs, plus the sidebar nav row named Connections. The app ships en/ja/zh/
// zh-hant locales only, so these strings render in English under 한국어.
// The plugin rewrites the rendered text nodes in place and restores them on
// dispose.
//
// Modelled on ko-settings-home: window-flag guard, ko-only, text nodes only
// (never innerHTML), an ownership map so restores are exact, and scoped
// MutationObservers instead of polling.

// The directory slot wraps the card grid; the page chrome (heading, tab strip,
// search) sits above it under the same page root. Both anchor the container.
const DIRECTORY = '[data-slot="connectors-directory"]'

// Chrome only the Connections page renders. Used to anchor the page container
// and to let the document-level mount observer notice the page arriving
// without ever reading the chat transcript.
const PAGE_HINT = /Connect the apps you already use|Suggested for you|Other apps|Search for apps and keywords|Add MCP server|Review all tools|Filter tools|No connections match|Connections could not load/u
const PAGE_TITLE = 'Connections'
const SUBTITLE = /^Connect the apps you already use\b/u
const SUBTITLE_KO = /^이미 쓰고 있는 앱을 연결해 보세요/u
const CHROME = new Set([PAGE_TITLE, 'Apps', '연결', '앱'])
const SECTION_ANCHORS = new Set(['Suggested for you', 'Other apps'])

// Chat transcript / message bubbles are out of bounds even when they happen
// to sit inside the page container.
const TRANSCRIPT = '[data-slot="thread"], [role="log"], [data-message-id], .aui-thread, .aui-message'
const UNTOUCHED = 'script, style, textarea, [contenteditable="true"]'

// The sidebar: only the Connections nav row is rewritten. Its label span
// carries data-tour="sidebar-nav-<id>", which no session row has; an
// interactive row is a fallback for shells without that marker. A chat session
// titled Connections is user data and stays verbatim.
const SIDEBAR_STRONG = '[data-slot="sidebar"], [data-sidebar="sidebar"], [data-tour="sessions-sidebar"]'
const SIDEBAR = `${SIDEBAR_STRONG}, nav, [role="navigation"], aside`
const NAV_ITEM = 'a, button, [role="link"], [role="button"], [role="tab"], [role="menuitem"], [data-slot="sidebar-menu-button"], [data-sidebar="menu-button"]'
const NAV_LABEL_SCOPE = '[data-tour^="sidebar-nav-"]'
const NAV_LABELS = new Map([['Connections', '연결']])

// The page search field: this plugin only ever touches its placeholder
// attribute, and only when its accessible name is the Connections search.
const SEARCH_NAME = /^(?:Search for apps and keywords|앱과 키워드 검색)(?:\.\.\.|…)?$/u
const SEARCH_PLACEHOLDER = '앱과 키워드 검색'

// key in the app's connections locale, English as rendered, Korean. Brand and
// product names (Google, Google Workspace) keep their English spelling: they
// are listed so the dictionary covers every key, and skipped when they map to
// themselves. Placeholders {0} {1} {2} stay in the app's order and are filled
// back in at a natural Korean position.
const ENTRIES = [
  ["badges.destructive", "Destructive", "삭제"],
  ["badges.off", "Off", "꺼짐"],
  ["badges.read", "Read", "읽기"],
  ["badges.write", "Write", "쓰기"],
  ["bulk.someOn", "Some on", "일부 켜짐"],
  ["bulk.turnAllOff", "Turn all off", "모두 끄기"],
  ["bulk.turnAllOn", "Turn all on", "모두 켜기"],
  ["bulk.undo", "Undo", "실행 취소"],
  ["card.add", "Add", "추가"],
  ["card.connect", "Connect", "연결"],
  ["card.connected", "Connected", "연결됨"],
  ["card.disconnect", "Disconnect", "연결 끊기"],
  ["card.manage", "Manage", "관리"],
  ["card.menu", "More options", "더보기"],
  ["card.notConnected", "Not connected", "연결 안 됨"],
  ["card.reconnect", "Reconnect", "다시 연결"],
  ["card.refreshTools", "Refresh tool list", "도구 목록 새로고침"],
  ["card.remove", "Remove", "제거"],
  ["card.rename", "Rename", "이름 변경"],
  ["card.toolsOff", "{0} tools off", "도구 {0}개 꺼짐"],
  ["card.toolsOn", "{0} tools on", "도구 {0}개 켜짐"],
  ["card.toolsSomeOn", "{0} of {1} tools on", "도구 {1}개 중 {0}개 켜짐"],
  ["card.waiting", "Waiting for sign-in", "로그인 대기 중"],
  ["categories.google.name", "Google", "Google"],
  ["categories.google.subtitle", "Gmail, Calendar, Drive and the rest of your Google account.", "Gmail, Calendar, Drive 등 Google 계정의 모든 기능."],
  ["categories.model-providers.name", "Model providers", "모델 제공자"],
  ["categories.model-providers.subtitle", "Sign in to an AI subscription and use its models in Hermes.", "AI 구독에 로그인하고 그 모델을 Hermes에서 사용해요."],
  ["categories.customers-growth.name", "Customers & growth", "고객 및 성장"],
  ["categories.customers-growth.subtitle", "Marketing, sales and support.", "마케팅, 영업, 고객 지원."],
  ["categories.data-analytics.name", "Data & analytics", "데이터 및 분석"],
  ["categories.data-analytics.subtitle", "Understand your product and your data.", "제품과 데이터를 파악해요."],
  ["categories.design-content.name", "Design & content", "디자인 및 콘텐츠"],
  ["categories.design-content.subtitle", "Create, design and publish.", "콘텐츠를 만들고 디자인하고 게시해요."],
  ["categories.engineering.name", "Engineering", "엔지니어링"],
  ["categories.engineering.subtitle", "Build, host and monitor.", "빌드하고 호스팅하고 모니터링해요."],
  ["categories.money.name", "Money", "금융"],
  ["categories.money.subtitle", "Payments, banking and investments.", "결제, 은행, 투자."],
  ["categories.reference.name", "Reference", "참고 자료"],
  ["categories.reference.subtitle", "Look things up without leaving the chat.", "대화에서 나가지 않고 정보를 찾아봐요."],
  ["categories.travel-fitness.name", "Travel & fitness", "여행 및 운동"],
  ["categories.travel-fitness.subtitle", "Plan trips and track your training.", "여행을 계획하고 운동 기록을 챙겨요."],
  ["categories.work-productivity.name", "Work & productivity", "업무 및 생산성"],
  ["categories.work-productivity.subtitle", "Docs, projects, meetings and the apps your team lives in.", "문서, 프로젝트, 회의 등 팀이 매일 쓰는 앱이에요."],
  ["disconnect.accounts", "Accounts that stop working: {0}.", "작동이 중단되는 계정: {0}."],
  ["disconnect.body", "Every agent loses access to {0}. You can connect again anytime.", "모든 에이전트가 {0}에 접근할 수 없게 돼요. 언제든 다시 연결할 수 있어요."],
  ["disconnect.cancel", "Cancel", "취소"],
  ["disconnect.chooseOne", "Remove one account instead", "대신 계정 하나만 제거하기"],
  ["disconnect.changed", "The accounts changed since you opened this. Check the list, then confirm again.", "이 창을 연 뒤 계정 정보가 바뀌었어요. 목록을 확인한 뒤 다시 확인해 주세요."],
  ["disconnect.loading", "Loading the accounts this disconnect signs out…", "연결을 해제할 계정을 불러오는 중…"],
  ["disconnect.unavailable", "Couldn’t load the {0} accounts, so nothing was disconnected.", "{0} 계정을 불러오지 못해서 아무것도 연결 해제하지 않았어요."],
  ["disconnect.confirm", "Disconnect", "연결 끊기"],
  ["disconnect.keeps", "Disconnecting deletes nothing in Hermes: chats and files that already used {0} stay until you delete them. To make sure {0} no longer lists Hermes, check the security settings of your {0} account.", "연결을 끊어도 Hermes 안의 데이터는 삭제되지 않아요. 이미 {0}로 작업한 대화와 파일은 직접 삭제할 때까지 남아 있어요. {0} 목록에서 Hermes를 없애려면 {0} 계정의 보안 설정을 확인해 보세요."],
  ["disconnect.title", "Disconnect {0}?", "{0} 연결을 끊을까요?"],
  ["errors.connectBody", "Check that you finished signing in, then try again.", "로그인을 마쳤는지 확인한 뒤 다시 시도해 보세요."],
  ["errors.connectTitle", "Could not connect {0}", "{0}에 연결하지 못했어요"],
  ["errors.dismiss", "Dismiss", "닫기"],
  ["errors.loadBody", "Your apps could not be checked. Anything loaded before is still here.", "앱을 확인하지 못했어요. 그전까지 불러온 내용은 그대로 남아 있어요."],
  ["errors.loadTitle", "Connections could not load", "연결을 불러오지 못했어요"],
  ["errors.tryAgain", "Try again", "다시 시도"],
  ["facetTooltips.destructive", "Destructive: can delete data or undo work.", "삭제: 데이터를 지우거나 되돌릴 수 없는 작업을 해요."],
  ["facetTooltips.read", "Read: can look at your data but cannot change it.", "읽기: 데이터를 볼 수만 있고 바꿀 수 없어요."],
  ["facetTooltips.write", "Write: can create and change data.", "쓰기: 데이터를 새로 만들거나 바꿀 수 있어요."],
  ["filters.activeFilters", "{0} filters", "필터 {0}개"],
  ["filters.addMcpServer", "Add MCP server", "MCP 서버 추가"],
  ["filters.all", "All", "전체"],
  ["filters.allCategories", "All categories", "모든 카테고리"],
  ["filters.apply", "Show results", "결과 보기"],
  ["filters.backToConnections", "Connections", "연결"],
  ["filters.button", "Filters", "필터"],
  ["filters.categories", "Categories", "카테고리"],
  ["filters.categoryChipLabel", "Category", "카테고리"],
  ["filters.chooseOne", "Choose one", "하나 선택"],
  ["filters.clear", "Clear all", "모두 지우기"],
  ["filters.close", "Close", "닫기"],
  ["filters.findCategory", "Find a category", "카테고리 찾기"],
  ["filters.noResultsBody", "Nothing matches these filters. Clear them to see every app.", "이 필터와 맞는 항목이 없어요. 필터를 지우면 모든 앱을 볼 수 있어요."],
  ["filters.noResultsQuery", "Nothing matches “{0}”. Try another search or clear your filters.", "“{0}”에 맞는 항목이 없어요. 다른 검색어를 입력하거나 필터를 지워 보세요."],
  ["filters.noResultsTitle", "No connections match", "맞는 연결이 없어요"],
  ["filters.resultCount", "{0} connections", "연결 {0}개"],
  ["filters.searchCategory", "Search {0}", "{0} 검색"],
  ["filters.selectedCount", "{0} selected", "{0}개 선택됨"],
  ["filters.showConnections", "Show {0} connections", "연결 {0}개 보기"],
  ["filters.status", "Status", "상태"],
  ["filters.statusAny", "All", "전체"],
  ["filters.statusChipLabel", "Status", "상태"],
  ["filters.statusConnected", "Connected", "연결됨"],
  ["filters.statusNotConnected", "Not connected", "연결 안 됨"],
  ["filters.title", "Filters", "필터"],
  ["page.appsTab", "Apps", "앱"],
  ["page.subtitle", "Connect the apps you already use. Connections follow your account; choose which agents use each one in Agent settings.", "이미 쓰고 있는 앱을 연결해 보세요. 연결은 계정을 따라가며, 각 연결을 어떤 에이전트가 쓸지는 에이전트 설정에서 골라요."],
  ["page.title", "Connections", "연결"],
  ["provider.account", "{0} account", "{0} 계정"],
  ["provider.chooseMainModel", "Choose main model", "주 모델 선택"],
  ["provider.descriptions.chatgpt", "Use the models in your ChatGPT Plus or Pro plan", "ChatGPT Plus 또는 Pro 요금제의 모델을 사용해요"],
  ["provider.disconnectBody", "This signs out every {0} account saved for this agent on this machine, and its models leave the model picker. Agents that share this agent's {0} login lose it too. You can connect again anytime.", "이 컴퓨터에서 이 에이전트에 저장된 {0} 계정을 모두 로그아웃하고, 그 모델은 모델 선택 목록에서 빠져요. 이 에이전트의 {0} 로그인을 함께 쓰는 에이전트도 로그아웃돼요. 언제든 다시 연결할 수 있어요."],
  ["provider.models", "Models", "모델"],
  ["provider.modelsBody", "{0} models are in the model picker. Pick one for any chat, or make one your main model.", "{0} 모델이 모델 선택 목록에 있어요. 아무 대화에서나 하나를 골라 쓰거나 주 모델로 정해 보세요."],
  ["removeAccount.body", "{0} will be removed from this connection. The app stays connected with your other accounts.", "이 연결에서 {0} 계정을 제거해요. 앱은 다른 계정으로 계속 연결돼 있어요."],
  ["removeAccount.cancel", "Cancel", "취소"],
  ["removeAccount.confirm", "Remove", "제거"],
  ["removeAccount.title", "Remove this account?", "이 계정을 제거할까요?"],
  ["search.clear", "Clear search", "검색어 지우기"],
  ["search.placeholder", "Search for apps and keywords", "앱과 키워드 검색"],
  ["sections.connected", "Connected", "연결됨"],
  ["sections.other", "Other apps", "다른 앱"],
  ["sections.seeAll", "See all {0}", "{0}개 모두 보기"],
  ["sections.shownAbove", "Already listed above", "위에 이미 표시됨"],
  ["sections.suggested", "Suggested for you", "추천 앱"],
  ["sheet.account", "Account", "계정"],
  ["sheet.accounts", "Accounts", "계정"],
  ["sheet.addAnAccount", "+ Add an account", "+ 계정 추가"],
  ["sheet.addAnotherAccount", "+ Add another account", "+ 다른 계정 추가"],
  ["sheet.availableLocalSubtitle", "When off, this agent stops seeing the server's tools. It stays installed and configured.", "끄면 이 에이전트가 서버 도구를 보지 못해요. 설치는 유지되고 설정도 그대로 남아 있어요."],
  ["sheet.availableLocalTitle", "Available to this agent", "이 에이전트에서 사용"],
  ["sheet.availableSubtitle", "When off, this agent stops seeing and using the app's tools. The account stays connected and other agents keep it.", "끄면 이 에이전트가 앱 도구를 보고 쓰지 못해요. 계정 연결은 유지되고 다른 에이전트는 계속 써요."],
  ["sheet.availableToAgents", "Available to this agent", "이 에이전트에서 사용"],
  ["sheet.cancelConnection", "Cancel connection", "연결 취소"],
  ["sheet.changeAfterConnect", "You can change these after you connect.", "이 설정은 연결한 뒤에 바꿀 수 있어요."],
  ["sheet.close", "Close", "닫기"],
  ["sheet.connected", "Connected", "연결됨"],
  ["sheet.connectedOn", "Connected {0}", "{0}에 연결됨"],
  ["sheet.numberedAccount", "{0} ({1})", "{0} ({1})"],
  ["sheet.disconnectFailed", "Couldn’t disconnect {0}. Check your connection and ", "{0} 연결을 끊지 못했어요. 연결 상태를 확인하고"],
  ["sheet.facetDescriptions.destructive", "Permanent deletion", "완전 삭제"],
  ["sheet.facetDescriptions.read", "View only", "보기만"],
  ["sheet.facetDescriptions.write", "Create and edit", "만들기 및 편집"],
  ["sheet.finishSignIn", "Finish signing in", "로그인 마치기"],
  ["sheet.finishSignInBody", "Approve access on the {0} page in your browser, then come back here.", "브라우저에서 열린 {0} 페이지에서 접근을 허용한 뒤 여기로 돌아오세요."],
  ["sheet.notConnected", "Not connected", "연결 안 됨"],
  ["sheet.permissionsTooltip", "{0} decides whether each tool is Read, Write, or Destructive. You choose which ones are on.", "각 도구가 읽기, 쓰기, 삭제 중 어느 것인지는 {0}에서 정해요. 켤 도구는 직접 골라요."],
  ["sheet.previewAll", "Preview all {0}", "{0}개 미리보기"],
  ["sheet.removeAccountBody", "Agents can no longer use this {0} account. Other accounts stay connected.", "에이전트가 더 이상 이 {0} 계정을 사용할 수 없어요. 다른 계정은 계속 연결돼 있어요."],
  ["sheet.removeAccountTitle", "Remove “{0}”?", "“{0}” 계정을 제거할까요?"],
  ["sheet.removeFailed", "Couldn’t remove “{0}”. Check your connection and ", "“{0}” 계정을 제거하지 못했어요. 연결 상태를 확인하고"],
  ["sheet.removedSuccess", "Removed “{0}” successfully", "“{0}” 계정을 제거했어요"],
  ["sheet.renamePlaceholder", "Account name", "계정 이름"],
  ["sheet.reopenSignIn", "Reopen sign-in page", "로그인 페이지 다시 열기"],
  ["sheet.reviewAll", "Review all {0}", "{0}개 모두 검토"],
  ["sheet.reviewTools", "Review all tools", "모든 도구 검토"],
  ["sheet.signInBody", "Opens {0} in your browser. Hermes never sees your password.", "브라우저에서 {0} 페이지를 열어요. Hermes는 비밀번호를 보지 않아요."],
  ["sheet.signInWith", "Sign in with {0}", "{0}로 로그인"],
  ["sheet.startsOff", "Starts off", "처음엔 꺼짐"],
  ["sheet.startsOn", "Starts on", "처음엔 켜짐"],
  ["sheet.toolPermissions", "Tool permissions", "도구 권한"],
  ["sheet.tools", "Tools", "도구"],
  ["sheet.toolsCount", "{0} tools", "도구 {0}개"],
  ["sheet.waiting", "Waiting for sign-in", "로그인 대기 중"],
  ["sheet.waitingFor", "Waiting for {0}…", "{0} 기다리는 중…"],
  ["subgroups.google-workspace", "Google Workspace", "Google Workspace"],
  ["subgroups.ai-subscriptions", "AI subscriptions", "AI 구독"],
  ["subgroups.ai-media-presentations", "AI, media & presentations", "AI, 미디어 및 프레젠테이션"],
  ["subgroups.automation-ai-apis", "Automation, AI & APIs", "자동화, AI 및 API"],
  ["subgroups.bi-search-warehouses", "BI, search & warehouses", "BI, 검색 및 데이터 웨어하우스"],
  ["subgroups.code-review-ci", "Code review & CI", "코드 리뷰 및 CI"],
  ["subgroups.communication", "Communication", "커뮤니케이션"],
  ["subgroups.customer-support", "Customer support", "고객 지원"],
  ["subgroups.design-whiteboards", "Design & whiteboards", "디자인 및 화이트보드"],
  ["subgroups.docs-files", "Docs & files", "문서 및 파일"],
  ["subgroups.docs-knowledge", "Docs & knowledge", "문서 및 지식"],
  ["subgroups.hiring-people", "Hiring & people", "채용 및 인사"],
  ["subgroups.hosting-databases", "Hosting & databases", "호스팅 및 데이터베이스"],
  ["subgroups.marketing-seo", "Marketing & SEO", "마케팅 및 SEO"],
  ["subgroups.meetings-scheduling", "Meetings & scheduling", "회의 및 일정"],
  ["subgroups.monitoring-incidents", "Monitoring & incidents", "모니터링 및 장애 대응"],
  ["subgroups.outdoors-fitness", "Outdoors & fitness", "아웃도어 및 운동"],
  ["subgroups.payments-commerce", "Payments & commerce", "결제 및 커머스"],
  ["subgroups.product-analytics", "Product analytics", "제품 분석"],
  ["subgroups.projects-tasks", "Projects & tasks", "프로젝트 및 작업"],
  ["subgroups.sales-crm", "Sales & CRM", "영업 및 CRM"],
  ["subgroups.spend-investing-crypto", "Spending, investing & crypto", "지출, 투자 및 암호화폐"],
  ["subgroups.travel", "Travel", "여행"],
  ["subgroups.websites-assets", "Websites & assets", "웹사이트 및 에셋"],
  ["toast.connected", "{0} is connected.", "{0} 연결됐어요."],
  ["toast.disconnected", "{0} is disconnected.", "{0} 연결이 끊겼어요."],
  ["toast.removed", "{0} was removed.", "{0} 제거됐어요."],
  ["toast.renamed", "Renamed to {0}.", "{0} 이름으로 바꿨어요."],
  ["toast.toolsOff", "{0} tools turned off.", "도구 {0}개를 껐어요."],
  ["toast.toolsOn", "{0} tools turned on.", "도구 {0}개를 켰어요."],
  ["toolFilters.all", "All", "전체"],
  ["toolFilters.apply", "Show results", "결과 보기"],
  ["toolFilters.areas", "Areas", "영역"],
  ["toolFilters.behavior", "Behavior", "동작"],
  ["toolFilters.clear", "Clear all", "모두 지우기"],
  ["toolFilters.close", "Close", "닫기"],
  ["toolFilters.status", "Status", "상태"],
  ["toolFilters.title", "Filter tools", "도구 필터"],
  ["toolFilters.uncategorised", "Uncategorised", "분류 없음"],
  ["tools.allAreas", "All areas", "모든 영역"],
  ["tools.areaChipLabel", "Area", "영역"],
  ["tools.emptyBody", "This app has not shared any tools.", "이 앱은 아직 공유한 도구가 없어요."],
  ["tools.emptyTitle", "No tools yet", "아직 도구가 없어요"],
  ["tools.errorBody", "The tool list could not be read. Try again.", "도구 목록을 읽지 못했어요. 다시 시도해 보세요."],
  ["tools.errorTitle", "Tools could not load", "도구를 불러오지 못했어요"],
  ["tools.filter", "Filters", "필터"],
  ["tools.findArea", "Find an area", "영역 찾기"],
  ["tools.loading", "Loading tools", "도구 불러오는 중"],
  ["tools.lockedByOrg", "Turned off by your organisation", "조직에서 꺼 둔 기능이에요"],
  ["tools.noResultsBody", "Nothing matches this search or these filters.", "이 검색어나 필터와 맞는 항목이 없어요."],
  ["tools.noResultsTitle", "No tools match", "맞는 도구가 없어요"],
  ["tools.off", "Off", "꺼짐"],
  ["tools.on", "On", "켜짐"],
  ["tools.pageSummary", "{0} of {1} tools on. Changes apply to every agent that uses {2}.", "도구 {1}개 중 {0}개 켜짐. {2} 도구를 쓰는 모든 에이전트에 적용돼요."],
  ["tools.pageTitle", "{0} Tools", "{0} 도구"],
  ["tools.permissionChipLabel", "Permission", "권한"],
  ["tools.searchAppTools", "Search {0} tools", "{0} 도구 검색"],
  ["tools.searchPlaceholder", "Search tools", "도구 검색"],
  ["tools.showTools", "Show {0} tools", "도구 {0}개 보기"],
  ["tools.subtitle", "Choose what {0} can do.", "{0} 도구로 할 수 있는 일을 골라요."],
  ["tools.summary", "{0} of {1} on", "{1}개 중 {0}개 켜짐"],
  ["tools.title", "All tools", "모든 도구"],
  ["tools.toolNamePrefix", "Tool name:", "도구 이름:"],
  ["tools.whatItDoes", "What it does", "하는 일"],
  ["tools.whatItDoesHint", "Choose one or more. All clears other choices.", "하나 이상 고르세요. ‘전체’를 고르면 다른 선택은 지워져요."],
]

// Catalog descriptions shown on the cards, including the ones revealed by the
// "See all" expanders. They come from the server catalog, not the app bundle,
// so they are matched as whole sentences (EXACT, trimmed), never as prefixes:
// look-alike lines such as "Read and edit spreadsheets" and "Read and edit
// bases, tables, and records" each resolve on their own. Every one of the 60
// public catalog descriptions is listed, in catalog order. The ChatGPT line is
// already covered by provider.descriptions.chatgpt above.
const APP_DESCRIPTIONS = [
  ["Use Adobe Marketing Agent through Hermes", "Hermes에서 Adobe Marketing Agent를 사용해요"],
  ["Use Ahrefs through Hermes", "Hermes에서 Ahrefs를 사용해요"],
  ["Read and edit bases, tables, and records", "베이스, 테이블, 레코드를 읽고 편집해요"],
  ["Use Amplitude through Hermes", "Hermes에서 Amplitude를 사용해요"],
  ["Find contacts and manage outreach", "연락처를 찾고 아웃리치를 관리해요"],
  ["Read and manage tasks and projects", "작업과 프로젝트를 읽고 관리해요"],
  ["Read and manage candidates, jobs, and interviews", "후보자, 채용 공고, 면접을 읽고 관리해요"],
  ["Investigate monitors, incidents, and logs", "모니터, 인시던트, 로그를 살펴봐요"],
  ["Find, read, and manage files and folders", "파일과 폴더를 찾고 읽고 관리해요"],
  ["Read bookings and manage scheduling links", "예약을 읽고 일정 링크를 관리해요"],
  ["Find, create, and edit designs", "디자인을 찾고 만들고 편집해요"],
  ["Use Cashfree Payments through Hermes", "Hermes에서 Cashfree Payments를 사용해요"],
  ["Use Circleback through Hermes", "Hermes에서 Circleback을 사용해요"],
  ["Query ClickHouse Cloud data", "ClickHouse Cloud 데이터를 조회해요"],
  ["Use Clickup through Hermes", "Hermes에서 Clickup을 사용해요"],
  ["Manage zones, DNS, Workers, and storage", "영역, DNS, Workers, 스토리지를 관리해요"],
  ["Use Coinbase Agents through Hermes", "Hermes에서 Coinbase Agents를 사용해요"],
  ["Use Coinbase Wallet through Hermes", "Hermes에서 Coinbase Wallet을 사용해요"],
  ["Search, read, and write wiki pages", "위키 페이지를 검색하고 읽고 작성해요"],
  ["Manage people, campaigns, and broadcasts", "고객, 캠페인, 브로드캐스트를 관리해요"],
  ["Investigate metrics, logs, incidents, and dashboards", "지표, 로그, 인시던트, 대시보드를 살펴봐요"],
  ["Post and moderate in a server as a bot", "봇으로 서버에 글을 올리고 모더레이션해요"],
  ["Read, search, draft, and send email", "이메일을 읽고 검색하고 초안을 쓰고 보내요"],
  ["Read your schedule and create or change events", "일정을 읽고 이벤트를 만들거나 바꿔요"],
  ["Read, write, and edit documents", "문서를 읽고 쓰고 편집해요"],
  ["Find, read, and organise files", "파일을 찾고 읽고 정리해요"],
  ["Read and edit spreadsheets", "스프레드시트를 읽고 편집해요"],
  ["Create, read, and edit presentations", "프레젠테이션을 만들고 읽고 편집해요"],
  ["Read and manage to-do lists", "할 일 목록을 읽고 관리해요"],
  ["Search meeting notes and transcripts", "회의 노트와 대화 기록을 검색해요"],
  ["Use Greptile through Hermes", "Hermes에서 Greptile을 사용해요"],
  ["Use Higgsfield through Hermes", "Hermes에서 Higgsfield를 사용해요"],
  ["Read conversations, contacts, and help articles", "대화, 연락처, 도움말 문서를 읽어요"],
  ["Search, create, and update issues", "이슈를 검색하고 만들고 업데이트해요"],
  ["Search, create, and update issues and projects", "이슈와 프로젝트를 검색하고 만들고 업데이트해요"],
  ["Use Memelord through Hermes", "Hermes에서 Memelord를 사용해요"],
  ["Run questions and read dashboards", "질문을 실행하고 대시보드를 읽어요"],
  ["Search and read product documentation", "제품 문서를 검색하고 읽어요"],
  ["Manage Postgres projects and branches, and run SQL", "Postgres 프로젝트와 브랜치를 관리하고 SQL을 실행해요"],
  ["Search, read, and edit pages and databases", "페이지와 데이터베이스를 검색하고 읽고 편집해요"],
  ["Create, send, and track documents", "문서를 만들고 보내고 추적해요"],
  ["Look up people and company records", "인물과 기업 정보를 찾아봐요"],
  ["Use Plaid through Hermes", "Hermes에서 Plaid를 사용해요"],
  ["Read and answer customer support threads", "고객 지원 스레드를 읽고 답변해요"],
  ["Query product analytics and feature flags", "제품 분석과 기능 플래그를 조회해요"],
  ["Use Pylon through Hermes", "Hermes에서 Pylon을 사용해요"],
  ["Manage projects, services, and deployments", "프로젝트, 서비스, 배포를 관리해요"],
  ["Use Ramp through Hermes", "Hermes에서 Ramp를 사용해요"],
  ["Send and manage transactional email", "트랜잭션 이메일을 보내고 관리해요"],
  ["Research keywords, domains, and competitors", "키워드, 도메인, 경쟁사를 조사해요"],
  ["Send email and manage lists and templates", "이메일을 보내고 목록과 템플릿을 관리해요"],
  ["Investigate issues, events, and releases", "이슈, 이벤트, 릴리즈를 살펴봐요"],
  ["Read and post messages, and search channels", "메시지를 읽고 올리고 채널을 검색해요"],
  ["Use Statsig through Hermes", "Hermes에서 Statsig을 사용해요"],
  ["Read and manage customers, products, and payments", "고객, 제품, 결제를 읽고 관리해요"],
  ["Manage projects, databases, and functions", "프로젝트, 데이터베이스, 함수를 관리해요"],
  ["Use Todoist through Hermes", "Hermes에서 Todoist를 사용해요"],
  ["Manage SQLite databases and groups", "SQLite 데이터베이스와 그룹을 관리해요"],
  ["Manage projects and deployments, and read logs", "프로젝트와 배포를 관리하고 로그를 읽어요"],
  ["Use Wispr Flow through Hermes", "Hermes에서 Wispr Flow를 사용해요"],
]

// Exposed for the coverage test: one Korean string per bundle key, plus the
// catalog descriptions.
export const STRINGS = Object.fromEntries(ENTRIES.map(([key, , korean]) => [key, korean]))
export const CATALOG = Object.fromEntries(APP_DESCRIPTIONS)

const EXACT = new Map()
const TEMPLATES = []

function escapeRegExp(text) {
  return text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
}

// "{0} tools on" -> /^(.+?) tools on$/ whose first group is filled in as
// "도구 {0}개 켜짐". The captured text is app data (a name, a count): it stays
// verbatim and is only moved to its Korean slot.
function addTemplate(english, korean) {
  const parts = english.split(/\{(\d+)\}/)
  let source = '^'
  const order = []
  for (let i = 0; i < parts.length; i += 1) {
    if (i % 2 === 0) {
      source += escapeRegExp(parts[i])
    } else {
      source += '(.+?)'
      order.push(Number(parts[i]))
    }
  }
  source += '$'
  TEMPLATES.push({ order, pattern: new RegExp(source, 'su'), korean, length: english.length })
}

function addPair(english, korean) {
  const from = english.trim()
  const to = korean.trim()
  if (!from || !to || from === to) return
  if (/\{\d+\}/.test(from)) addTemplate(from, to)
  else if (!EXACT.has(from)) EXACT.set(from, to)
}

for (const [, english, korean] of ENTRIES) addPair(english, korean)
for (const [english, korean] of APP_DESCRIPTIONS) addPair(english, korean)

// Most specific first: "{0} of {1} tools on" has to win over "{0} of {1} on",
// and long literals over short ones that start the same way.
TEMPLATES.sort((a, b) => (b.order.length - a.order.length) || (b.length - a.length))

function koreanFor(text) {
  const exact = EXACT.get(text)
  if (exact) return exact
  for (const template of TEMPLATES) {
    const match = template.pattern.exec(text)
    if (!match) continue
    return template.korean.replace(/\{(\d+)\}/g, (placeholder, index) => {
      const position = template.order.indexOf(Number(index))
      return position === -1 ? placeholder : match[position + 1]
    })
  }
  return null
}

// Keep the node's surrounding whitespace exactly as the app laid it out.
function translateData(data, lookup) {
  const core = data.trim()
  if (!core) return null
  const korean = lookup(core)
  if (!korean || korean === core) return null
  const start = data.indexOf(core)
  return data.slice(0, start) + korean + data.slice(start + core.length)
}

function inTranscript(el) {
  return !!el && !!el.closest(TRANSCRIPT)
}

function accessibleName(el) {
  return el.getAttribute('aria-label') || el.getAttribute('placeholder') ||
    el.getAttribute('title') || ''
}

export default {
  id: 'ko-connections',
  name: '연결 (한국어)',
  description: '한국어에서 연결 페이지의 제목, 검색, 필터, 앱 카드, 대화상자와 사이드바 연결 라벨을 번역합니다.',
  defaultEnabled: true,
  register(ctx) {
    const { body, documentElement } = document
    const flags = new URLSearchParams(window.location.search)
    // Mirror the app's main-window flags; never traverse other documents.
    if (!body || window.top !== window ||
        ['secondary', 'hud', 'browser', 'peer', 'watch'].includes(flags.get('win')) ||
        flags.get('peer') === '1' || flags.get('watch') === '1') return

    const isKorean = () => /^ko(?:-|$)/i.test(documentElement.lang)

    let container = null
    let sidebar = null
    let owned = new Map()
    let field = null
    let fieldSaved = null
    let active = false

    function findText(scope, test, skip) {
      const walker = document.createTreeWalker(scope, 4 /* NodeFilter.SHOW_TEXT */)
      for (let node = walker.nextNode(); node; node = walker.nextNode()) {
        const core = node.data.trim()
        if (!core || !test(core)) continue
        const el = node.parentElement
        if (!el || (skip && skip(el))) continue
        return node
      }
      return null
    }

    function inSidebar(el) {
      return !!el && !!el.closest(SIDEBAR)
    }

    // The list itself: the directory slot, or a section header that only the
    // Connections list renders.
    function hasContent(el) {
      if (el.matches(DIRECTORY) || el.querySelector(DIRECTORY)) return true
      return !!findText(el, core => SECTION_ANCHORS.has(core), el => inTranscript(el) || inSidebar(el))
    }

    // Page chrome: the heading, its description, or the tab strip. The Korean
    // forms count too, so a re-locate after our own rewrite still stops at the
    // page root instead of climbing into the shell.
    function hasChrome(el) {
      return !!findText(el, core => CHROME.has(core) || SUBTITLE.test(core) || SUBTITLE_KO.test(core),
        el => inTranscript(el) || inSidebar(el))
    }

    function locate() {
      // 1) The heading ("Connections") is chrome only this page renders, and
      //    the sidebar lookup skips its own nav row. Climb to the first wrapper
      //    that holds the list; one screen's worth of elements at most.
      const chrome = findText(body, core => core === PAGE_TITLE || SUBTITLE.test(core),
        el => inTranscript(el) || inSidebar(el))
      if (chrome) {
        for (let node = chrome.parentElement, depth = 0; node && node !== body && node !== documentElement && depth < 12;
          depth += 1, node = node.parentElement) {
          if (node.querySelectorAll('*').length > 4000) break
          if (hasContent(node)) return node
        }
      }

      // 2) Headerless layouts (a drill-down hides the title): climb from the
      //    directory to the outermost wrapper that still looks like the page,
      //    i.e. the one that also holds the heading or the tab strip.
      const directory = body.querySelector(DIRECTORY)
      if (directory && !inTranscript(directory)) {
        let page = directory
        for (let node = directory.parentElement, depth = 0; node && node !== body && node !== documentElement && depth < 12;
          depth += 1, node = node.parentElement) {
          if (node.querySelectorAll('*').length > 4000) break
          page = node
          if (hasChrome(node)) break
        }
        return page
      }
      return null
    }

    // Does this element hold the nav row whose label is the nav word?
    function carriesNav(el) {
      const marked = el.querySelectorAll(NAV_LABEL_SCOPE)
      if (marked.length) {
        for (const span of marked) if (NAV_LABELS.has(span.textContent.trim())) return true
        return false
      }
      return !!findText(el, core => NAV_LABELS.has(core), parent => {
        if (inTranscript(parent)) return true
        const item = parent.closest(NAV_ITEM)
        return !item || !el.contains(item)
      })
    }

    function findSidebar() {
      const marked = body.querySelector(SIDEBAR_STRONG)
      if (marked && !inTranscript(marked)) return marked
      // Unmarked shell: the nearest nav/aside that actually carries the row.
      for (const el of body.querySelectorAll(SIDEBAR)) {
        if (inTranscript(el)) continue
        if (carriesNav(el)) return el
      }
      return null
    }

    // Restore every edit this plugin still owns, except the ones `next` keeps
    // verbatim. A node the app has since rewritten is dropped, not clobbered.
    function restore(next) {
      for (const [node, edit] of owned) {
        const kept = next?.get(node)
        if (kept && kept.english === edit.english && node.data === edit.korean) continue
        if (node.data === edit.korean) node.data = edit.english
      }
      owned = next ?? new Map()
    }

    // Only the Connections search input, identified by its accessible name.
    function searchField(scope) {
      const roots = scope ? [scope, document] : [document]
      for (const root of roots) {
        for (const el of root.querySelectorAll('input')) {
          if (inTranscript(el)) continue
          if (SEARCH_NAME.test(accessibleName(el).trim())) return el
        }
      }
      return null
    }

    function restoreField() {
      if (!field) return
      const saved = fieldSaved
      const target = field
      field = null
      fieldSaved = null
      // The app may have written its own placeholder since; leave that alone.
      if (target.getAttribute('placeholder') !== SEARCH_PLACEHOLDER) return
      if (saved?.had) target.setAttribute('placeholder', saved.value)
      else target.removeAttribute('placeholder')
    }

    function visit(node, next, lookup) {
      const held = owned.get(node)
      if (held) {
        if (node.data === held.korean) {
          next.set(node, held)
          return
        }
        owned.delete(node)
      }
      const korean = translateData(node.data, lookup)
      if (korean) next.set(node, { english: node.data, korean })
    }

    function collect(scope, next) {
      const walker = document.createTreeWalker(scope, 4 /* NodeFilter.SHOW_TEXT */)
      for (let node = walker.nextNode(); node; node = walker.nextNode()) {
        const el = node.parentElement
        if (!el || inTranscript(el) || el.closest(UNTOUCHED)) continue
        // The sidebar is app chrome, handled by its own narrow rule below; a
        // headerless page whose container widened to the shell must not pull
        // its session titles into this dictionary.
        if (el.closest(SIDEBAR)) continue
        visit(node, next, koreanFor)
      }
    }

    function collectNav(scope, next) {
      const navLookup = core => NAV_LABELS.get(core) ?? null
      // The marked label spans: the app's own nav rows, nothing else.
      const marked = scope.querySelectorAll(NAV_LABEL_SCOPE)
      if (marked.length) {
        for (const span of marked) {
          const walker = document.createTreeWalker(span, 4 /* NodeFilter.SHOW_TEXT */)
          for (let node = walker.nextNode(); node; node = walker.nextNode()) {
            if (inTranscript(node.parentElement)) continue
            visit(node, next, navLookup)
          }
        }
        return
      }
      const walker = document.createTreeWalker(scope, 4 /* NodeFilter.SHOW_TEXT */)
      for (let node = walker.nextNode(); node; node = walker.nextNode()) {
        const el = node.parentElement
        if (!el || inTranscript(el)) continue
        if (!NAV_LABELS.has(node.data.trim())) continue
        // Fallback for unmarked shells: an interactive row only.
        if (!el.closest(NAV_ITEM)) continue
        visit(node, next, navLookup)
      }
    }

    function translate() {
      const next = new Map()
      if (container) collect(container, next)
      if (sidebar) collectNav(sidebar, next)
      restore(next)
      for (const [node, edit] of next) {
        if (node.data === edit.english) node.data = edit.korean
      }

      const input = (field && field.isConnected) ? field : searchField(container)
      if (input !== field) {
        restoreField()
        field = input
        fieldSaved = input ? { had: input.hasAttribute('placeholder'), value: input.getAttribute('placeholder') ?? '' } : null
      }
      if (field) field.setAttribute('placeholder', SEARCH_PLACEHOLDER)

      // Our own writes are not re-entered, including restorations.
      changes.takeRecords()
      navChanges.takeRecords()
    }

    function sync() {
      if (!isKorean()) return
      const page = container && container.isConnected ? container : locate()
      const side = sidebar && sidebar.isConnected ? sidebar : findSidebar()
      if (page !== container || side !== sidebar) {
        changes.disconnect()
        navChanges.disconnect()
        restore()
        container = page
        sidebar = side
        if (container) {
          // Narrow scope: page subtree only, never the document or transcript.
          changes.observe(container, { childList: true, subtree: true, characterData: true })
        }
        if (sidebar) {
          navChanges.observe(sidebar, { childList: true, subtree: true, characterData: true })
        }
      }
      if (!container && !sidebar) return
      translate()
    }

    const changes = new MutationObserver(() => sync())
    // The sidebar is app chrome and stays mounted on every page: watch its
    // subtree so a re-render puts the label back.
    const navChanges = new MutationObserver(() => sync())

    // Mount/unmount only: look for the page appearing, or for its container
    // being replaced. No characterData here, so chat streaming stays silent.
    const mounts = new MutationObserver(records => {
      if (!isKorean()) return
      if (container && !container.isConnected) {
        sync()
        return
      }
      if (sidebar && !sidebar.isConnected) {
        sync()
        return
      }
      for (const record of records) {
        for (const node of record.addedNodes) {
          if (node.nodeType !== 1) continue
          if (!sidebar && (node.matches(SIDEBAR) || node.querySelector(SIDEBAR))) {
            sync()
            return
          }
          if (!container) {
            if (node.matches(DIRECTORY) || node.querySelector(DIRECTORY)) {
              sync()
              return
            }
            const text = node.textContent
            if (text && text.length < 20000 && PAGE_HINT.test(text)) {
              sync()
              return
            }
            continue
          }
          // A subtree that could hold a heading re-entered the page.
          if (node.matches?.('h1,h2,h3,h4,h5,[role="heading"]') ||
              node.querySelector?.('h1,h2,h3,h4,h5,[role="heading"]')) {
            if (PAGE_HINT.test(node.textContent ?? '')) {
              sync()
              return
            }
          }
        }
      }
    })

    function stop() {
      if (!active) return
      active = false
      mounts.disconnect()
      changes.disconnect()
      navChanges.disconnect()
      for (const [node, edit] of owned) if (node.data === edit.korean) node.data = edit.english
      owned = new Map()
      restoreField()
      container = null
      sidebar = null
    }

    function start() {
      if (active) return
      active = true
      mounts.observe(body, { childList: true, subtree: true })
      sync()
    }

    function syncLocale() {
      if (isKorean()) start()
      else stop()
    }

    const locale = new MutationObserver(syncLocale)
    ctx.onDispose(() => {
      locale.disconnect()
      stop()
    })
    locale.observe(documentElement, { attributes: true, attributeFilter: ['lang'] })
    syncLocale()
  }
}

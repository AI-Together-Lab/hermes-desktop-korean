// Korean copy for the agent Voice settings page (에이전트 > <agent> > Voice) and
// its agent-settings nav entries (Voice conversation / Speech to text / Text
// to speech), plus the voice-mode bar that renders outside that page: the
// floating voice bar status line and its speech-failure slot, the composer's
// voice controls and the sr-only live region. Every English key below was
// harvested from the installed desktop bundle's inline locale tables:
//   * onboarding-YRAubXpH.js: agentSettings (voiceGroups.*, voiceAdvancedDescription,
//     stt*, voiceModeDescription, descriptions.voice) and voiceKinds ({ready,
//     notReady, needs*, call*, autoOption, chatOption, howToUse...});
//   * browser-transport-*.js: settings.subpages.voice*, settings.sections.voice/
//     advanced, settings.config.voiceShortcutHint*/desktopReadAloud*,
//     settings.toolsets.needs*/nous*, skills.needsKeys, composer.voice*, and the
//     fieldLabels/fieldDescriptions entries for voice.*, stt.*, tts.*;
//   * browser-transport-*.js notifications.voice (speechFailed, speechKeyRejected,
//     speechProviderUnknown, speechUnavailable, liveUnavailable, sayStopToEnd) and
//     composer (hermesListening/Talking, announceListening/Talking, hermesMuted,
//     hermesWorking, stopAnnouncement, voiceConversationEnded, dictation*,
//     Listening/Speaking/Thinking/Transcribing/Muted, voiceSettings, End, Stop) —
//     these are matched only inside VOICE_BAR containers (voice bar, composer
//     conversation controls, live region), never page-wide;
//   * hidden-agent-copy-*.js: agentSettings.voice ('Voice' page title).
// The plugin rewrites whole trimmed text nodes in place and restores the exact
// originals on dispose or when the locale leaves Korean.
//
// Modelled on ko-app-misc / ko-sidebar-nav: window-flag guard, ko-only,
// ownership-first translation (re-applied if the app reverts to English),
// scoped MutationObserver + 1500 ms self-healing sweep. Translation is scoped
// to the Voice page container, the portaled Select option lists of that page,
// the breadcrumb's trailing 'Voice', and the agent-settings nav rows; chat
// transcripts, session titles, dialogs, code and editable values are never
// touched, and unknown text (model names, vendor names, numbers) stays as is.


export const PAGE_LABELS = Object.freeze({
  "Add API key": "API 키 추가",
  "Advanced": "고급",
  "Ask for a few short, speakable sentences (no tables or code blocks) when the reply will be read aloud. Turn off to treat dictation like typed input.": "답변을 소리 내어 읽을 때 짧고 말하기 쉬운 문장 몇 개로 답하도록 요청해요(표나 코드 블록 없이). 끄면 받아쓴 내용을 입력한 메시지처럼 다뤄요.",
  "Audio sample rate in Hz. Higher = better quality, larger files.": "오디오 샘플레이트(Hz). 높을수록 품질이 좋아지고 파일이 커져요.",
  "Auto (best live voice with a key)": "자동(키가 있는 최적의 실시간 음성)",
  "Auto: live when ready": "자동: 준비되면 실시간",
  "Automatic (speech-to-text is off)": "자동(음성 인식 꺼짐)",
  "Automatic: nothing ready": "자동: 준비된 항목 없음",
  "Automatically speak assistant responses.": "어시스턴트 응답을 자동으로 소리 내어 읽어요.",
  "Call Type": "통화 유형",
  "Call Voice Providers Directly": "음성 제공자 직접 호출",
  "Calls use Voice Chat (not live)": "통화에 보이스 채팅(실시간 아님) 사용",
  "Conversation": "대화",
  "Could not change the voice chat engine": "음성 채팅 엔진을 바꾸지 못했어요",
  "DeepInfra STT Model": "DeepInfra STT 모델",
  "DeepInfra TTS Model": "DeepInfra TTS 모델",
  "DeepInfra Voice": "DeepInfra 음성",
  "Echo Transcripts": "인식 텍스트 그대로 보내기",
  "Edge Voice": "Edge 음성",
  "ElevenLabs Language": "ElevenLabs 언어",
  "ElevenLabs Model": "ElevenLabs 모델",
  "ElevenLabs Realtime (full-duplex, delegates to Hermes)": "ElevenLabs Realtime(양방향, Hermes에 위임)",
  "ElevenLabs Realtime Model": "ElevenLabs Realtime 모델",
  "ElevenLabs Realtime Persona": "ElevenLabs Realtime 페르소나",
  "ElevenLabs Realtime Voice": "ElevenLabs Realtime 음성",
  "ElevenLabs Realtime model: Mini is the fastest and cheapest, Max reasons before it answers.": "ElevenLabs Realtime 모델: Mini가 가장 빠르고 저렴하며, Max는 답하기 전에 추론해요.",
  "ElevenLabs Realtime: add an ElevenLabs API key": "ElevenLabs Realtime: ElevenLabs API 키를 추가하세요",
  "ElevenLabs STT Model": "ElevenLabs STT 모델",
  "ElevenLabs Voice": "ElevenLabs 음성",
  "Enable local or provider-backed speech transcription.": "로컬 또는 제공자 기반 음성 인식을 사용해요.",
  "Extra sentences for the ElevenLabs voice persona (tone, pace, language). Hermes keeps its own system prompt.": "ElevenLabs 음성 페르소나에 추가할 문장(어조, 속도, 언어). Hermes는 자체 시스템 프롬프트를 유지해요.",
  "Extra sentences for the Gemini Live voice persona (tone, pace, language). Hermes keeps its own system prompt.": "Gemini Live 음성 페르소나에 추가할 문장(어조, 속도, 언어). Hermes는 자체 시스템 프롬프트를 유지해요.",
  "Extra sentences for the Grok Voice persona (tone, pace, language). Hermes keeps its own system prompt.": "Grok Voice 페르소나에 추가할 문장(어조, 속도, 언어). Hermes는 자체 시스템 프롬프트를 유지해요.",
  "Extra sentences for the live voice persona (tone, pace, language). Hermes keeps its own system prompt.": "실시간 음성 페르소나에 추가할 문장(어조, 속도, 언어). Hermes는 자체 시스템 프롬프트를 유지해요.",
  "GPT-Live (full-duplex, delegates to Hermes)": "GPT-Live(양방향, Hermes에 위임)",
  "GPT-Live Model": "GPT-Live 모델",
  "GPT-Live Persona": "GPT-Live 페르소나",
  "GPT-Live Voice": "GPT-Live 음성",
  "GPT-Live runs on your Nous account (paid access), your ChatGPT sign-in or an OpenAI key; the other live voices run on your own xAI, Google or ElevenLabs account. Speech-to-text + Hermes voice works with Nous.": "GPT-Live는 Nous 계정(유료 액세스), 내 ChatGPT 로그인 또는 OpenAI 키로 실행돼요. 다른 실시간 음성은 내 xAI, Google, ElevenLabs 계정으로 실행돼요. 음성 인식 + Hermes 음성은 Nous와 함께 동작해요.",
  "GPT-Live: sign in to Nous or ChatGPT, or add an OpenAI API key": "GPT-Live: Nous 또는 ChatGPT로 로그인하거나 OpenAI API 키를 추가하세요",
  "Gemini Live (full-duplex, delegates to Hermes)": "Gemini Live(양방향, Hermes에 위임)",
  "Gemini Live Google Search": "Gemini Live Google 검색",
  "Gemini Live Model": "Gemini Live 모델",
  "Gemini Live Persona": "Gemini Live 페르소나",
  "Gemini Live Turn Detection": "Gemini Live 발화 감지",
  "Gemini Live Voice": "Gemini Live 음성",
  "Gemini Live native-audio model used for full-duplex voice chat.": "양방향 음성 채팅에 사용하는 Gemini Live 네이티브 오디오 모델.",
  "Gemini Live: add a Gemini API key": "Gemini Live: Gemini API 키를 추가하세요",
  "Gemini STT Model": "Gemini STT 모델",
  "Gemini TTS Model": "Gemini TTS 모델",
  "Gemini Transcription Mode": "Gemini 인식 모드",
  "Gemini Voice": "Gemini 음성",
  "Greet on Connect": "연결 시 인사",
  "Grok Voice (full-duplex, delegates to Hermes)": "Grok Voice(양방향, Hermes에 위임)",
  "Grok Voice Model": "Grok Voice 모델",
  "Grok Voice Persona": "Grok Voice 페르소나",
  "Grok Voice Voice": "Grok Voice 음성",
  "Grok Voice: sign in or add an xAI API key": "Grok Voice: 로그인하거나 xAI API 키를 추가하세요",
  "Groq STT Model": "Groq STT 모델",
  "How Hermes should talk with you in every voice conversation, in your own words (language, detail, pronunciation). Sent with each spoken turn and added to the persona of every live voice; typed messages never see them.": "모든 음성 대화에서 Hermes가 나와 어떻게 이야기해야 하는지 내 말로 적어요(언어, 상세함, 발음). 말할 때마다 함께 전송되고 모든 실시간 음성의 페르소나에 추가돼요. 입력한 메시지는 이 지침을 보지 않아요.",
  "How this agent listens and talks back.": "이 에이전트가 듣고 말하는 방식이에요.",
  "Included with a Nous subscription \u2014 sign in with your Nous account to activate.": "Nous 구독에 포함되어 있어요 — 활성화하려면 Nous 계정으로 로그인하세요.",
  "KittenTTS Model": "KittenTTS 모델",
  "KittenTTS Voice": "KittenTTS 음성",
  "Latency vs. quality trade-off. 0 = best quality, 2 = lowest latency.": "지연 시간과 품질의 균형. 0 = 최고 품질, 2 = 최저 지연.",
  "Let Gemini Live answer current questions with its own Google Search instead of asking Hermes.": "Gemini Live가 Hermes에게 묻지 않고 자체 Google 검색으로 최신 질문에 답하게 해요.",
  "Let an LLM insert expressive audio tags ([laughing], [sighs]) into the script before synthesis.": "합성 전에 LLM이 대본에 표현력 있는 오디오 태그([laughing], [sighs])를 넣게 해요.",
  "Listening": "듣기",
  "Live Transcription": "실시간 인식",
  "Live voice needs a Nous account with paid access, a ChatGPT sign-in, or an OpenAI, xAI or Gemini key": "실시간 음성에는 유료 액세스가 있는 Nous 계정, ChatGPT 로그인, 또는 OpenAI·xAI·Gemini 키가 필요해요",
  "Live voices run on your subscription sign-in, your own API key or (GPT-Live) your Nous account. Under Auto your own sign-in goes first, then your API key, then Nous credits, each used when the one before can't take the call.": "실시간 음성은 구독 로그인, 내 API 키, 또는 (GPT-Live는) Nous 계정으로 실행돼요. 자동에서는 내 로그인이 먼저이고, 그다음 API 키, 그다음 Nous 크레딧 순이며, 앞의 것이 통화를 받지 못하면 다음 것이 사용돼요.",
  "Local Transcription Model": "로컬 인식 모델",
  "Local inference device for NeuTTS.": "NeuTTS의 로컬 추론 기기.",
  "MP3 bitrate in bps. Only applies when codec is mp3.": "MP3 비트레이트(bps). 코덱이 mp3일 때만 적용돼요.",
  "Max Recording Length": "최대 녹음 길이",
  "MiniMax TTS Model": "MiniMax TTS 모델",
  "MiniMax Voice": "MiniMax 음성",
  "Mistral STT Model": "Mistral STT 모델",
  "Mistral TTS Model": "Mistral TTS 모델",
  "Mistral Voice": "Mistral 음성",
  "NOT SET UP": "미설정",
  "Needs keys": "키 필요",
  "Needs sign-in": "로그인 필요",
  "NeuTTS Device": "NeuTTS 기기",
  "NeuTTS Model": "NeuTTS 모델",
  "Next call: not available with this choice. Sign in, or pick another option above.": "다음 통화: 이 선택으로는 사용할 수 없어요. 로그인하거나 위에서 다른 옵션을 고르세요.",
  "Next call: not available yet.": "다음 통화: 아직 사용할 수 없어요.",
  "Next call: your Nous credits (billed per second)": "다음 통화: 내 Nous 크레딧(초당 과금)",
  "No live voice is set up yet. To make calls live, sign in to a Nous account with paid access (GPT-Live runs on it), or get one of the engines below ready.": "아직 설정된 실시간 음성이 없어요. 실시간 통화를 하려면 유료 액세스가 있는 Nous 계정으로 로그인하거나(GPT-Live가 이 계정으로 실행돼요), 아래 엔진 중 하나를 준비하세요.",
  "No speech-to-text provider can run for this agent yet. Voice input fails until one is set up: Local Whisper below, or pick another provider.": "아직 이 에이전트에서 실행할 수 있는 음성 인식 제공자가 없어요. Local Whisper를 설정하거나 다른 제공자를 고르기 전까지는 음성 입력이 되지 않아요.",
  "Not in your plan": "요금제에 미포함",
  "Not set up": "미설정",
  "Nous credits only": "Nous 크레딧만",
  "Nous credits: available (paid Nous account)": "Nous 크레딧: 사용 가능(유료 Nous 계정)",
  "Nous credits: not available (needs a paid Nous account)": "Nous 크레딧: 사용 불가(유료 Nous 계정 필요)",
  "Nous credits: your Nous login refreshes when a call starts": "Nous 크레딧: 통화가 시작되면 Nous 로그인이 갱신돼요",
  "OpenAI Live Transcription Model": "OpenAI 실시간 인식 모델",
  "OpenAI STT Model": "OpenAI STT 모델",
  "OpenAI TTS Model": "OpenAI TTS 모델",
  "OpenAI Voice": "OpenAI 음성",
  "OpenAI live voice model. Leave empty to use gpt-live-1.2 on Nous credits and gpt-live-1.1 on an OpenAI API key; a ChatGPT sign-in always uses its own model. gpt-live-1 is deprecated.": "OpenAI 실시간 음성 모델. 비워 두면 Nous 크레딧에서는 gpt-live-1.2, OpenAI API 키에서는 gpt-live-1.1을 사용해요. ChatGPT 로그인은 항상 자체 모델을 사용해요. gpt-live-1은 더 이상 권장되지 않아요.",
  "Optional ISO-639-3 language code. Blank lets ElevenLabs auto-detect.": "선택 사항인 ISO-639-3 언어 코드. 비워 두면 ElevenLabs가 자동으로 감지해요.",
  "Or use an API key instead:": "또는 API 키를 대신 사용하세요:",
  "Piper Voice": "Piper 음성",
  "Playback speed. 0.7 = slower, 1.0 = normal, 1.5 = faster.": "재생 속도. 0.7 = 느리게, 1.0 = 보통, 1.5 = 빠르게.",
  "Post the raw \ud83c\udf99\ufe0f transcript of voice messages back to the chat.": "음성 메시지의 원본 🎙️ 인식 텍스트를 대화로 다시 보내요.",
  "READY": "준비됨",
  "Read Responses Aloud": "답변 소리 내어 읽기",
  "Read replies aloud in this app": "이 앱에서 답변 소리 내어 읽기",
  "Ready": "준비됨",
  "Ready: signed in to Nous": "준비됨: Nous 로그인됨",
  "Recording, transcription, and provider options": "녹음, 음성 인식, 제공자 옵션",
  "Set the voice recording shortcut in Settings \u2192 Keyboard Shortcuts (\"Start / stop voice conversation\"). The voice.record_key config value only applies to the CLI and TUI.": "음성 녹음 단축키는 설정 → 키보드 단축키에서 설정하세요(\"음성 대화 시작/중지\"). voice.record_key 설정값은 CLI와 TUI에만 적용돼요.",
  "Setup required": "설정 필요",
  "Short Spoken Replies": "짧은 음성 답변",
  "Show text while you speak (OpenAI, xAI, ElevenLabs). Falls back to the recording on any failure.": "말하는 동안 텍스트를 보여 줘요(OpenAI, xAI, ElevenLabs). 실패하면 녹음으로 대체해요.",
  "Sign in": "로그인",
  "Speak each finished reply in Desktop. Same switch as the composer button; it applies to every open window, and turning it off stops a reply mid-sentence. \"Read Responses Aloud\" below is for messaging and the CLI.": "데스크톱 앱에서 끝난 답변마다 소리 내어 읽어요. 작성창의 버튼과 같은 스위치로, 열려 있는 모든 창에 적용되고, 끄면 읽고 있던 문장이 중간에 멈춰요. 아래의 \"답변 소리 내어 읽기\"는 메시징과 CLI용이에요.",
  "Speaker Diarization": "화자 구분",
  "Speaking": "말하기",
  "Speech To Text": "음성 인식",
  "Speech to text": "음성 인식",
  "Speech-To-Text Provider": "음성 인식 제공자",
  "Speech-to-text + Hermes voice": "음성 인식 + Hermes 음성",
  "Spoken Language": "말하는 언어",
  "Spoken language code (e.g. en, pt-BR) or \"auto\" for auto-detection.": "말하는 언어 코드(예: en, pt-BR) 또는 자동 감지용 \"auto\".",
  "Subscription first, then API key": "구독 우선, 다음 API 키",
  "Subscription first, then API key, then Nous": "구독 우선, 다음 API 키, 다음 Nous",
  "Subscription only": "구독만",
  "Tag Audio Events": "오디오 이벤트 태그",
  "Text to speech": "음성 합성",
  "Text-To-Speech Provider": "음성 합성 제공자",
  "The call button starts Voice Chat (not live).": "통화 버튼을 누르면 보이스 채팅(실시간 아님)으로 통화해요.",
  "The language you speak, sent to every transcription provider as a hint (en, es, \u2026). Leave blank to let the provider auto-detect.": "내가 말하는 언어. 모든 음성 인식 제공자에게 힌트로 전송돼요(en, es, …). 비워 두면 제공자가 자동으로 감지해요.",
  "The live voice says a short hello (\"Hey, what can I do?\") as soon as a call connects.": "실시간 음성은 통화가 연결되자마자 짧게 인사해요(\"안녕하세요, 무엇을 도와드릴까요?\").",
  "Transcription Language": "인식 언어",
  "View plans": "요금제 보기",
  "Voice": "음성",
  "Voice Chat (not live)": "보이스 채팅(실시간 아님)",
  "Voice Instructions": "음성 지침",
  "Voice activity detection sensitivity for Gemini Live turns.": "Gemini Live 발화에 대한 음성 활동 감지 민감도.",
  "Voice chat engine": "음성 채팅 엔진",
  "Voice conversation": "음성 대화",
  "Voice conversation ended": "음성 대화가 끝났어요",
  "Voice dictation": "음성 받아쓰기",
  "Voice for ElevenLabs Realtime mode (an ElevenLabs Realtime voice name).": "ElevenLabs Realtime 모드의 음성(ElevenLabs Realtime 음성 이름).",
  "Voice for GPT-Live mode. Custom voice IDs are accepted.": "GPT-Live 모드의 음성. 사용자 지정 음성 ID도 사용할 수 있어요.",
  "Voice for Gemini Live mode.": "Gemini Live 모드의 음성.",
  "Voice for Grok Voice mode.": "Grok Voice 모드의 음성.",
  "Voice options": "음성 옵션",
  "Voice recording shortcut": "음성 녹음 단축키",
  "Voice settings": "음성 설정",
  "When this app is connected to a remote Hermes backend, it calls the speech-to-text and text-to-speech providers itself with that backend's settings and key, instead of passing audio through the backend. Off relays all audio through the backend.": "이 앱이 원격 Hermes 백엔드에 연결되어 있으면 오디오를 백엔드로 보내는 대신, 그 백엔드의 설정과 키로 음성 인식·음성 합성 제공자를 앱이 직접 호출해요. 끄면 모든 오디오가 백엔드를 거쳐요.",
  "Your Nous plan doesn\u2019t include speech-to-text. Change your plan, or pick another provider.": "Nous 요금제에는 음성 인식이 포함되어 있지 않아요. 요금제를 바꾸거나 다른 제공자를 고르세요.",
  "speech-to-text": "음성 인식",
  "xAI (Grok) Voice": "xAI (Grok) 음성",
  "xAI Auto Speech Tags": "xAI 자동 음성 태그",
  "xAI Bit Rate": "xAI 비트레이트",
  "xAI Language": "xAI 언어",
  "xAI Playback Speed": "xAI 재생 속도",
  "xAI STT Model": "xAI STT 모델",
  "xAI Sample Rate": "xAI 샘플레이트",
  "xAI Streaming Latency Optimization": "xAI 스트리밍 지연 최적화",
  "xAI realtime voice model used for full-duplex voice chat.": "양방향 음성 채팅에 사용하는 xAI 실시간 음성 모델.",
  "xAI voice ID (e.g. eve) or a custom voice ID.": "xAI 음성 ID(예: eve) 또는 사용자 지정 음성 ID.",
})

export const GLOBAL_LABELS = Object.freeze({
  "Add API key": "API 키 추가",
  "Auto: live when ready": "자동: 준비되면 실시간",
  "Automatic (speech-to-text is off)": "자동(음성 인식 꺼짐)",
  "Automatic: nothing ready": "자동: 준비된 항목 없음",
  "Needs keys": "키 필요",
  "Needs sign-in": "로그인 필요",
  "Next call: not available with this choice. Sign in, or pick another option above.": "다음 통화: 이 선택으로는 사용할 수 없어요. 로그인하거나 위에서 다른 옵션을 고르세요.",
  "Next call: not available yet.": "다음 통화: 아직 사용할 수 없어요.",
  "Next call: your Nous credits (billed per second)": "다음 통화: 내 Nous 크레딧(초당 과금)",
  "Not in your plan": "요금제에 미포함",
  "Nous credits only": "Nous 크레딧만",
  "Setup required": "설정 필요",
  "Subscription first, then API key": "구독 우선, 다음 API 키",
  "Subscription first, then API key, then Nous": "구독 우선, 다음 API 키, 다음 Nous",
  "Subscription only": "구독만",
  "Voice Chat (not live)": "보이스 채팅(실시간 아님)",
})

export const MENU_LABELS = Object.freeze({
  "Speech to text": "음성 인식",
  "Text to speech": "음성 합성",
  "Voice conversation": "음성 대화",
})

// Voice-mode status lines and errors. These nodes render in portals/footers
// outside the Voice settings page (the floating voice bar, the composer's
// voice controls, the speech-failure slot and the sr-only live region),
// so they are only matched inside the containers listed in VOICE_BAR.
export const VOICE_BAR_LABELS = Object.freeze({
  // notifications.voice — the no-voice case is exact, the provider-bearing
  // ones are templated in VOICE_BAR_TEMPLATES.
  "Can't speak replies: no voice is set up for this agent. Replies stay in the chat.": "음성 답변을 내보낼 수 없어요: 이 에이전트에 설정된 음성이 없어요. 답변은 대화에 그대로 남아요.",
  "the voice provider": "음성 제공자",
  // composer — announcements and voice-bar statuses.
  "Dictation added to your message": "받아쓴 내용을 메시지에 추가했어요",
  "Dictation canceled": "받아쓰기를 취소했어요",
  "Dictation started": "받아쓰기를 시작했어요",
  "End": "끝내기",
  "Hermes is working": "Hermes가 작업 중이에요",
  "Listening": "듣는 중",
  "Muted": "음소거됨",
  "Speaking": "말하는 중",
  "Stop": "중지",
  "Stopped": "멈췄어요",
  "Thinking": "생각 중",
  "Transcribing": "받아쓰는 중",
  "Voice conversation ended": "음성 대화가 끝났어요",
  "Voice settings": "음성 설정"
})

// Korean subject particle for a name that is followed by a predicate: 이 after
// a final consonant (받침), 가 after a vowel. Latin names follow their Korean
// reading (엘/엠/엔 end in a consonant) and so do the digits 영/일/삼/육/칠/팔.
// Anything else (punctuation, symbols, emoji) takes 가.
const LATIN_FINAL = new Set(['l', 'm', 'n'])
const DIGIT_FINAL = new Set(['0', '1', '3', '6', '7', '8'])

export function subjectParticle(name) {
  const s = (name || '').trim()
  const ch = s ? Array.from(s).pop() : ''
  if (!ch) return '가'
  const code = ch.codePointAt(0)
  if (code >= 0xac00 && code <= 0xd7a3) return (code - 0xac00) % 28 === 0 ? '가' : '이'
  if (/^[A-Za-z]$/.test(ch)) return LATIN_FINAL.has(ch.toLowerCase()) ? '이' : '가'
  if (/^[0-9]$/.test(ch)) return DIGIT_FINAL.has(ch) ? '이' : '가'
  return '가'
}

function withSubject(name) {
  const n = (name || '').trim()
  return `${n}${subjectParticle(n)}`
}

const VOICE_BAR_PROVIDERS = new Map([['the voice provider', '음성 제공자']])
function voiceBarProvider(name) {
  return VOICE_BAR_PROVIDERS.get(name) || name
}

// Named voice-bar statuses: the captured agent name is kept verbatim and gets
// the proper 이/가 particle, never the '이(가)' placeholder.
const VOICE_STATUS_NAMES = [
  { re: /^(.{1,80}) is listening…$/, format: m => `${withSubject(m[1])} 듣고 있어요…` },
  { re: /^(.{1,80}) is talking…$/, format: m => `${withSubject(m[1])} 말하고 있어요…` },
  { re: /^(.{1,80}) is listening$/, format: m => `${withSubject(m[1])} 듣고 있어요` },
  { re: /^(.{1,80}) is talking$/, format: m => `${withSubject(m[1])} 말하고 있어요` },
  { re: /^(.{1,80}) is muted$/, format: m => `${withSubject(m[1])} 음소거됐어요` }
]

// Order matters: speech errors first (they contain the provider name).
export const VOICE_BAR_TEMPLATES = [
  { re: /^Can't speak replies: (.+) failed\. Replies stay in the chat; check Settings > Voice\.$/, format: m => `음성 답변을 내보낼 수 없어요: ${voiceBarProvider(m[1])} 실패. 답변은 대화에 그대로 남고, 설정 > 음성에서 확인해요.` },
  { re: /^Can't speak replies: (.+) rejected the key\. Fix it in Settings > Voice\.$/, format: m => `음성 답변을 내보낼 수 없어요: ${withSubject(voiceBarProvider(m[1]))} 키를 거부했어요. 설정 > 음성에서 키를 고쳐요.` },
  ...VOICE_STATUS_NAMES,
  { re: /^Say "(.{1,80})" to end the voice chat\.$/, format: m => `"${m[1]}"라고 말하면 음성 대화가 끝나요.` },
  { re: /^Live voice chat is not available: (.+)\. Using speech-to-text instead\.$/, format: m => `실시간 음성 대화를 사용할 수 없어요: ${m[1]}. 대신 음성 인식을 사용해요.` }
]

export const SWEEP_INTERVAL_MS = 1500

const PROVIDER_KO = new Map([['Local Whisper', '로컬 Whisper']])
function koName(name) {
  return PROVIDER_KO.get(name) || name
}

// One access step of the "Next call" chain: "your ChatGPT plan" etc.
function stepKorean(step) {
  const s = step.trim()
  let m = /^your (.+) plan$/.exec(s)
  if (m) return `내 ${m[1]} 요금제`
  m = /^your (.+) API key$/.exec(s)
  if (m) return `내 ${m[1]} API 키`
  if (s === 'your Nous credits') return '내 Nous 크레딧'
  return s
}

function chainKorean(chain) {
  return chain.split(/, then /).map(stepKorean).join(', 다음 ')
}

// Order matters: longer / chain shapes first. `global` templates are also
// applied to the portaled Select option lists outside the page container.
export const TEMPLATES = [
  { global: true, re: /^Next call: (.+), each used when the one before can't take the call$/, format: m => `다음 통화: ${chainKorean(m[1])}, 앞의 항목이 통화를 받지 못하면 다음 항목 사용` },
  { global: true, re: /^Next call: your (.+) plan$/, format: m => `다음 통화: 내 ${m[1]} 요금제` },
  { global: true, re: /^Next call: your (.+) API key \(billed per minute\)$/, format: m => `다음 통화: 내 ${m[1]} API 키(분당 과금)` },
  { global: true, re: /^Sign in with (.+)$/, format: m => `${m[1]}로 로그인` },
  { global: true, re: /^(.+) API key only$/, format: m => `${m[1]} API 키만` },
  { global: true, re: /^(.+) sign-in: connected$/, format: m => `${m[1]} 로그인: 연결됨` },
  { global: true, re: /^(.+) sign-in: not connected$/, format: m => `${m[1]} 로그인: 연결 안 됨` },
  { global: true, re: /^(.+) API key: added$/, format: m => `${m[1]} API 키: 추가됨` },
  { global: true, re: /^(.+) API key: not added$/, format: m => `${m[1]} API 키: 추가 안 됨` },
  { global: true, re: /^(.+) has no sign-in option: it runs on your (.+) API key\.$/, format: m => `${m[1]}: 로그인 옵션이 없어 ${m[2]} API 키로 실행돼요.` },
  { global: true, re: /^Needs: Nous sign-in, (.+) sign-in or (.+) API key$/, format: m => `필요: Nous 로그인, ${m[1]} 로그인 또는 ${m[2]} API 키` },
  { global: true, re: /^Needs: (.+) sign-in or (.+) API key$/, format: m => `필요: ${m[1]} 로그인 또는 ${m[2]} API 키` },
  { global: true, re: /^Needs: (.+) API key$/, format: m => `필요: ${m[1]} API 키` },
  { global: true, re: /^Automatic: (.+)$/, format: m => `자동: ${koName(m[1])}` },
  { global: false, re: /^(.+) isn\u2019t ready for this agent yet\. Voice input fails until you finish the setup below\.$/, format: m => `${koName(m[1])} 준비가 아직 안 됐어요. 아래 설정을 마칠 때까지 이 에이전트의 음성 입력은 동작하지 않아요.` },
  { global: false, re: /^The call button starts live voice with (.+)\.$/, format: m => `통화 버튼을 누르면 ${m[1]} 실시간 음성으로 통화해요.` },
  { global: false, re: /^The call button is set to (.+), which is not ready yet, so calls use Voice Chat\.$/, format: m => `통화 버튼에 설정된 ${m[1]} 아직 준비되지 않아 보이스 채팅으로 통화해요.` },
  { global: false, re: /^Calls use live voice \((.+)\)$/, format: m => `통화에 실시간 음성 사용(${m[1]})` },
  { global: false, re: /^Auto — (.+)$/, format: m => `자동 — ${m[1]}` },
  // Price-bearing descriptions: the per-minute amounts are captured, never hard-coded.
  { global: false, re: /^There are two kinds of voice call\. Live voice \(GPT-Live, Grok Voice, Gemini Live\) talks with you in real time and hands real tasks to the agent; it needs a ChatGPT or xAI sign-in, or an API key from OpenAI, xAI or Gemini \(an OpenAI API key bills (\$[0-9]+(?:\.[0-9]+)?) per minute for the voice layer\)\. Voice Chat \(not live\) hears you, lets the agent answer, then reads the reply aloud, using the speech-to-text and text-to-speech settings below\.$/, format: m => `음성 통화에는 두 가지 방식이 있어요. 실시간 음성(GPT-Live, Grok Voice, Gemini Live)은 실시간으로 대화하면서 실제 작업을 에이전트에게 넘겨요. ChatGPT 또는 xAI 로그인이나 OpenAI, xAI, Gemini API 키가 필요해요(OpenAI API 키는 음성 레이어에 대해 분당 ${m[1]} 과금). 보이스 채팅(실시간 아님)은 내 말을 듣고 에이전트가 답하게 한 뒤, 아래 음성 인식·음성 합성 설정을 사용해 답변을 소리 내어 읽어요.` },
  { global: false, re: /^Auto picks the first live voice below that can start \(GPT-Live, then Grok Voice, then Gemini Live; a Nous sign-in with paid access makes GPT-Live ready\), else Chained\. Chained turns your speech into text for Hermes, then reads the reply aloud with the providers below\. GPT-Live, Grok Voice and Gemini Live talk with one live voice model that hands real tasks to Hermes\. GPT-Live runs on a ChatGPT sign-in, an OpenAI API key \((\$[0-9]+(?:\.[0-9]+)?) per minute for the voice layer\) or a Nous account with paid access \(its credits, billed per second; used last, when neither of the others is set up or can take the call\), Grok Voice on a SuperGrok \/ X Premium\+ sign-in or an xAI API key, and Gemini Live on a Gemini API key; the accounts below choose which one each uses\. ElevenLabs Realtime is picked only when you choose it: it uses your ElevenLabs API key and plan credits \((\$[0-9]+(?:\.[0-9]+)?) per minute plus model tokens\)\.$/, format: m => `자동은 아래에서 시작할 수 있는 첫 번째 실시간 음성을 고릅니다(GPT-Live, 그다음 Grok Voice, 그다음 Gemini Live; 유료 액세스가 있는 Nous 계정으로 로그인하면 GPT-Live가 준비돼요). 없으면 보이스 채팅(실시간 아님)을 사용해요. 보이스 채팅(실시간 아님)은 내 말을 텍스트로 바꿔 Hermes에 전달한 뒤, 아래 제공자로 답변을 소리 내어 읽어요. GPT-Live, Grok Voice, Gemini Live는 하나의 실시간 음성 모델로 대화하면서 실제 작업을 Hermes에 넘겨요. GPT-Live는 ChatGPT 로그인, OpenAI API 키(음성 레이어 분당 ${m[1]}), 또는 유료 액세스가 있는 Nous 계정으로 실행되고(크레딧은 초당 과금, 앞의 둘이 설정되지 않았거나 통화를 받지 못할 때 마지막으로 사용돼요), Grok Voice는 SuperGrok / X Premium+ 로그인 또는 xAI API 키로, Gemini Live는 Gemini API 키로 실행돼요. 아래 계정 설정에서 각각 어떤 것을 사용할지 골라요. ElevenLabs Realtime은 직접 선택했을 때만 쓰이며, ElevenLabs API 키와 요금제 크레딧(분당 ${m[2]}에 모델 토큰 별도)을 사용해요.` }
]

const PAGE = new Map(Object.entries(PAGE_LABELS))
const GLOBAL = new Map(Object.entries(GLOBAL_LABELS))
const MENU = new Map(Object.entries(MENU_LABELS))
const VOICE_BAR_MAP = new Map(Object.entries(VOICE_BAR_LABELS))

const SHOW_TEXT = 4 // NodeFilter.SHOW_TEXT

const TRANSCRIPT = '[data-slot="thread"], [role="log"], [data-message-id], .aui-thread, .aui-message'
const SESSION_ROW = '[data-slot="sidebar-sessions"], [data-slot="session-list"], [data-slot="session-item"], [data-session-id], a[href^="/s/"], a[href*="/session"]'
const DIALOG = 'dialog, [role="dialog"]'
const CODE = 'code, pre, kbd, samp'
// Editable hosts and their values are never touched.
const EDITABLE = 'textarea, input, select, option, [contenteditable=""], [contenteditable="true"], [contenteditable="plaintext-only"]'
const UNTOUCHED = `script, style, noscript, template, ${EDITABLE}, ${CODE}, ${DIALOG}`
// App shell fragments a page container must never swallow.
const SHELL = 'aside, [data-slot="global-nav"], .portal-global-nav, [data-slot="sidebar"], [data-tour="sessions-sidebar"]'
// Radix Select renders its option list into a portal (usually under body).
const PORTAL = '[data-slot="select-content"], [data-slot="select-item"], [data-slot="select-group"], [role="listbox"], [role="option"], [data-browser-portal-host="select"]'
const NAV_ROW = 'a, button, [role="tab"], [role="link"], [role="button"], [role="menuitem"], [role="option"], [data-slot="sidebar-menu-button"], [data-sidebar="menu-button"]'
const NAV_SCOPE = 'nav, [role="navigation"], [role="tablist"], [role="menu"], [role="listbox"], aside, [data-slot*="sidebar"], [data-tour*="sidebar"]'
const BREADCRUMB = '.portal-page-breadcrumb, nav[aria-label*="readcrumb" i], [aria-label*="readcrumb" i], [data-slot*="breadcrumb"], [class*="breadcrumb"]'
const HEADING = 'h1, h2, h3, h4, h5, h6, [role="heading"]'
// The agent-settings left navigation column (classic layout).
const AGENT_NAV = '.agent-settings-navigation, [class*="agent-settings-nav"], [data-slot*="agent-settings-nav"]'
// Voice-mode UI rendered outside the Voice settings page: the floating voice
// bar (status line + speech-failure slot), the composer's voice controls and
// the sr-only live region the same statuses are announced in. A text node is
// only translated for the voice-bar vocabulary inside these containers.
const VOICE_BAR = [
  '[data-slot="portal-voice-strip"]',
  '[data-slot="portal-voice-status"]',
  '[data-slot="voice-speech-failure"]',
  '[data-slot="voice-speech-failure-settings"]',
  '[data-slot="composer-conversation-controls"]',
  '[data-slot="portal-composer-live-region"]',
  '.portal-voice-strip',
  '.portal-voice-status'
].join(', ')

// Whole-text markers that only the agent Voice page renders (English and the
// Korean this plugin writes back), used to find the page container.
const ANCHOR_TEXTS = new Set([
  'How this agent listens and talks back.',
  '이 에이전트가 듣고 말하는 방식이에요.',
  'Recording, transcription, and provider options',
  '녹음, 음성 인식, 제공자 옵션',
  'Call Type', '통화 유형',
  'Voice Instructions', '음성 지침',
  'Greet on Connect', '연결 시 인사'
])

const TEMPLATE_HINT = /^(?:Next call: |Needs: |Sign in with |Automatic|The call button |Auto — |Calls use live voice )/
// Cheap pre-filter for the voice-bar vocabulary (errors, announcements,
// statuses). Whether a node may actually be translated is decided by its
// container (VOICE_BAR), never by the text alone.
const VOICE_BAR_HINT = /^(?:Can't speak replies: |Say "|Live voice chat is not available: |(?:Hermes is working|Stopped|Voice conversation ended|Dictation (?:started|added to your message|canceled)|Thinking|Transcribing|Listening|Speaking|Muted|End|Stop|Voice settings)$|.{1,80} is (?:listening|talking|muted)(?:…)?$)/
function mightMatch(core) {
  return PAGE.has(core) || GLOBAL.has(core) || MENU.has(core) || VOICE_BAR_MAP.has(core) ||
    TEMPLATE_HINT.test(core) || VOICE_BAR_HINT.test(core) ||
    core.includes(' sign-in: ') || core.includes(' API key: ') ||
    core.endsWith(' API key only') || core.includes(' has no sign-in option: ') ||
    core.includes(' isn\u2019t ready for this agent yet.')
}

function templateKorean(core, globalOnly) {
  for (const t of TEMPLATES) {
    if (globalOnly && !t.global) continue
    let m
    try { m = t.re.exec(core) } catch (e) { continue }
    if (!m) continue
    let out
    try { out = t.format(m) } catch (e) { continue }
    if (out && out !== core) return out
  }
  return null
}

function lookupPage(core) {
  const exact = PAGE.get(core)
  if (exact && exact !== core) return exact
  return templateKorean(core, false)
}

function lookupGlobal(core) {
  const exact = GLOBAL.get(core)
  if (exact && exact !== core) return exact
  return templateKorean(core, true)
}

function lookupVoiceBar(core) {
  const exact = VOICE_BAR_MAP.get(core)
  if (exact && exact !== core) return exact
  for (const t of VOICE_BAR_TEMPLATES) {
    let m
    try { m = t.re.exec(core) } catch (e) { continue }
    if (!m) continue
    let out
    try { out = t.format(m) } catch (e) { continue }
    if (out && out !== core) return out
  }
  return null
}

export default {
  id: 'ko-voice-settings',
  name: '에이전트 음성 설정 (한국어)',
  description: '한국어에서 에이전트 설정의 Voice 페이지(제목, 설명, 섹션, 제공자 카드, 상태 배지, 버튼, 드롭다운 옵션, 필드 라벨·설명)와 에이전트 설정 왼쪽 메뉴의 Voice conversation, Speech to text, Text to speech 항목, 그리고 음성 모드 바·작성창의 음성 상태 줄(듣고/말하고 있어요, 음소거)과 음성 답변 실패 안내(제공자 이름 유지), 받아쓰기/종료 안내를 번역합니다.',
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
    let owned = new Map()      // text node -> { english, korean }
    let active = false
    let timer = null

    // ---------- context ----------
    function excluded(el) {
      try {
        if (!el) return true
        if (el.closest(UNTOUCHED)) return true
        if (el.closest(SESSION_ROW)) return true
        if (el.closest(TRANSCRIPT)) return true
        return false
      } catch (e) { return true }
    }

    function inPage(el) {
      try { return !!container && container.isConnected && container.contains(el) } catch (e) { return false }
    }

    // Voice bar / composer voice controls / live region (portal or footer).
    function inVoiceBar(el) {
      try { return !!el && el.nodeType === 1 && !!el.closest(VOICE_BAR) } catch (e) { return false }
    }

    function inNavRow(el) {
      try {
        if (!el) return false
        if (el.closest(NAV_ROW)) return true
        return !!el.closest(NAV_SCOPE)
      } catch (e) { return false }
    }

    // Breadcrumb "에이전트 › 홈_샤샤 › Voice": only the trailing 'Voice' item.
    function inBreadcrumb(el) {
      try {
        const bc = el && el.closest(BREADCRUMB)
        if (!bc || bc.closest(TRANSCRIPT)) return false
        const text = bc.textContent || ''
        return text.includes('에이전트') || /(?:^|[^A-Za-z])Agents?(?:[^A-Za-z]|$)/.test(text)
      } catch (e) { return false }
    }

    function koreanFor(parent, core) {
      // The voice bar is its own portal/footer; its vocabulary is matched
      // first so a bar docked inside the page container still translates.
      if (inVoiceBar(parent)) {
        const bar = lookupVoiceBar(core)
        if (bar && bar !== core) return bar
      }
      if (inPage(parent)) {
        const ko = PAGE.get(core) || MENU.get(core)
        if (ko && ko !== core) return ko
        return templateKorean(core, false)
      }
      // Portaled dropdown options of the page's Selects live outside the container.
      try {
        if (parent.closest(PORTAL)) {
          const g = GLOBAL.get(core)
          if (g && g !== core) return g
          return templateKorean(core, true)
        }
      } catch (e) { /* ignore */ }
      // Agent-settings nav rows (left menu / tabs) wherever they are rendered.
      if (MENU.has(core) && inNavRow(parent)) return MENU.get(core)
      if (core === 'Voice') {
        if (inBreadcrumb(parent)) return PAGE_LABELS['Voice']
        // The agent-settings left nav row "Voice".
        if (parent.closest(AGENT_NAV)) return PAGE_LABELS['Voice']
        // The page heading when the heading sits above the located content.
        if (container && container.isConnected && parent.closest(HEADING)) return PAGE_LABELS['Voice']
      }
      return null
    }

    // ---------- container location ----------
    function acceptableRoot(el) {
      try {
        if (!el || el.nodeType !== 1 || el === body || el === documentElement) return false
        if (el.matches(SHELL) || el.matches(TRANSCRIPT) || el.matches(SESSION_ROW)) return false
        if (el.querySelector(SHELL)) return false
        if (el.querySelector(TRANSCRIPT) || el.querySelector(SESSION_ROW)) return false
        if (el.querySelectorAll('*').length > 4000) return false
        return true
      } catch (e) { return false }
    }

    function findAnchorNode(root) {
      try {
        const scope = root || body
        const walker = document.createTreeWalker(scope, SHOW_TEXT)
        for (let node = walker.nextNode(); node; node = walker.nextNode()) {
          try {
            const core = node.data.trim()
            if (!core || !ANCHOR_TEXTS.has(core)) continue
            const el = node.parentElement
            if (!el || excluded(el)) continue
            return node
          } catch (e) { /* skip bad node */ }
        }
      } catch (e) { /* ignore */ }
      return null
    }

    function hasAnchorText(el) {
      try {
        const text = el.textContent
        if (!text || text.length > 40000) return false
        for (const anchor of ANCHOR_TEXTS) if (text.includes(anchor)) return true
        return false
      } catch (e) { return false }
    }

    function locate() {
      const anchor = findAnchorNode()
      if (!anchor || !anchor.parentElement) return null
      let best = null
      let node = anchor.parentElement
      for (let depth = 0; node && node !== body && node !== documentElement && depth < 16; depth += 1, node = node.parentElement) {
        if (!acceptableRoot(node)) break
        best = node
      }
      return best
    }

    // ---------- translation ----------
    // Translate one text node. Ownership first: a node we translated stays ours
    // while it holds our Korean or its exact English original; the app reverting
    // it to English re-applies Korean.
    function translateTextNode(node) {
      try {
        if (!node || node.nodeType !== 3) return
        const parent = node.parentElement
        if (!parent) return
        const held = owned.get(node)
        if (held) {
          if (node.data === held.korean) return
          if (node.data === held.english) { node.data = held.korean; return }
          owned.delete(node)
        }
        if (excluded(parent)) return
        const data = node.data
        const core = data.trim()
        if (!core) return
        const korean = koreanFor(parent, core)
        if (!korean || korean === core) return
        const start = data.indexOf(core)
        const nextData = data.slice(0, start) + korean + data.slice(start + core.length)
        owned.set(node, { english: data, korean: nextData })
        node.data = nextData
      } catch (e) { /* skip bad node */ }
    }

    function walkInto(root) {
      try {
        if (!root) return
        if (root.nodeType === 3) { translateTextNode(root); return }
        if (root.nodeType !== 1 && root.nodeType !== 11) return
        const walker = document.createTreeWalker(root, SHOW_TEXT)
        for (let node = walker.nextNode(); node; node = walker.nextNode()) {
          try { translateTextNode(node) } catch (e) { /* skip bad node */ }
        }
      } catch (e) { /* skip bad subtree */ }
    }

    function walkMenu(scope) {
      try {
        const root = scope && scope.nodeType === 1 ? scope : body
        const rows = []
        if (root.matches && root.matches(NAV_ROW)) rows.push(root)
        if (root.querySelectorAll) for (const row of root.querySelectorAll(NAV_ROW)) rows.push(row)
        for (const row of rows) {
          try {
            if (row.closest(TRANSCRIPT) || row.closest(SESSION_ROW) || row.closest(UNTOUCHED)) continue
            const text = (row.textContent || '').trim()
            // Rows are cheap to walk: a text node only translates when it is
            // one of the nav entries (or the agent-settings 'Voice' row).
            if (!text || text.length > 80) continue
            if (!text.includes('Voice') && !text.includes('Speech to text') &&
                !text.includes('Text to speech') && !text.includes('음성')) continue
            walkInto(row)
          } catch (e) { /* skip bad row */ }
        }
      } catch (e) { /* ignore */ }
    }

    function walkPortals(scope) {
      try {
        const list = []
        if (scope && scope.nodeType === 1) {
          if (scope.matches && scope.matches(PORTAL)) list.push(scope)
          if (scope.querySelectorAll) for (const el of scope.querySelectorAll(PORTAL)) list.push(el)
        } else {
          for (const el of body.querySelectorAll(PORTAL)) list.push(el)
        }
        for (const el of list) {
          try {
            if (el.closest(TRANSCRIPT) || el.closest(SESSION_ROW)) continue
            walkInto(el)
          } catch (e) { /* skip bad portal */ }
        }
      } catch (e) { /* ignore */ }
    }

    // Voice bar / composer voice controls / live region. Same shape as
    // walkPortals, with its own vocabulary (VOICE_BAR_LABELS + templates).
    function walkVoiceBars(scope) {
      try {
        const list = []
        if (scope && scope.nodeType === 1) {
          // A node added inside an existing bar container is walked as is.
          if ((scope.matches && scope.matches(VOICE_BAR)) ||
              (scope.closest && scope.closest(VOICE_BAR))) list.push(scope)
          if (scope.querySelectorAll) for (const el of scope.querySelectorAll(VOICE_BAR)) list.push(el)
        } else {
          for (const el of body.querySelectorAll(VOICE_BAR)) list.push(el)
        }
        for (const el of list) {
          try {
            if (el.closest(TRANSCRIPT) || el.closest(SESSION_ROW) || el.closest(UNTOUCHED)) continue
            walkInto(el)
          } catch (e) { /* skip bad voice bar */ }
        }
      } catch (e) { /* ignore */ }
    }

    // ---------- restore ----------
    function restoreAll() {
      for (const [node, edit] of owned) {
        try { if (node.data === edit.korean) node.data = edit.english } catch (e) { /* skip */ }
      }
      owned = new Map()
    }

    // ---------- observers ----------
    function handleAddedNode(node) {
      try {
        if (!node) return
        if (node.nodeType === 3) {
          const core = (node.data || '').trim()
          if (core && mightMatch(core)) translateTextNode(node)
          return
        }
        if (node.nodeType !== 1) return
        const el = node
        if (!inPage(el) && !(container && el.contains(container))) {
          // A subtree that could be the Voice page mounting (or remounting)
          // somewhere the current container does not cover.
          if (hasAnchorText(el)) {
            const next = locate()
            if (next) {
              container = next
              walkInto(container)
              return
            }
          }
        }
        if (inPage(el) || (container && el.contains(container))) { walkInto(el); return }
        if (el.closest(UNTOUCHED) || el.closest(TRANSCRIPT) || el.closest(SESSION_ROW)) return
        if (el.matches(PORTAL) || (el.querySelector && el.querySelector(PORTAL))) walkPortals(el)
        if (el.matches(VOICE_BAR) || el.closest(VOICE_BAR) || (el.querySelector && el.querySelector(VOICE_BAR))) walkVoiceBars(el)
        if (el.matches(NAV_ROW) || (el.querySelector && el.querySelector(NAV_ROW))) walkMenu(el)
      } catch (e) { /* skip bad added node */ }
    }

    function pruneRemoved(node) {
      try {
        if (!node) return
        if (container && (node === container || (node.contains && node.contains(container)))) container = null
        for (const [n] of owned) {
          if (n === node || (node.contains && node.contains(n))) owned.delete(n)
        }
      } catch (e) { /* ignore */ }
    }

    const observer = new MutationObserver(records => {
      try {
        if (!active || !isKorean()) return
        for (const record of records) {
          try {
            if (record.type === 'characterData') {
              const node = record.target
              if (!node || node.nodeType !== 3) continue
              if (owned.has(node)) { translateTextNode(node); continue }
              const core = (node.data || '').trim()
              if (!core || !mightMatch(core)) continue
              translateTextNode(node)
            } else if (record.type === 'childList') {
              for (const n of record.addedNodes) handleAddedNode(n)
              for (const n of record.removedNodes) pruneRemoved(n)
            }
          } catch (e) { /* skip bad record */ }
        }
        if (!container || !container.isConnected) {
          const next = locate()
          if (next) { container = next; walkInto(container) }
        }
      } catch (e) { /* ignore */ } finally {
        // Our own writes are not re-entered, including restorations.
        try { observer.takeRecords() } catch (e) { /* ignore */ }
      }
    })

    // Self-healing safety net: re-applies Korean when the app reverted an owned
    // node to its exact English, and re-detects a remounted page.
    function sweep() {
      try {
        if (!active || !isKorean()) return
        for (const [node, edit] of owned) {
          try {
            if (!node.isConnected) { owned.delete(node); continue }
            if (node.data === edit.english) node.data = edit.korean
            else if (node.data !== edit.korean) { owned.delete(node); translateTextNode(node) }
          } catch (e) { /* skip bad node */ }
        }
        if (!container || !container.isConnected) {
          const next = locate()
          if (next) { container = next; walkInto(container) }
        }
        walkMenu()
        walkPortals()
        walkVoiceBars()
      } catch (e) { /* sweep never throws */ } finally {
        try { observer.takeRecords() } catch (e) { /* ignore */ }
      }
    }

    function clearSweep() {
      if (timer === null) return
      try { window.clearInterval(timer) } catch (e) { /* ignore */ }
      timer = null
    }

    function refresh() {
      try {
        if (!isKorean()) return
        const next = container && container.isConnected ? container : locate()
        if (next !== container) {
          container = next
        }
        if (container) walkInto(container)
        walkMenu()
        walkPortals()
        walkVoiceBars()
      } catch (e) { /* ignore */ }
    }

    function start() {
      if (active) return
      active = true
      try {
        // Scoped to the app body: childList + characterData only; individual
        // records are cheap-filtered before any work.
        observer.observe(body, { childList: true, subtree: true, characterData: true })
      } catch (e) { /* ignore */ }
      if (timer === null) timer = window.setInterval(sweep, SWEEP_INTERVAL_MS)
      refresh()
      try { observer.takeRecords() } catch (e) { /* ignore */ }
    }

    function stop() {
      clearSweep()
      if (!active) return
      active = false
      try { observer.disconnect() } catch (e) { /* ignore */ }
      restoreAll()
      container = null
    }

    function syncLocale() {
      try {
        if (isKorean()) start()
        else stop()
      } catch (e) { /* ignore */ }
    }

    const locale = new MutationObserver(() => {
      try { syncLocale() } catch (e) { /* ignore */ }
    })
    ctx.onDispose(() => {
      clearSweep()
      try { locale.disconnect() } catch (e) { /* ignore */ }
      stop()
    })
    locale.observe(documentElement, { attributes: true, attributeFilter: ['lang'] })
    syncLocale()
  }
}

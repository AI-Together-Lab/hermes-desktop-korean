// Korean strings for three desktop bundle chunks whose inline `en:{...}`
// locale tables ship no Korean (every sibling locale has one, Korean does not):
//   * data-BEpW6tml  — the bot roster / group chat copy (8 tables)
//   * connections-C4V3u2j1 — the machine update dialog (1 table)
//   * main-CTuwzE1U  — agents roster, group chat, tray/notifications, usage
//                      stats prompt, status bar, projects (7 tables)
// Tables were extracted with a brace matcher (TypeScript parser) and evaluated
// in node; the values below are the exact English strings as they render.
// Whole-text-node matching (whitespace preserved), placeholder-family and
// aria-label/title attributes, exact strings first then anchored templates
// ({name} placeholders and function templates) with capture groups.
// Ownership-first translation: re-applies Korean when React reverts a node,
// restores the byte-exact English on dispose or when the locale leaves Korean.
//
// Modelled on ko-app-misc / ko-sidebar-nav: window-flag guard, ko-only, scoped
// MutationObservers + 1500 ms sweep, try/catch per pass. Never touches chat
// transcripts, session rows, code blocks, editable fields/values or <dialog>
// inputs. Strings already owned by sibling plugins (ko-settings-pages,
// ko-lib-dialogs, ko-sidebar-nav, ko-connections) are left to them.

// ── data-BEpW6tml.js ────────────────────────────────────────────────────────
export const DATA_LABELS = Object.freeze({
  // g.en — bot turn failure reasons (20)
  'The bot is unavailable': '봇을 사용할 수 없어요',
  'The bot is offline': '봇이 오프라인 상태예요',
  'The queued turn expired': '대기 중이던 턴이 만료되었어요',
  'The reply did not arrive in time': '응답이 제시간에 도착하지 않았어요',
  'The bot is blocked': '봇이 차단되었어요',
  'The turn was cancelled': '턴이 취소되었어요',
  'The provider refused access': '제공자가 접근을 거부했어요',
  'The provider quota has been reached': '제공자 한도에 도달했어요',
  'The provider is receiving too many requests': '제공자에 요청이 너무 많이 몰리고 있어요',
  'The provider encountered an error': '제공자에서 오류가 발생했어요',
  'The conversation is too long for the model': '대화가 모델에 비해 너무 길어요',
  'Required settings are missing': '필요한 설정이 빠져 있어요',
  'The selected model is unavailable': '선택한 모델을 사용할 수 없어요',
  'The bot could not access its credentials': '봇이 자격 증명에 접근하지 못했어요',
  'A newer message replaced this turn': '더 최신 메시지가 이 턴을 대체했어요',
  'The turn exceeded its time limit': '턴이 시간 제한을 초과했어요',
  'The bots could not be started': '봇을 시작하지 못했어요',
  'Too many bots are running': '실행 중인 봇이 너무 많아요',
  'The bot is busy': '봇이 사용 중이에요',
  'The bot’s gateway restarted': '봇의 게이트웨이가 다시 시작되었어요',

  // _.en — group chat surface (plain strings)
  'Stop requested': '중지 요청됨',
  'Group disbanded': '그룹 해체됨',
  'Group ownership changed': '그룹 소유권이 바뀌었어요',
  'Group work limit reached': '그룹 작업 한도에 도달했어요',
  'Turn failed': '턴 실패',
  'Turn cancelled': '턴 취소됨',
  'Turn deferred': '턴이 보류되었어요',
  'the bot didn’t answer in time': '봇이 제시간에 답하지 않았어요',
  'Member unavailable': '멤버를 사용할 수 없어요',
  'Members': '멤버',
  'Open group chat': '그룹 채팅 열기',
  'Loading group…': '그룹 불러오는 중…',
  'Loading group chats…': '그룹 채팅 불러오는 중…',
  'No group chats found.': '그룹 채팅을 찾지 못했어요.',
  'This group chat isn’t available. Update or reconnect the gateway that hosts it.':
    '이 그룹 채팅을 사용할 수 없어요. 호스팅하는 게이트웨이를 업데이트하거나 다시 연결해 주세요.',
  "Couldn't load more of this group chat's history.": '이 그룹 채팅의 이전 기록을 더 불러오지 못했어요.',
  'Allow once': '한 번 허용',
  'Deny': '거부',
  'Discard turn': '턴 버리기',
  'Side effects may already have occurred. Discarding does not undo them. For a bot on another computer, Discard waits for that computer to confirm the turn has stopped or never started.':
    '이미 부작용이 발생했을 수 있어요. 버려도 되돌려지지 않아요. 다른 컴퓨터의 봇이면 그 컴퓨터가 턴이 중지되었거나 시작되지 않았음을 확인할 때까지 버리기가 기다려요.',
  'Confirm discard': '버리기 확인',
  'The previous send is unconfirmed. Retry its original text before sending another message.':
    '이전 전송은 확인되지 않았어요. 다른 메시지를 보내기 전에 원래 텍스트를 다시 시도해 주세요.',
  'An unconfirmed send was restored. Retry it before sending another message.':
    '확인되지 않은 전송이 복원되었어요. 다른 메시지를 보내기 전에 다시 시도해 주세요.',
  'Group message': '그룹 메시지',
  'Attach files': '파일 첨부',
  'Remove attachment': '첨부 삭제',
  'Upload failed': '업로드 실패',
  'Working': '작업 중',
  'queued': '대기 중',
  'The group is working…': '그룹이 작업 중이에요…',
  'working': '작업 중',
  'replied': '답장함',
  'passed': '넘김',
  'failed': '실패',
  'cancelled': '취소됨',
  'unavailable': '사용 불가',
  'idle': '대기 중',
  'Settled — nobody had more to say': '정리됨 — 더 할 말이 없었어요',
  'Reached the round limit': '라운드 한도에 도달했어요',
  'Reached the message limit': '메시지 한도에 도달했어요',
  'Stopped': '중지됨',
  'Cancel reply': '답장 취소',
  'Message the group — @mention to assign': '그룹에 메시지 보내기 — @멘션으로 할당',
  'Group details': '그룹 정보',
  'Stop the group': '그룹 중지',
  'Stop': '중지',
  'Members are set when the group is created.': '멤버는 그룹을 만들 때 정해져요.',
  'A member failed': '멤버 한 명이 실패했어요',
  'Needs you': '응답 필요',
  'Lead': '리드',
  'Group chat settings': '그룹 채팅 설정',
  'Purpose': '목적',
  'What this group chat is for, in one line': '이 그룹 채팅의 목적을 한 줄로 적어 주세요',
  'Shared notes': '공유 메모',
  'Facts every member should keep in mind': '모든 멤버가 기억해야 할 사실',
  'Scheduled jobs can post here with deliver:': '예약 작업은 deliver로 여기에 게시할 수 있어요:',
  'Who answers a message that names nobody': '아무도 지목하지 않은 메시지에 누가 답할지',
  'Everyone answers': '모두가 답해요',
  'Every member gets a turn, as today.': '지금처럼 모든 멤버가 차례로 답해요.',
  'The lead picks who takes it; @mentions and @everyone still go straight to those members.':
    '리드가 맡을 멤버를 골라요. @멘션과 @everyone은 계속 해당 멤버에게 바로 전달돼요.',
  'Assigned to everyone': '모두에게 할당됨',
  "Couldn't choose who answers, so everyone will": '답할 멤버를 고르지 못해서 모두가 답해요',
  'Continue': '계속',
  'Continued': '계속됨',
  'Pick who answers automatically': '답할 멤버 자동 선택',
  'A quick model call picks who a message is for. @mentions still go straight to the people you name.':
    '간단한 모델 호출로 누구에게 보낼지 골라요. @멘션은 계속 지목한 멤버에게 바로 전달돼요.',
  'Blocked': '차단됨',
  'Stop requested. Turns awaiting confirmation stay visible; use Retry or Discard where offered.':
    '중지를 요청했어요. 확인을 기다리는 턴은 계속 보여요. 제안되는 곳에서 다시 시도나 버리기를 사용해 주세요.',
  'We couldn’t confirm this action. Refresh the group chat to check its status.':
    '이 작업을 확인하지 못했어요. 그룹 채팅을 새로 고침해서 상태를 확인해 주세요.',
  'The gateway refused this message. Edit it and send again.': '게이트웨이가 이 메시지를 거부했어요. 수정한 뒤 다시 보내 주세요.',
  'Stopped before sending. Your message is still here.': '보내기 전에 중지되었어요. 메시지는 그대로 있어요.',
  'This message may already have been sent. Retry sends the same message; it will not be posted twice.':
    '이 메시지는 이미 전송되었을 수 있어요. 다시 시도해도 같은 메시지를 보낼 뿐 두 번 게시되지 않아요.',
  'Another Desktop window already finished with this message. Check the conversation before sending it again.':
    '다른 Desktop 창에서 이미 이 메시지 처리를 마쳤어요. 다시 보내기 전에 대화를 확인해 주세요.',
  'Saved messages couldn’t be loaded. Sending is paused so that a saved message is never sent twice.':
    '저장된 메시지를 불러오지 못했어요. 저장된 메시지가 두 번 전송되지 않도록 보내기가 일시 중지되었어요.',
  'Try loading again': '다시 불러오기',
  'Action': '작업',
  'Command': '명령',
  'Action details are unavailable. Check again before allowing this.': '작업 세부 정보를 볼 수 없어요. 허용하기 전에 다시 확인해 주세요.',
  'Checking group chats on this connection…': '이 연결의 그룹 채팅 확인 중…',
  'Desktop ran this group chat itself, so it can’t continue on this gateway. Start a new group with the same bots: it keeps working when Desktop is closed. Earlier messages aren’t copied into it.':
    'Desktop이 이 그룹 채팅을 직접 실행했기 때문에 이 게이트웨이에서는 계속할 수 없어요. 같은 봇들로 새 그룹을 시작하세요. Desktop이 닫혀 있어도 계속 동작해요. 이전 메시지는 복사되지 않아요.',
  'Start new group': '새 그룹 시작',
  'The gateway couldn’t create this group chat.': '게이트웨이가 이 그룹 채팅을 만들지 못했어요.',
  'A group chat hosted on this gateway needs two to six bots.': '이 게이트웨이에서 호스팅되는 그룹 채팅에는 봇이 두 개에서 여섯 개까지 필요해요.',
  'A group chat hosted on this gateway can only seat bots on this connection.': '이 게이트웨이에서 호스팅되는 그룹 채팅에는 이 연결의 봇만 참여할 수 있어요.',
  'A group chat hosted on this gateway needs bots with different profiles and handles; @all and @everyone are reserved.':
    '이 게이트웨이에서 호스팅되는 그룹 채팅에는 프로필과 핸들이 다른 봇이 필요해요. @all과 @everyone은 예약되어 있어요.',
  'The gateway didn’t answer, so this group chat may already exist. Try again to open it. It won’t be created twice.':
    '게이트웨이가 응답하지 않아서 이 그룹 채팅이 이미 있을 수 있어요. 다시 시도해서 열어 보세요. 두 번 만들어지지는 않아요.',
  'The gateway refused this group chat, so it may have been changed or removed somewhere else. Try again to start a new one.':
    '게이트웨이가 이 그룹 채팅을 거부했어요. 다른 곳에서 변경되거나 삭제되었을 수 있어요. 새로 시작하려면 다시 시도해 주세요.',
  'This group chat can’t continue here: it has bots on other computers, and a group chat hosted on this gateway seats bots from one connection only. Switch to the connection where those bots run and start a group there, or start a new group chat with bots from this connection. Earlier messages aren’t copied into a new group.':
    '이 그룹 채팅은 여기서 계속할 수 없어요. 다른 컴퓨터의 봇이 있고, 이 게이트웨이에서 호스팅되는 그룹 채팅에는 한 연결의 봇만 참여할 수 있기 때문이에요. 그 봇들이 실행되는 연결로 전환해서 거기서 그룹을 시작하거나, 이 연결의 봇들로 새 그룹 채팅을 시작해 주세요. 이전 메시지는 새 그룹으로 복사되지 않아요.',
  'Desktop ran this group chat itself, so it can’t continue on this gateway, and these bots can’t form a group chat hosted on this gateway as they are (the reason is below). Start a new group chat and choose its bots. Earlier messages aren’t copied into it.':
    'Desktop이 이 그룹 채팅을 직접 실행했기 때문에 이 게이트웨이에서는 계속할 수 없고, 지금 상태의 봇들로는 이 게이트웨이에서 호스팅되는 그룹 채팅을 만들 수 없어요(이유는 아래에 있어요). 새 그룹 채팅을 시작하고 봇을 골라 주세요. 이전 메시지는 복사되지 않아요.',
  'Group chats can’t open here: Hermes on this connection’s computer is too old for them. Update Hermes on that computer and reconnect, then try again. Nothing is lost: earlier messages stay where they are.':
    '여기서는 그룹 채팅을 열 수 없어요. 이 연결의 컴퓨터에 있는 Hermes가 너무 오래되어 그룹 채팅을 지원하지 않아요. 그 컴퓨터의 Hermes를 업데이트하고 다시 연결한 뒤 시도해 주세요. 아무것도 사라지지 않아요. 이전 메시지는 그대로 남아 있어요.',
  'Group chats can’t open here right now: group chats aren’t running on this connection’s gateway. Restart or update Hermes on that computer, then try again. Nothing is lost: earlier messages stay where they are.':
    '지금은 여기서 그룹 채팅을 열 수 없어요. 이 연결의 게이트웨이에서 그룹 채팅이 실행되고 있지 않아요. 그 컴퓨터의 Hermes를 다시 시작하거나 업데이트한 뒤 시도해 주세요. 아무것도 사라지지 않아요. 이전 메시지는 그대로 남아 있어요.',
  'Couldn’t reach this connection’s gateway to open this group chat. Check that Hermes is running there and that you’re connected, then try again. Nothing is lost: earlier messages stay where they are.':
    '이 그룹 채팅을 열려고 이 연결의 게이트웨이에 접속하지 못했어요. 그곳에서 Hermes가 실행 중이고 연결되어 있는지 확인한 뒤 다시 시도해 주세요. 아무것도 사라지지 않아요. 이전 메시지는 그대로 남아 있어요.',
  'Earlier messages, read only. They stay on this Desktop and aren’t copied into a new group.':
    '이전 메시지는 읽기 전용이에요. 이 Desktop에 남아 있고 새 그룹으로 복사되지 않아요.',
  'Hermes there is too old for it. Update Hermes on that computer, then check again.':
    '그곳의 Hermes가 너무 오래되어 지원하지 않아요. 그 컴퓨터의 Hermes를 업데이트한 뒤 다시 확인해 주세요.',
  'Its API server is off. Turn on the API server there (gateway.platforms.api_server), restart Hermes on that computer, then check again.':
    'API 서버가 꺼져 있어요. 그곳에서 API 서버(gateway.platforms.api_server)를 켜고, 그 컴퓨터의 Hermes를 다시 시작한 뒤 확인해 주세요.',
  'Its API server can’t save its run records, so a message could run twice. Make sure Hermes can write to its data folder on that computer, restart Hermes there, then check again.':
    'API 서버가 실행 기록을 저장할 수 없어서 메시지가 두 번 실행될 수 있어요. 그 컴퓨터에서 Hermes가 데이터 폴더에 쓸 수 있는지 확인하고, Hermes를 다시 시작한 뒤 확인해 주세요.',
  'Hermes there can’t create the key that protects access to group chats. Make sure Hermes can write to its data folder on that computer, restart Hermes there, then check again.':
    '그곳의 Hermes가 그룹 채팅 접근을 보호하는 키를 만들 수 없어요. 그 컴퓨터에서 Hermes가 데이터 폴더에 쓸 수 있는지 확인하고, Hermes를 다시 시작한 뒤 확인해 주세요.',
  'Command approvals are off there, or its settings can’t be read. Set approvals to manual or smart on that computer (approvals.mode), then check again.':
    '그곳에서 명령 승인이 꺼져 있거나 설정을 읽을 수 없어요. 그 컴퓨터에서 승인을 manual 또는 smart로 설정한 뒤(approvals.mode) 다시 확인해 주세요.',
  'It has no address that the computer running this group chat can reach. Set gateway.room_link_url on that computer, restart Hermes there, then check again.':
    '이 그룹 채팅을 실행하는 컴퓨터가 접근할 수 있는 주소가 없어요. 그 컴퓨터에서 gateway.room_link_url을 설정하고 Hermes를 다시 시작한 뒤 확인해 주세요.',
  'Hermes there stops when its Desktop closes. Run its gateway on its own there (hermes gateway run, or install it as a service), then check again.':
    '그곳의 Hermes는 Desktop이 닫히면 멈춰요. 그곳에서 게이트웨이를 따로 실행하거나(hermes gateway run, 또는 서비스로 설치) 다시 확인해 주세요.',
  'Update Hermes there, turn on its API server with an address the computer running this group chat can reach (gateway.room_link_url), and keep approvals on.':
    '그곳의 Hermes를 업데이트하고, 이 그룹 채팅을 실행하는 컴퓨터가 접근할 수 있는 주소(gateway.room_link_url)로 API 서버를 켜고, 승인을 켜 둔 채로 다시 확인해 주세요.',
  'The gateway didn’t answer in time. It may be waiting for a bot’s computer. Choose Refresh to try again.':
    '게이트웨이가 제시간에 응답하지 않았어요. 봇의 컴퓨터를 기다리고 있을 수 있어요. 새로 고침을 눌러 다시 시도해 주세요.',
  'We couldn’t confirm that the group chat ended. A bot’s computer may be asleep or offline. Try again once it’s back.':
    '그룹 채팅이 끝났는지 확인하지 못했어요. 봇의 컴퓨터가 절전 중이거나 오프라인일 수 있어요. 돌아오면 다시 시도해 주세요.',
  'Its work was stopped. A member’s computer isn’t answering. Reconnect that computer, then try Disband again.':
    '작업은 중지되었어요. 멤버의 컴퓨터가 응답하지 않아요. 그 컴퓨터에 다시 연결한 뒤 해체를 다시 시도해 주세요.',
  'The bots in this group chat haven’t all confirmed they’ve stopped. Try Disband again once they have. For a waiting turn, use Retry or Discard if offered in the group chat.':
    '이 그룹 채팅의 봇들이 모두 중지되었음을 확인하지 않았어요. 확인되면 해체를 다시 시도해 주세요. 기다리는 턴은 그룹 채팅에 제안되는 다시 시도나 버리기를 사용해 주세요.',
  'The group chat may still be working, but one of its bot profiles is no longer configured on the computer running the group chat. Add that profile back to hosted_rooms.profiles so its Stop can be confirmed, then try Disband again.':
    '그룹 채팅이 아직 작업 중일 수 있지만, 그룹 채팅을 실행하는 컴퓨터에 봇 프로필 하나가 더 이상 설정되어 있지 않아요. 중지를 확인할 수 있도록 그 프로필을 hosted_rooms.profiles에 다시 추가한 뒤 해체를 다시 시도해 주세요.',
  'Disband could not finish. Wait a moment, check the group chat, then try Disband again if needed.':
    '해체를 끝내지 못했어요. 잠시 기다렸다가 그룹 채팅을 확인하고, 필요하면 해체를 다시 시도해 주세요.',
  'Its work was stopped. A member cannot remove its access to this group chat. Update Hermes on that member’s computer, then try Disband again.':
    '작업은 중지되었어요. 멤버가 이 그룹 채팅에 대한 접근 권한을 스스로 뺄 수 없어요. 그 멤버의 컴퓨터에 있는 Hermes를 업데이트한 뒤 해체를 다시 시도해 주세요.',
  'Hermes must be running on the computer that runs this group chat to stop its bots and remove their access. Start or reconnect Hermes there, then try Disband again.':
    '그룹 채팅의 봇을 멈추고 접근 권한을 빼려면 그룹 채팅을 실행하는 컴퓨터에서 Hermes가 실행 중이어야 해요. 그곳에서 Hermes를 시작하거나 다시 연결한 뒤 해체를 다시 시도해 주세요.',
  'Use Retry for these bots in the new group chat.': '새 그룹 채팅에서 이 봇들은 다시 시도를 눌러 주세요.',
  'not joined': '미참여',
  'offline': '오프라인',
  'access expired': '접근 만료',
  'A new group chat starts with the other bots. The original ends only after they all join and every original member confirms Stop and access revocation. If either step fails, both group chats stay. Earlier messages aren’t copied. Using this action again after creation makes another group chat.':
    '새 그룹 채팅은 다른 봇들과 시작돼요. 원래 그룹 채팅은 모두 참여하고 원래 멤버 전원이 중지와 접근 권한 회수를 확인한 뒤에만 끝나요. 둘 중 하나라도 실패하면 두 그룹 채팅이 모두 유지돼요. 이전 메시지는 복사되지 않아요. 만든 뒤 이 작업을 다시 사용하면 또 다른 그룹 채팅이 만들어져요.',
  'Delete group chat…': '그룹 채팅 삭제…',
  'More actions': '추가 작업',
  'Add a purpose or shared notes': '목적이나 공유 메모 추가',

  // v.en — cross-gateway group chat copy (plain strings)
  'Membership is saved with this group chat on its computer.': '멤버십은 그 컴퓨터의 이 그룹 채팅에 저장돼요.',
  'Checking that every computer in this group chat is ready…': '이 그룹 채팅의 모든 컴퓨터가 준비되었는지 확인 중…',
  'A selected bot’s computer isn’t connected. Reconnect it, then retry.': '선택한 봇의 컴퓨터가 연결되어 있지 않아요. 다시 연결한 뒤 재시도해 주세요.',

  // y.en — group chat activity feed
  'Create & join': '만들고 참여',
  'Deleting…': '삭제 중…',
  'Deleted': '삭제됨',
  'Hide full handle': '전체 핸들 숨기기',
  'Show full handle': '전체 핸들 표시',
  'Or type your own answer…': '또는 직접 답을 입력해 주세요…',
  'Type your answer…': '답을 입력해 주세요…',
  'Sending…': '보내는 중…',
  'Answer': '답변',
  'did something': '무언가 했어요',
  'A bot': '어떤 봇',
  "couldn't start — too many bots running": '시작하지 못했어요 — 실행 중인 봇이 너무 많아요',
  'You sent a message': '메시지를 보냈어요',
  'You stopped the group chat — remaining turns are held until resumed': '그룹 채팅을 중지했어요 — 남은 턴은 재개할 때까지 보류돼요',
  'sent a message': '메시지를 보냈어요',
  'is working…': '작업 중이에요…',
  'took too long': '시간이 너무 오래 걸렸어요',
  'hit an error': '오류가 발생했어요',
  'turn interrupted by a newer message': '더 최신 메시지로 턴이 중단되었어요',
  'turn settled': '턴이 정리되었어요',
  'turn stopped at the round/message cap': '라운드/메시지 한도에서 턴이 중지되었어요',
  'delivered a late reply': '늦은 답장을 전달했어요',
  'is held (stopped by you) — @mention it or say resume to release': '보류 중이에요(직접 중지함) — @멘션하거나 resume이라고 말하면 풀려요',
  'stopped the group chat — remaining turns are held until resumed': '그룹 채팅을 중지했어요 — 남은 턴은 재개할 때까지 보류돼요',

  // b.en — send errors / attachments
  'Sending to this group chat requires its connection, profile and group chat ID': '이 그룹 채팅에 보내려면 연결, 프로필, 그룹 채팅 ID가 필요해요',
  'Saved group chat messages could not be read': '저장된 그룹 채팅 메시지를 읽지 못했어요',
  'A saved group chat message could not be read': '저장된 그룹 채팅 메시지 하나를 읽지 못했어요',
  'Sending to this group chat needs an updated Desktop; restart Hermes Desktop': '이 그룹 채팅에 보내려면 최신 Desktop이 필요해요. Hermes Desktop을 다시 시작해 주세요',
  'attachment': '첨부 파일',
  'pasted image': '붙여넣은 이미지',

  // C.en — group chat membership / create / manage
  'Bot in this group chat': '이 그룹 채팅의 봇',
  'Everyone in the group chat': '그룹 채팅의 모두',
  'You — the group chat is waiting on a human': '나 — 그룹 채팅이 사람의 응답을 기다리고 있어요',
  'Manage members': '멤버 관리',
  'On another gateway · kept in this group chat': '다른 게이트웨이 · 이 그룹 채팅에만 보관',
  'This name or handle is already in use in this group chat.': '이 이름이나 핸들은 이미 이 그룹 채팅에서 사용 중이에요.',
  'No longer available. Uncheck it or wait for it to return to save.': '더 이상 사용할 수 없어요. 선택을 해제하거나 다시 돌아올 때까지 기다린 뒤 저장해 주세요.',
  'Finish or stop the current group chat work before editing members.': '멤버를 수정하기 전에 현재 그룹 채팅 작업을 끝내거나 중지해 주세요.',
  'Couldn’t save the group chat members. Try again.': '그룹 채팅 멤버를 저장하지 못했어요. 다시 시도해 주세요.',
  'Save members': '멤버 저장',
  'No bots in this group chat': '이 그룹 채팅에 봇이 없어요',
  'No bots yet — create one first.': '아직 봇이 없어요 — 먼저 하나 만들어 주세요.',
  'None of your bots can join a group chat here yet:': '아직 이곳의 그룹 채팅에 참여할 수 있는 봇이 없어요:',
  'These bots can’t join a group chat here:': '이 봇들은 이곳의 그룹 채팅에 참여할 수 없어요:',
  'No bots picked yet': '아직 고른 봇이 없어요',
  'this gateway doesn’t seat it in group chats — it isn’t served here, or it’s being retired': '이 게이트웨이는 이 봇을 그룹 채팅에 넣지 않아요 — 여기서 제공되지 않거나 종료 중이에요',
  'New group…': '새 그룹…',
  'Group name (e.g. Research)': '그룹 이름(예: Research)',
  'Create group': '그룹 만들기',
  'This removes the': '이 작업은',
  'Pin to top': '맨 위에 고정',
  'Unpin': '고정 해제',

  // w.en — roster header
  'Bots': '봇',
  'Activity toasts on — click to silence': '활동 알림 켜짐 — 클릭하면 끄기',
  'Activity toasts off — click to enable': '활동 알림 꺼짐 — 클릭하면 켜기',
  'New…': '새로 만들기…',
  'Filter roster': '목록 필터',
  'All gateways': '모든 게이트웨이',
  'Current gateway': '현재 게이트웨이',
  'Hidden': '숨김',

  // T.en — "Waiting on teammates" panel
  'Waiting on teammates': '팀원 응답 대기 중',
  'Queued': '대기 중',
  'Picked up': '가져감',
  'Working on it': '처리 중',
  'Waiting on you — answer its question': '내 응답 대기 — 질문에 답해 주세요',
  'Waiting on you — approve or deny': '내 응답 대기 — 승인하거나 거부해 주세요',
  'its model provider rejected the key': '모델 제공자가 키를 거부했어요',
  'its provider is out of credits': '제공자 크레딧이 떨어졌어요',
  'its provider is rate-limiting': '제공자가 요청 빈도를 제한하고 있어요',
  'its provider is unreachable': '제공자에 연결할 수 없어요',
  'it has no model set up': '설정된 모델이 없어요',
  'its model is unavailable': '모델을 사용할 수 없어요',
  'its context is full': '컨텍스트가 가득 찼어요',
  'it is offline': '오프라인 상태예요',
  'it never picked it up': '작업을 가져가지 않았어요',
  'timed out': '시간 초과',
  'it is blocked': '차단되어 있어요',
  'unknown error': '알 수 없는 오류',
  'Outcome unknown': '결과 알 수 없음',
  'Nothing here is ever resent. An unknown outcome means the teammate may already have acted — open its chat before asking again.':
    '여기 있는 것은 다시 전송되지 않아요. 결과를 알 수 없다는 건 팀원이 이미 작업했을 수 있다는 뜻이에요. 다시 요청하기 전에 그 팀원의 대화를 열어 확인해 주세요.',
  "Couldn't refresh — showing the last known state.": '새로 고침하지 못했어요 — 마지막으로 알려진 상태를 보여드려요.'
})

// Placeholder strings ({name}, {count}, ...): compiled to anchored regexes
// with capture groups; the Korean template uses the same placeholder names.
export const DATA_PATTERNS = Object.freeze({
  '{name} was added to the group chat': '{name}님이 그룹 채팅에 추가되었어요',
  '{name} was removed from the group chat': '{name}님이 그룹 채팅에서 제거되었어요',
  '{name} has not confirmed that its turn has stopped. The turn has been kept. Try Discard again when its computer is answering.':
    '{name}님이 턴이 중지되었음을 아직 확인하지 않았어요. 턴은 유지되었어요. 그 컴퓨터가 응답할 때 다시 버리기를 시도해 주세요.',
  '{name} may still be working on this turn. Try again once it has finished.':
    '{name}님이 아직 이 턴을 처리 중일 수 있어요. 끝나면 다시 시도해 주세요.',
  '{name}’s computer isn’t answering. The turn has been kept. Reconnect that computer, then try Discard again.':
    '{name}님의 컴퓨터가 응답하지 않아요. 턴은 유지되었어요. 그 컴퓨터에 다시 연결한 뒤 버리기를 다시 시도해 주세요.',
  'Hermes on {name}’s computer is too old to confirm that this turn never started. The turn has been kept. Update Hermes on that computer, then try Discard again.':
    '{name}님의 컴퓨터에 있는 Hermes가 너무 오래되어 이 턴이 시작되지 않았음을 확인할 수 없어요. 턴은 유지되었어요. 그 컴퓨터의 Hermes를 업데이트한 뒤 버리기를 다시 시도해 주세요.',
  'no progress for {time}': '{time} 동안 진행 없음',
  'Round {n} of {max}': '{max}라운드 중 {n}번째',
  'Round {n}': '{n}라운드',
  'Working: {names}': '작업 중: {names}',
  '{name} is working…': '{name}님이 작업 중이에요…',
  '{name} is running {tool}…': '{name}님이 {tool} 실행 중이에요…',
  '{from} asked {to}': '{from}님이 {to}님에게 요청했어요',
  'Reply to {name}': '{name}님에게 답장',
  'Replying to {name}': '{name}님에게 답장 중',
  '{name} is asking for approval. You decide.': '{name}님이 승인을 요청했어요. 결정해 주세요.',
  '{name}’s turn has not finished. Retry it?': '{name}님의 턴이 아직 끝나지 않았어요. 다시 시도할까요?',
  'Discard {name}’s turn? Work already done will not be undone.': '{name}님의 턴을 버릴까요? 이미 한 작업은 되돌려지지 않아요.',
  'Lead: {name}': '리드: {name}',
  '{lead} gave this to {names}': '{lead}님이 {names}님에게 넘겼어요',
  '{lead} is taking this': '{lead}님이 맡았어요',
  'Assigned to {names}': '{names}님에게 할당됨',
  'Paused after {count} messages': '메시지 {count}개 후 일시 중지됨',
  '{count} waiting for approval': '승인 대기 {count}건',
  'Needs attention: {count}': '확인 필요: {count}',
  'Bots on other connections: {connections}': '다른 연결의 봇: {connections}',
  '{connection} can’t host a bot for a group chat on another computer yet. {reason}':
    '{connection}에서는 아직 다른 컴퓨터의 그룹 채팅용 봇을 호스팅할 수 없어요. {reason}',
  '{name} hasn’t joined: {reason}': '{name}님이 아직 참여하지 않았어요: {reason}',
  'Could not confirm whether {name} joined. Check the group chat when its computer is reachable.':
    '{name}님이 참여했는지 확인하지 못했어요. 그 컴퓨터에 연결할 수 있을 때 그룹 채팅을 확인해 주세요.',
  '{name} hasn’t joined: the computer running this group chat couldn’t reach its computer. Check that its computer can be reached from there without Desktop, then try again.':
    '{name}님이 아직 참여하지 않았어요. 이 그룹 채팅을 실행하는 컴퓨터가 그 컴퓨터에 접속하지 못했어요. Desktop 없이도 그곳에서 그 컴퓨터에 접속할 수 있는지 확인한 뒤 다시 시도해 주세요.',
  '{name} can’t join this group chat: its computer’s bot settings changed since the group chat was created. Start a new group chat to include it.':
    '{name}님은 이 그룹 채팅에 참여할 수 없어요. 그룹 채팅을 만든 뒤 그 컴퓨터의 봇 설정이 바뀌었어요. 포함하려면 새 그룹 채팅을 시작해 주세요.',
  'The group chat has been kept. {reason}': '그룹 채팅은 유지되었어요. {reason}',
  'The new group chat was created and the original group chat has been kept. {reason} Disband the original when you’re ready.':
    '새 그룹 채팅이 만들어졌고 원래 그룹 채팅은 유지되었어요. {reason} 준비되면 원래 그룹을 해체해 주세요.',
  'The group chat was created, but {names} hasn’t joined yet. The group chat says why; use Retry there.':
    '그룹 채팅이 만들어졌지만 {names}님은 아직 참여하지 않았어요. 그룹 채팅에 이유가 표시돼요. 거기서 다시 시도를 사용해 주세요.',
  '{name} hasn’t joined this group chat yet.': '{name}님이 아직 이 그룹 채팅에 참여하지 않았어요.',
  '{name}’s access to this group chat ended. To invite it again, use Retry from a Desktop connected to its computer.':
    '{name}님의 이 그룹 채팅 접근이 끝났어요. 다시 초대하려면 그 컴퓨터에 연결된 Desktop에서 다시 시도를 사용해 주세요.',
  '{name}’s computer could not be reached. The next message to it will try again.':
    '{name}님의 컴퓨터에 접속하지 못했어요. 다음 메시지를 보낼 때 다시 시도해요.',
  'We couldn’t reconnect {name}. Check that Hermes is running on its computer, then try again.':
    '{name}님을 다시 연결하지 못했어요. 그 컴퓨터에서 Hermes가 실행 중인지 확인한 뒤 다시 시도해 주세요.',
  '{name} hasn’t joined: connect to the computer it runs on, then choose Retry.':
    '{name}님이 아직 참여하지 않았어요. 실행 중인 컴퓨터에 연결한 뒤 다시 시도를 눌러 주세요.',
  'Start new group chat without {name}': '{name}님 없이 새 그룹 채팅 시작',
  'Filter roster, {e} active': '목록 필터, {e}개 적용됨',
  'Failed: {e}': '실패: {e}'
})

// Function templates (each was `e => \`...\`` in the bundle). Anchored regex
// with capture groups in the same order as the source interpolation.
export const DATA_TEMPLATES = Object.freeze([
  // v.en
  { re: /^Runs on (.+?), including when this Desktop is closed\. Only text is sent to bots on other computers\.$/,
    format: a => `${selfName(a)}에서 실행돼요. 이 Desktop이 닫혀 있어도 계속돼요. 다른 컴퓨터의 봇에는 텍스트만 전송돼요.` },
  { re: /^Pick 2–(\d+) bots\.$/, format: a => `봇을 2–${a}개 골라 주세요.` },
  { re: /^Could not check (.+?)\. Make sure Hermes is running there, then retry\.$/,
    format: a => `${selfName(a)} 확인에 실패했어요. 그곳에서 Hermes가 실행 중인지 확인한 뒤 다시 시도해 주세요.` },
  { re: /^Hermes on (.+?) is too old to run group chats\. Update Hermes there, then retry\.$/,
    format: a => `${a}의 Hermes가 너무 오래되어 그룹 채팅을 실행할 수 없어요. 그곳에서 Hermes를 업데이트한 뒤 다시 시도해 주세요.` },
  { re: /^Hermes on (.+?) can’t seat bots from other computers yet\. Update Hermes there and run its gateway \(hermes gateway run\), then retry\.$/,
    format: a => `${a}의 Hermes는 아직 다른 컴퓨터의 봇을 받을 수 없어요. 그곳에서 Hermes를 업데이트하고 게이트웨이(hermes gateway run)를 실행한 뒤 다시 시도해 주세요.` },
  { re: /^(.+?) now runs a different Hermes installation than this bot came from\. Reconnect it, then retry\.$/,
    format: a => `${a}에서 이제 이 봇의 원래 Hermes와 다른 설치를 실행하고 있어요. 다시 연결한 뒤 재시도해 주세요.` },
  { re: /^(.+?) is offline — reconnect to change (.+?)’s groups\.$/,
    format: (a, b) => `${a} 오프라인 상태예요 — ${b}의 그룹을 바꾸려면 다시 연결해 주세요.` },
  { re: /^(.+?) is offline — reconnect to remove (.+?)\.$/,
    format: (a, b) => `${a} 오프라인 상태예요 — ${b}님을 빼려면 다시 연결해 주세요.` },
  { re: /^Members not saved: (.+?) did not take the change for (.+?)\. Nothing was changed; try again once it is reachable\.$/,
    format: (a, b) => `멤버를 저장하지 못했어요. ${a}에서 ${b}님의 변경을 받아들이지 않았어요. 아무것도 바뀌지 않았으니 연결할 수 있게 되면 다시 시도해 주세요.` },
  { re: /^Members not saved, and the change already made for (.+?) on (.+?) could not be undone: (.+?) may still have it\. The group chat shows what (.+?) last reported; reconnect it and check the members\.$/,
    format: (a, b, c, d) => `멤버를 저장하지 못했고, ${b}에서 ${a}님에게 이미 적용된 변경도 되돌리지 못했어요. ${c}에 아직 남아 있을 수 있어요. 그룹 채팅에는 ${d}이(가) 마지막으로 보고한 내용이 표시돼요. 다시 연결해서 멤버를 확인해 주세요.` },
  { re: /^These bots all live on (.+?)\. Add a bot from this connection, or switch to (.+?) to start a group of its bots\.$/,
    format: (a, b) => `이 봇들은 모두 ${a}에 있어요. 이 연결의 봇을 추가하거나, ${b}(으)로 전환해서 그곳 봇들로 그룹을 시작해 주세요.` },
  // y.en
  { re: /^Reply to (.+)$/, format: a => `${a}님에게 답장` },
  // b.en
  { re: /^(.+): too large \(max 15MB\)\.$/, format: a => `${a}: 너무 커요(최대 15MB).` },
  // C.en
  { re: /^Pick 2–(\d+) bots\. Local memberships sync through each bot profile; for bots on other computers, membership is saved in this group chat only\.$/,
    format: a => `봇을 2–${a}개 골라 주세요. 로컬 멤버십은 각 봇 프로필을 통해 동기화돼요. 다른 컴퓨터의 봇은 멤버십이 이 그룹 채팅에만 저장돼요.` },
  { re: /^Pick 2–(\d+) bots for “(.+)”\. The group chat, its history and its member sessions stay as they are\.$/,
    format: (a, b) => `“${b}”에 넣을 봇을 2–${a}개 골라 주세요. 그룹 채팅과 기록, 멤버 세션은 그대로 유지돼요.` },
  { re: /^This removes “(.+)” from its bots and clears the shared group chat history\. The bots and their individual chats are kept\.$/,
    format: a => `“${a}” 그룹을 봇들에서 떼어내고 공유 그룹 채팅 기록을 지워요. 봇과 각 봇의 개별 대화는 유지돼요.` },
  { re: /^A group chat needs between 2 and (\d+) bots$/, format: a => `그룹 채팅에는 봇이 2개에서 ${a}개 사이로 필요해요` },
  { re: /^Deleted group “(.+)”$/, format: a => `그룹 “${a}” 삭제됨` },
  { re: /^(\d+) global group chats?$/, format: a => `전역 그룹 채팅 ${a}개` },
  { re: /^No bots match “(.+)”$/, format: a => `“${a}”와 일치하는 봇이 없어요` },
  { re: /^New group chats start in the group composer\.$/, format: () => '새 그룹 채팅은 그룹 입력창에서 시작해요.' },
  { re: /^(.+?) added to “(.+)”$/, format: (a, b) => `“${b}”에 ${a} 추가됨` },
  { re: /^(.+?) removed from “(.+)”$/, format: (a, b) => `“${b}”에서 ${a} 제거됨` },
  { re: /^“(.+)” created with (\d+) bots?$/, format: (a, b) => `“${a}” 생성됨 (봇 ${b}개)` },
  { re: /^in (\d+)$/, format: a => `${a}개 그룹에 참여 중` },
  { re: /^(\d+) browser comments? added to (.+)\. Review the new thread draft before sending\.$/,
    format: (a, b) => `브라우저 댓글 ${a}개가 ${b}에 추가되었어요. 보내기 전에 새 스레드 초안을 검토해 주세요.` },
  { re: /^(\d+) bots?$/, format: a => `봇 ${a}개` },
  { re: /^(?:The bot is paused|All (\d+) bots are paused)$/, format: a => (a ? `봇 ${a}개 모두 일시 중지되었어요` : '봇이 일시 중지되었어요') },
  { re: /^(\d+) of (\d+) available$/, format: (a, b) => `${b}개 중 ${a}개 사용 가능` },
  { re: /^grouping from its (\d+) bots? and clears the shared group chat log\. (?:The bot itself and its per-group sessions are|The bots themselves and their per-group sessions are) kept\.$/,
    format: a => `그룹을 봇 ${a}개에서 없애고 공유 그룹 채팅 기록을 지워요. 봇 자체와 그룹별 세션은 유지돼요.` },
  { re: /^(.+) pinned to top$/, format: a => `${a} 맨 위에 고정됨` },
  { re: /^(.+) unpinned$/, format: a => `${a} 고정 해제됨` }
])

// ── connections-C4V3u2j1.js ─────────────────────────────────────────────────
export const CONN_LABELS = Object.freeze({
  'Checking version…': '버전 확인 중…',
  'Version unknown': '버전을 알 수 없어요',
  'Up to date': '최신 상태',
  'Update available': '업데이트 사용 가능',
  'Updated by Hermes Cloud': 'Hermes Cloud에서 업데이트함',
  'Update': '업데이트',
  'Updating…': '업데이트 중…',
  'Hermes updates and restarts on this machine. Chats running on it stop until it is back.':
    '이 컴퓨터에서 Hermes가 업데이트되고 다시 시작돼요. 돌아올 때까지 여기서 실행 중인 대화는 멈춰요.',
  'Update started': '업데이트를 시작했어요',
  'Couldn’t update this machine': '이 컴퓨터를 업데이트하지 못했어요',
  'This window': '이 창',
  'Update all': '모두 업데이트',
  'Update the machines that are out of date?': '뒤처진 컴퓨터를 모두 업데이트할까요?',
  'Hermes updates and restarts the machines that are out of date. Chats running on them stop until they are back.':
    '뒤처진 컴퓨터에서 Hermes가 업데이트되고 다시 시작돼요. 돌아올 때까지 그 컴퓨터에서 실행 중인 대화는 멈춰요.',
  'Every machine is up to date.': '모든 컴퓨터가 최신 상태예요.',
  'Couldn’t check, so it is left as is': '확인하지 못해서 그대로 두었어요'
})

export const CONN_TEMPLATES = Object.freeze([
  { re: /^Update available \(v(.+) → v(.+)\)$/, format: (a, b) => `업데이트 사용 가능 (v${a} → v${b})` },
  { re: /^Update (.+)\?$/, format: a => `${a} 업데이트할까요?` },
  { re: /^(.+): update available$/, format: a => `${a}: 업데이트 사용 가능` },
  { re: /^Currently on v(.+)\. Updating installs v(.+)\.$/, format: (a, b) => `현재 v${a} 사용 중이에요. 업데이트하면 v${b} 버전이 설치돼요.` },
  { re: /^Updates for (\d+) machines$/, format: a => `${a}대 컴퓨터의 업데이트` },
  { re: /^Update (\d+) machines?$/, format: a => `컴퓨터 ${a}대 업데이트` }
])

// ── main-CTuwzE1U.js ────────────────────────────────────────────────────────
export const MAIN_LABELS = Object.freeze({
  // tLe avatar / bot / editor / group / roster / screen / sections
  'Blob face — drawn from the agent’s name': '블롭 얼굴 — 에이전트 이름으로 그려요',
  'Pick a pet as this agent’s picture.': '에이전트 사진으로 쓸 펫을 골라 주세요.',
  'Agent': '에이전트',
  'Unlock — the face follows the agent’s name again': '잠금 해제 — 얼굴이 다시 에이전트 이름을 따라가요',
  'Agent is blocked — see its last message': '에이전트가 차단되었어요 — 마지막 메시지를 확인해 주세요',
  'Sign in again for this agent': '이 에이전트에 다시 로그인해 주세요',
  'Could not create the agent yet': '아직 에이전트를 만들지 못했어요',
  'Open the Agents pane and hit “New agent”.': '에이전트 창을 열고 “새 에이전트”를 누르세요.',
  'Delete agent?': '에이전트를 삭제할까요?',
  'Leave blank to generate from the agent’s name and description.': '비워 두면 에이전트 이름과 설명으로 만들어요.',
  'Edit agent': '에이전트 편집',
  'Could not load agent groups': '에이전트 그룹을 불러오지 못했어요',
  'What should this agent help with?': '이 에이전트는 어떤 일을 도와줄까요?',
  'Could not load agent': '에이전트를 불러오지 못했어요',
  'Could not load agent metadata': '에이전트 메타데이터를 불러오지 못했어요',
  'New agent': '새 에이전트',
  'Update Hermes Desktop to open another agent chat.': '다른 에이전트 대화를 열려면 Hermes Desktop을 업데이트해 주세요.',
  'Open agent chat': '에이전트 대화 열기',
  'Open agent chat in new tab': '새 탭에서 에이전트 대화 열기',
  'Open Machines': '컴퓨터 열기',
  'This agent lives on an older Hermes': '이 에이전트는 이전 버전 Hermes에 있어요',
  'Hermes couldn’t reach the computer this agent runs on': 'Hermes가 이 에이전트가 실행되는 컴퓨터에 연결하지 못했어요',
  'Update Hermes Desktop to chat with agents on other connections.': '다른 연결의 에이전트와 대화하려면 Hermes Desktop을 업데이트해 주세요.',
  // canonical.* (agent wording of data chunk group chat errors)
  'Group chat deleted': '그룹 채팅이 삭제되었어요',
  'We couldn’t confirm that the group chat was deleted. An agent’s computer may be asleep or offline. Try again once it’s back.':
    '그룹 채팅이 삭제되었는지 확인하지 못했어요. 에이전트의 컴퓨터가 절전 중이거나 오프라인일 수 있어요. 돌아오면 다시 시도해 주세요.',
  'Its work was stopped. A member’s computer isn’t answering. Reconnect that computer, then try deleting the group chat again.':
    '작업은 중지되었어요. 멤버의 컴퓨터가 응답하지 않아요. 그 컴퓨터에 다시 연결한 뒤 그룹 채팅 삭제를 다시 시도해 주세요.',
  'The agents in this group chat haven’t all confirmed they’ve stopped. Try deleting the group chat again once they have. For a waiting turn, use Retry or Discard if offered in the group chat.':
    '이 그룹 채팅의 에이전트들이 모두 중지되었음을 확인하지 않았어요. 확인되면 그룹 채팅 삭제를 다시 시도해 주세요. 기다리는 턴은 그룹 채팅에 제안되는 다시 시도나 버리기를 사용해 주세요.',
  'The group chat may still be working, but one of its agents is no longer configured on the computer running the group chat. Add that agent back to hosted_rooms.profiles so its Stop can be confirmed, then try deleting the group chat again.':
    '그룹 채팅이 아직 작업 중일 수 있지만, 그룹 채팅을 실행하는 컴퓨터에 에이전트 하나가 더 이상 설정되어 있지 않아요. 중지를 확인할 수 있도록 그 에이전트를 hosted_rooms.profiles에 다시 추가한 뒤 그룹 채팅 삭제를 다시 시도해 주세요.',
  'The group chat couldn’t be deleted yet. Wait a moment, check the group chat, then try deleting it again if needed.':
    '아직 그룹 채팅을 삭제하지 못했어요. 잠시 기다렸다가 그룹 채팅을 확인하고, 필요하면 삭제를 다시 시도해 주세요.',
  'Its work was stopped. A member cannot remove its access to this group chat. Update Hermes on that member’s computer, then try deleting the group chat again.':
    '작업은 중지되었어요. 멤버가 이 그룹 채팅에 대한 접근 권한을 스스로 뺄 수 없어요. 그 멤버의 컴퓨터에 있는 Hermes를 업데이트한 뒤 그룹 채팅 삭제를 다시 시도해 주세요.',
  'Hermes must be running on the computer that runs this group chat to stop its agents and remove their access. Start or reconnect Hermes there, then try deleting the group chat again.':
    '그룹 채팅의 에이전트를 멈추고 접근 권한을 빼려면 그룹 채팅을 실행하는 컴퓨터에서 Hermes가 실행 중이어야 해요. 그곳에서 Hermes를 시작하거나 다시 연결한 뒤 그룹 채팅 삭제를 다시 시도해 주세요.',
  'A group chat hosted on this machine needs distinct agents with unique handles; @all and @everyone are reserved.':
    '이 컴퓨터에서 호스팅되는 그룹 채팅에는 핸들이 겹치지 않는 서로 다른 에이전트가 필요해요. @all과 @everyone은 예약되어 있어요.',
  'Hermes refused this group chat, so it may have been changed or removed somewhere else. Try again to start a new one.':
    'Hermes가 이 그룹 채팅을 거부했어요. 다른 곳에서 변경되거나 삭제되었을 수 있어요. 새로 시작하려면 다시 시도해 주세요.',
  'A group chat hosted on this machine needs two to six agents.': '이 컴퓨터에서 호스팅되는 그룹 채팅에는 에이전트가 두 명에서 여섯 명까지 필요해요.',
  'A group chat hosted on this machine can only seat agents on this connection.': '이 컴퓨터에서 호스팅되는 그룹 채팅에는 이 연결의 에이전트만 참여할 수 있어요.',
  'Hermes couldn’t create this group chat.': 'Hermes가 이 그룹 채팅을 만들지 못했어요.',
  'Hermes didn’t answer, so this group chat may already exist. Try again to open it. It won’t be created twice.':
    'Hermes가 응답하지 않아서 이 그룹 채팅이 이미 있을 수 있어요. 다시 시도해서 열어 보세요. 두 번 만들어지지는 않아요.',
  'Side effects may already have occurred. Discarding does not undo them. For an agent on another computer, Discard waits for that computer to confirm the turn has stopped or never started.':
    '이미 부작용이 발생했을 수 있어요. 버려도 되돌려지지 않아요. 다른 컴퓨터의 에이전트면 그 컴퓨터가 턴이 중지되었거나 시작되지 않았음을 확인할 때까지 버리기가 기다려요.',
  'This group chat isn’t available. Update Hermes on the machine that hosts it, or reconnect to that machine.':
    '이 그룹 채팅을 사용할 수 없어요. 호스팅하는 컴퓨터의 Hermes를 업데이트하거나 그 컴퓨터에 다시 연결해 주세요.',
  'Group chats can’t open here right now: group chats aren’t running on this connection’s machine. Restart or update Hermes on that machine, then try again. Nothing is lost: earlier messages stay where they are.':
    '지금은 여기서 그룹 채팅을 열 수 없어요. 이 연결의 컴퓨터에서 그룹 채팅이 실행되고 있지 않아요. 그 컴퓨터의 Hermes를 다시 시작하거나 업데이트한 뒤 시도해 주세요. 아무것도 사라지지 않아요. 이전 메시지는 그대로 남아 있어요.',
  'Couldn’t reach this connection’s machine to open this group chat. Check that Hermes is running there and that you’re connected, then try again. Nothing is lost: earlier messages stay where they are.':
    '이 그룹 채팅을 열려고 이 연결의 컴퓨터에 접속하지 못했어요. 그곳에서 Hermes가 실행 중이고 연결되어 있는지 확인한 뒤 다시 시도해 주세요. 아무것도 사라지지 않아요. 이전 메시지는 그대로 남아 있어요.',
  'Desktop ran this group chat itself, so it can’t continue on this machine. Start a new group with the same agents: it keeps working when Desktop is closed. Earlier messages aren’t copied into it.':
    'Desktop이 이 그룹 채팅을 직접 실행했기 때문에 이 컴퓨터에서는 계속할 수 없어요. 같은 에이전트들로 새 그룹을 시작하세요. Desktop이 닫혀 있어도 계속 동작해요. 이전 메시지는 복사되지 않아요.',
  'Desktop ran this group chat itself, so it can’t continue on this machine, and these agents can’t form a group chat hosted on this machine as they are (the reason is below). Start a new group chat and choose its agents. Earlier messages aren’t copied into it.':
    'Desktop이 이 그룹 채팅을 직접 실행했기 때문에 이 컴퓨터에서는 계속할 수 없고, 지금 상태의 에이전트들로는 이 컴퓨터에서 호스팅되는 그룹 채팅을 만들 수 없어요(이유는 아래에 있어요). 새 그룹 채팅을 시작하고 에이전트를 골라 주세요. 이전 메시지는 복사되지 않아요.',
  'This group chat can’t continue here: it has agents on other computers, and a group chat hosted on this machine seats agents from one connection only. Switch to the connection where those agents run and start a group there, or start a new group chat with agents from this connection. Earlier messages aren’t copied into a new group.':
    '이 그룹 채팅은 여기서 계속할 수 없어요. 다른 컴퓨터의 에이전트가 있고, 이 컴퓨터에서 호스팅되는 그룹 채팅에는 한 연결의 에이전트만 참여할 수 있기 때문이에요. 그 에이전트들이 실행되는 연결로 전환해서 거기서 그룹을 시작하거나, 이 연결의 에이전트들로 새 그룹 채팅을 시작해 주세요. 이전 메시지는 새 그룹으로 복사되지 않아요.',
  'A new group chat starts with the other agents. The original ends only after they all join and every original member confirms Stop and access revocation. If either step fails, both group chats stay. Earlier messages aren’t copied. Using this action again after creation makes another group chat.':
    '새 그룹 채팅은 다른 에이전트들과 시작돼요. 원래 그룹 채팅은 모두 참여하고 원래 멤버 전원이 중지와 접근 권한 회수를 확인한 뒤에만 끝나요. 둘 중 하나라도 실패하면 두 그룹 채팅이 모두 유지돼요. 이전 메시지는 복사되지 않아요. 만든 뒤 이 작업을 다시 사용하면 또 다른 그룹 채팅이 만들어져요.',
  'Use Retry for these agents in the new group chat.': '새 그룹 채팅에서 이 에이전트들은 다시 시도를 눌러 주세요.',
  'Hermes didn’t answer in time. It may be waiting for an agent’s computer. Choose Refresh to try again.':
    'Hermes가 제시간에 응답하지 않았어요. 에이전트의 컴퓨터를 기다리고 있을 수 있어요. 새로 고침을 눌러 다시 시도해 주세요.',
  'The agent is blocked': '에이전트가 차단되었어요',
  'Hermes on the agent’s machine restarted': '에이전트의 컴퓨터에 있는 Hermes가 다시 시작되었어요',
  'The agent is unavailable': '에이전트를 사용할 수 없어요',
  'The agents could not be started': '에이전트를 시작하지 못했어요',
  'The agent is offline': '에이전트가 오프라인 상태예요',
  'Too many agents are running': '실행 중인 에이전트가 너무 많아요',
  'The agent is busy': '에이전트가 사용 중이에요',
  'The agent could not access its credentials': '에이전트가 자격 증명에 접근하지 못했어요',
  'Hermes refused this message. Edit it and send again.': 'Hermes가 이 메시지를 거부했어요. 수정한 뒤 다시 보내 주세요.',
  'the agent didn’t answer in time': '에이전트가 제시간에 답하지 않았어요',
  // cron
  'What this schedule runs, and when it runs next.': '이 예약이 무엇을 실행하고 다음에 언제 실행되는지 보여줘요.',
  'Schedules exist for this agent but none have its tag. Name a schedule "[bot:<name>] …" to show it here, or see them in Schedules below.':
    '이 에이전트의 예약이 있지만 이 에이전트 태그가 붙은 예약은 없어요. 예약 이름을 "[bot:<name>] …" 형식으로 지으면 여기에 표시돼요. 아니면 아래 예약에서 확인해 주세요.',
  'Schedule instruction cannot contain NUL (U+0000).': '예약 지시문에는 NUL(U+0000)을 넣을 수 없어요.',
  'Paused for security: delete and recreate this legacy schedule before running it again.':
    '보안을 위해 일시 중지되었어요. 이 예전 방식 예약은 삭제하고 다시 만든 뒤 실행해 주세요.',
  'Schedule name cannot contain NUL (U+0000).': '예약 이름에는 NUL(U+0000)을 넣을 수 없어요.',
  'This agent has to appear in the roster first.': '이 에이전트가 먼저 목록에 나타나야 해요.',
  'Could not refresh schedules. Showing the last list we had.': '예약을 새로 고침하지 못했어요. 마지막으로 받은 목록을 보여드려요.',
  'Untitled schedule': '제목 없는 예약',
  // crossGateway
  'A selected agent’s computer isn’t connected. Reconnect it, then retry.': '선택한 에이전트의 컴퓨터가 연결되어 있지 않아요. 다시 연결한 뒤 재시도해 주세요.',
  // editor
  'Clone from agent': '에이전트에서 복제',
  'Fresh agent (bundled skills)': '새 에이전트(기본 포함 스킬)',
  'Full configuration needs a newer Hermes version (update Hermes, then restart it).':
    '전체 설정은 최신 Hermes 버전이 필요해요(Hermes를 업데이트한 뒤 다시 시작해 주세요).',
  'machine default': '컴퓨터 기본값',
  'Inherit (launch agent)': '상속(실행 에이전트)',
  'inherited from launch agent': '실행 에이전트에서 상속됨',
  'Configured servers copy from the main agent. Add another server from Connections or with `hermes mcp add`.':
    '설정된 서버는 기본 에이전트에서 복사돼요. 다른 서버는 연결 화면이나 `hermes mcp add`로 추가하세요.',
  'Name the agent first — a draft agent is created when you open this tab (discarded if you cancel).':
    '먼저 에이전트 이름을 지어 주세요 — 이 탭을 열면 초안 에이전트가 만들어지고, 취소하면 버려져요.',
  'Capability catalog needs a newer Hermes version (update Hermes, then restart it).':
    '기능 카탈로그는 최신 Hermes 버전이 필요해요(Hermes를 업데이트한 뒤 다시 시작해 주세요).',
  'No image model available. If you just enabled one (or updated Hermes), restart Hermes: Ctrl+K → "Restart Hermes".':
    '사용할 수 있는 이미지 모델이 없어요. 방금 이미지 모델을 켰거나 Hermes를 업데이트했다면 Hermes를 다시 시작해 주세요: Ctrl+K → "Hermes 다시 시작".',
  'Share keys & accounts with the main agent': '기본 에이전트와 키 및 계정 공유',
  'Logins stay shared with the main agent (not copied), so token refreshes never invalidate each other. If the new agent starts from another agent that has its own logins (the agent it clones, or, for a fresh agent, the named agent creating it), it gets a copy of those instead. API keys are copied either way. Uncheck for an isolated copy. Subscription logins that can’t be copied are read from the main agent instead, unless the copy has its own saved login for that provider.':
    '로그인은 기본 에이전트와 공유되고 복사되지 않아서 서로의 토큰 갱신이 충돌하지 않아요. 새 에이전트가 자체 로그인을 가진 다른 에이전트에서 시작되면(복제한 에이전트, 새 에이전트라면 만들도록 지정한 에이전트) 그 로그인의 복사본을 대신 받아요. API 키는 어느 경우든 복사돼요. 분리된 복사본을 원하면 선택을 해제하세요. 복사할 수 없는 구독 로그인은 복사본에 해당 제공자의 저장된 로그인이 없으면 기본 에이전트에서 읽어요.',
  // group
  'Delete group chat?': '그룹 채팅을 삭제할까요?',
  'Delete group chat': '그룹 채팅 삭제',
  'Group chat deleted': '그룹 채팅이 삭제되었어요',
  'This deletes “': '이 작업은 “',
  '” and its shared chat history. Your agents and their individual chats are kept.':
    '”과 공유 대화 기록을 지워요. 내 에이전트와 각자의 대화는 유지돼요.',
  'Agent in this group chat': '이 그룹 채팅의 에이전트',
  'An agent': '어떤 에이전트',
  "couldn't start — too many agents running": '시작하지 못했어요 — 실행 중인 에이전트가 너무 많아요',
  'Attach files — every responding agent sees them': '파일 첨부 — 응답하는 모든 에이전트가 볼 수 있어요',
  'Say something — every agent in this group chat sees your message.': '무엇이든 말해 주세요 — 이 그룹 채팅의 모든 에이전트가 메시지를 봐요.',
  'No agents yet — create one first.': '아직 에이전트가 없어요 — 먼저 하나 만들어 주세요.',
  'None of your agents can join a group chat here yet:': '아직 이곳의 그룹 채팅에 참여할 수 있는 에이전트가 없어요:',
  'These agents can’t join a group chat here:': '이 에이전트들은 이곳의 그룹 채팅에 참여할 수 없어요:',
  'No agents picked yet': '아직 고른 에이전트가 없어요',
  'Hermes on this machine doesn’t seat it in group chats — it isn’t served here, or it’s being retired':
    '이 컴퓨터의 Hermes는 이 에이전트를 그룹 채팅에 넣지 않아요 — 여기서 제공되지 않거나 종료 중이에요',
  'Drop to attach — every responding agent sees it': '끌어다 놓으면 첨부돼요 — 응답하는 모든 에이전트가 봐요',
  'Every agent in the group chat': '그룹 채팅의 모든 에이전트',
  'Mention a paused agent or send @all resume to release them.': '일시 중지된 에이전트를 멘션하거나 @all resume을 보내면 풀려요.',
  'An agent can join multiple group chats. Memberships sync to every machine.': '에이전트는 여러 그룹 채팅에 참여할 수 있어요. 멤버십은 모든 컴퓨터에 동기화돼요.',
  'An agent in this group chat needs your input': '이 그룹 채팅의 에이전트가 응답을 기다려요',
  'No agents in this group chat': '이 그룹 채팅에 에이전트가 없어요',
  'Search agents to add': '추가할 에이전트 검색',
  'Search agents to add…': '추가할 에이전트 검색…',
  'Sending to this group chat requires its connection, agent and group chat ID': '이 그룹 채팅에 보내려면 연결, 에이전트, 그룹 채팅 ID가 필요해요',
  'Slash commands are not supported in group chats. Open an individual agent chat to use them.':
    '그룹 채팅에서는 슬래시 명령을 지원하지 않아요. 개별 에이전트 대화에서 사용해 주세요.',
  // roster
  'All machines': '모든 컴퓨터',
  'All agents are hidden': '모든 에이전트가 숨겨져 있어요',
  'Agents and group chats': '에이전트와 그룹 채팅',
  'Agents only': '에이전트만',
  'Current machine': '현재 컴퓨터',
  'Create your first agent.': '첫 에이전트를 만들어 보세요.',
  'No agents yet': '아직 에이전트가 없어요',
  'Machine removed': '컴퓨터가 제거되었어요',
  'Loading machine agents': '컴퓨터의 에이전트 불러오는 중',
  'New agent or group chat': '새 에이전트 또는 그룹 채팅',
  'No hidden agents match these filters.': '이 필터와 일치하는 숨긴 에이전트가 없어요.',
  'No agents or group chats match these filters.': '이 필터와 일치하는 에이전트나 그룹 채팅이 없어요.',
  'Search agents and group chats': '에이전트와 그룹 채팅 검색',
  'Search agents and group chats…': '에이전트와 그룹 채팅 검색…',
  'Show hidden agents': '숨긴 에이전트 표시',
  'Agents': '에이전트',
  'Waiting for the machine connection… (remote machines can take a few seconds; retries automatically)':
    '컴퓨터 연결을 기다리는 중…(원격 컴퓨터는 몇 초 걸릴 수 있으며 자동으로 다시 시도해요)',
  // screen
  'Agent is in control': '에이전트가 조작 중',
  'Auto-open Screen': 'Screen 자동 열기',
  'Runs on the machine as the user Hermes runs as; sudo is asked for once, through Hermes.':
    '컴퓨터에서 Hermes가 실행되는 사용자로 실행돼요. sudo는 Hermes를 통해 한 번만 요청해요.',
  'Hermes Cloud includes Screen on agents with 8 GB of memory or more. It can’t be installed on a smaller agent.':
    'Hermes Cloud는 메모리 8GB 이상인 에이전트에 Screen을 포함해요. 더 작은 에이전트에는 설치할 수 없어요.',
  'Screen isn’t included on this agent': '이 에이전트에는 Screen이 포함되지 않았어요',
  'Agent screens need a secure connection. Open the Webapp over HTTPS, or through an SSH tunnel to 127.0.0.1, to view this one.':
    '에이전트 화면은 보안 연결이 필요해요. 이 화면을 보려면 HTTPS로 Webapp을 열거나 127.0.0.1로 SSH 터널을 통해 접속해 주세요.',
  'No supported package manager (apt, dnf, pacman) was found on the machine.': '컴퓨터에서 지원되는 패키지 관리자(apt, dnf, pacman)를 찾지 못했어요.',
  'The machine needs TigerVNC and the Xfce core to give this agent a screen. Run on the machine:':
    '이 에이전트에 화면을 주려면 컴퓨터에 TigerVNC와 Xfce core가 필요해요. 컴퓨터에서 실행하세요:',
  'Update Hermes Desktop to open agent screens.': '에이전트 화면을 열려면 Hermes Desktop을 업데이트해 주세요.',
  'Update the agent’s Hermes to use Screen': 'Screen을 사용하려면 에이전트의 Hermes를 업데이트해 주세요',
  'Live · agent in control': '실시간 · 에이전트가 조작 중',
  'Start this agent’s desktop to watch what it does and take over when it needs you.':
    '이 에이전트의 데스크톱을 시작해서 하는 일을 지켜보고, 필요할 때 직접 조작하세요.',
  'Agent screens run on Linux machines. This agent uses the machine’s own display.': '에이전트 화면은 Linux 컴퓨터에서 실행돼요. 이 에이전트는 컴퓨터의 기본 디스플레이를 사용해요.',
  'No agent screen on this host': '이 호스트에는 에이전트 화면이 없어요',
  // sections
  'Drag agents here': '여기로 에이전트를 끌어다 놓으세요',
  'Drop agents here · double-click to rename': '여기에 에이전트를 놓으세요 · 두 번 클릭하면 이름을 바꿔요',

  // Cr #1 — chat branches
  'Branched from': '분기 원본:',
  'Untitled chat': '제목 없는 대화',

  // Cr #2 — tray / notifications / rename splash
  'Sessions': '세션',
  'Profiles': '프로필',
  'Artifacts': '아티팩트',
  'Cron jobs': '크론 작업',
  'Gateways': '게이트웨이',
  'Notifications': '알림',
  'Something new': '새 소식',
  'Nothing new right now.': '지금은 새 소식이 없어요.',
  'Mark all read': '모두 읽음 처리',
  'Dismiss notification': '알림 닫기',
  'Close tray': '알림함 닫기',
  'App updates': '앱 업데이트',
  'From Hermes': 'Hermes에서',
  'opens in a new tab': '새 탭에서 열림',
  'Open introduction': '소개 열기',
  'Hermes got a new look': 'Hermes가 새 모습이 되었어요',
  'See the new names and where your work lives': '새 이름과 작업이 있는 곳을 확인해 보세요',
  'Install when you’re ready': '준비되면 설치하세요',
  'Hermes on your phone': '휴대폰에서 Hermes',
  'Scan with your phone camera to get the app for iOS or Android.': '휴대폰 카메라로 스캔해서 iOS 또는 Android 앱을 받으세요.',
  'Get the app': '앱 받기',
  'Chat with your agents from your phone. Your plan includes Hermes Cloud: copy your agents there and they’re always on, ready in the app.':
    '휴대폰에서 에이전트와 대화하세요. 요금제에 Hermes Cloud가 포함되어 있으면 에이전트를 그곳에 복사해서 항상 켜 두고 앱에서 바로 쓸 수 있어요.',
  'Transfer your agents to Hermes Cloud': '에이전트를 Hermes Cloud로 옮기기',
  'QR code to download the Hermes mobile app': 'Hermes 모바일 앱 다운로드 QR 코드',
  'Update ready': '업데이트 준비됨',
  'A new version of Hermes is ready': '새 Hermes 버전이 준비되었어요',
  'It loads when you start a new chat. Nothing you’re doing is lost.': '새 대화를 시작하면 불러와요. 하던 작업은 잃지 않아요.',
  'A new Hermes is ready. It loads when you start a new chat.': '새 Hermes가 준비되었어요. 새 대화를 시작하면 불러와요.',
  'Refresh now': '지금 새로 고침',
  'Later': '나중에',
  'Welcome back / What moved': '다시 만나요 / 무엇이 바뀌었나요',
  'New names, familiar concepts. Select a row to find its new home.': '새 이름, 익숙한 개념이에요. 행을 선택하면 새 위치를 알려드려요.',
  'What was renamed': '이름이 바뀐 것',
  'Each chat sits under the agent that ran it': '각 대화는 실행한 에이전트 아래에 있어요',
  'Your experts, with their settings and memory': '설정과 기억을 갖춘 나만의 전문가',
  'Everything your agents make': '에이전트가 만드는 모든 것',
  'Tasks that keep running on a schedule': '예약에 따라 계속 실행되는 작업',
  'Where your agents run': '에이전트가 실행되는 곳',
  'Click a navigation item or press Esc to close. Reopen from Notifications.': '탐색 항목을 클릭하거나 Esc를 눌러 닫으세요. 알림에서 다시 열 수 있어요.',

  // Cr #3 — usage stats prompt
  'Share usage stats?': '사용 통계를 공유할까요?',
  'Help improve your experience by sharing Hermes usage.': 'Hermes 사용 데이터를 공유해서 경험 개선을 도와주세요.',
  'Details': '자세히',
  'Share with Nous': 'Nous에 공유',
  'No thanks': '사양할게요',
  'Move to notifications': '알림으로 옮기기',
  'Help improve Hermes': 'Hermes 개선 돕기',
  'Share usage stats so we can find bugs and see what works. Your chats and files are never shared.':
    '사용 통계를 공유해 버그를 찾고 무엇이 잘 되는지 확인하도록 도와주세요. 대화와 파일은 절대 공유되지 않아요.',
  'Includes your Desktop layout, sidebar style and spacing, even at defaults. Sent once a day with a random ID. Turn it off anytime in Settings.':
    '기본값이라도 Desktop 레이아웃, 사이드바 스타일과 간격이 포함돼요. 무작위 ID와 함께 하루 한 번 전송돼요. 설정에서 언제든 끌 수 있어요.',
  'See what’s shared': '무엇이 공유되는지 보기',
  'Share stats': '통계 공유',
  'Help improve Hermes. Your chats and files are never shared.': 'Hermes 개선을 도와주세요. 대화와 파일은 절대 공유되지 않아요.',
  'Review': '검토',
  'Clear': '지우기',

  // Cr #4 — status bar reorder
  'Collapse status bar': '상태 표시줄 접기',
  'Open status bar': '상태 표시줄 열기',
  'Reset order': '순서 초기화',
  'To move this item, press Space or Enter. Use the arrow keys to move it, Space or Enter to drop it, or Escape to cancel.':
    '이 항목을 옮기려면 Space 또는 Enter를 누르세요. 화살표 키로 이동하고, Space 또는 Enter로 놓고, Escape로 취소해요.',

  // Cr #5 — projects
  'New chat': '새 대화',
  'Add folder…': '폴더 추가…',
  'Attach folder…': '폴더 첨부…',
  'Choosing folder…': '폴더 선택 중…',
  'Remove folder': '폴더 제거',
  'Delete project': '프로젝트 삭제',
  'Create a new project': '새 프로젝트 만들기',
  'Launch prep': '출시 준비',
  'Undo': '실행 취소',
  'Folder': '폴더',
  'Optional': '선택 사항',
  'New chats in this project start in this folder with Git and file tools attached.':
    '이 프로젝트의 새 대화는 이 폴더에서 시작하고 Git과 파일 도구가 연결돼요.',
  'Creating…': '만드는 중…',
  'Create and move': '만들고 옮기기',
  'Create project': '프로젝트 만들기',
  'Sync': '동기화',
  'Syncing…': '동기화 중…',
  'All local project filings were already synced or no longer apply.': '로컬 프로젝트 분류는 이미 모두 동기화되었거나 더 이상 적용되지 않아요.',

  // Cr #6 — new session menu
  'New chat in': '새 대화:',
  'Start blank chat': '빈 대화 시작',
  'Uses the default agent on this machine.': '이 컴퓨터의 기본 에이전트를 사용해요.'
})

// Strings whose source has no literal English left to act on are skipped:
//   brand/model/path strings, bare version prefixes and counts with no words.
export const SKIPPED = Object.freeze({
  // already owned by sibling plugins (whole-text matchers, same Korean intent)
  'You': 'ko-settings-pages',
  'Scheduled': 'ko-settings-pages',
  'Open': 'ko-settings-pages',
  'Dismiss': 'ko-settings-pages',
  'Let’s get to work': 'ko-settings-pages',
  'Not now': 'ko-settings-pages',
  'Machines': 'ko-lib-dialogs',
  'New chat with this agent': 'ko-lib-dialogs',
  'Create agent': 'ko-lib-dialogs',
  'Unread': 'ko-lib-dialogs',
  'Name': 'ko-lib-dialogs',
  // no translatable words
  'v${e}': 'version label, unchanged',
  '${e}+': 'count suffix, unchanged',
  'Branched from ': 'empty after prefix (branchedFrom.after)'
})

export const MAIN_PATTERNS = Object.freeze({
  'The new group chat was created and the original group chat has been kept. {reason} Delete the original group chat when you’re ready.':
    '새 그룹 채팅이 만들어졌고 원래 그룹 채팅은 유지되었어요. {reason} 준비되면 원래 그룹 채팅을 삭제해 주세요.',
  'Agents on other connections: {connections}': '다른 연결의 에이전트: {connections}',
  '{name} can’t join this group chat: its computer’s agent settings changed since the group chat was created. Start a new group chat to include it.':
    '{name}님은 이 그룹 채팅에 참여할 수 없어요. 그룹 채팅을 만든 뒤 그 컴퓨터의 에이전트 설정이 바뀌었어요. 포함하려면 새 그룹 채팅을 시작해 주세요.',
  '{connection} can’t host an agent for a group chat on another computer yet. {reason}':
    '{connection}에서는 아직 다른 컴퓨터의 그룹 채팅용 에이전트를 호스팅할 수 없어요. {reason}'
})

export const MAIN_TEMPLATES = Object.freeze([
  // tLe
  { re: /^(.+) hidden — use the eye button in the Agents header to see hidden agents$/,
    format: a => `${a} 숨김 — 숨긴 에이전트를 보려면 에이전트 헤더의 눈 버튼을 누르세요` },
  { re: /^(.+)’s chat \(agent responds\)$/, format: a => `${a}의 대화 (에이전트가 응답)` },
  { re: /^Runs on (.+?), including when this Desktop is closed\. Only text is sent to agents on other computers\.$/,
    format: a => `${selfName(a)}에서 실행돼요. 이 Desktop이 닫혀 있어도 계속돼요. 다른 컴퓨터의 에이전트에는 텍스트만 전송돼요.` },
  { re: /^Hermes on (.+?) can’t seat agents from other computers yet\. Update Hermes there and run its gateway \(hermes gateway run\), then retry\.$/,
    format: a => `${a}의 Hermes는 아직 다른 컴퓨터의 에이전트를 받을 수 없어요. 그곳에서 Hermes를 업데이트하고 게이트웨이(hermes gateway run)를 실행한 뒤 다시 시도해 주세요.` },
  { re: /^(.+?) now runs a different Hermes installation than this agent came from\. Reconnect it, then retry\.$/,
    format: a => `${a}에서 이제 이 에이전트의 원래 Hermes와 다른 설치를 실행하고 있어요. 다시 연결한 뒤 재시도해 주세요.` },
  { re: /^Pick 2–(\d+) agents\.$/, format: a => `에이전트를 2–${a}개 골라 주세요.` },
  { re: /^These agents all live on (.+?)\. Add an agent from this connection, or switch to (.+?) to start a group of its agents\.$/,
    format: (a, b) => `이 에이전트들은 모두 ${a}에 있어요. 이 연결의 에이전트를 추가하거나, ${b}(으)로 전환해서 그곳 에이전트들로 그룹을 시작해 주세요.` },
  { re: /^Clone from agent \(on (.+)\)$/, format: a => `에이전트에서 복제(${a})` },
  { re: /^“(.+)” added on (.+)$/, format: (a, b) => `“${a}” 추가됨 (${b})` },
  { re: /^“(.+)” added$/, format: a => `“${a}” 추가됨` },
  { re: /^The agent is created on (.+?) and appears in the roster as a Connections agent\. Chat routes to that machine\.$/,
    format: a => `에이전트가 ${a}에 만들어지고 목록에 연결 에이전트로 표시돼요. 대화는 그 컴퓨터로 연결돼요.` },
  { re: /^Share keys & accounts with the default agent on (.+)$/, format: a => `${a}의 기본 에이전트와 키 및 계정 공유` },
  { re: /^Delete group chat “(.+)”$/, format: a => `그룹 채팅 “${a}” 삭제` },
  { re: /^Group chat “(.+)” deleted$/, format: a => `그룹 채팅 “${a}” 삭제됨` },
  { re: /^(?:The agent is paused|All (\d+) agents are paused)$/, format: a => (a ? `에이전트 ${a}명 모두 일시 중지되었어요` : '에이전트가 일시 중지되었어요') },
  { re: /^Pick 2–(\d+) agents\. Local memberships sync through each agent; for agents on other computers, membership is saved in this group chat only\.$/,
    format: a => `에이전트를 2–${a}개 골라 주세요. 로컬 멤버십은 각 에이전트를 통해 동기화돼요. 다른 컴퓨터의 에이전트는 멤버십이 이 그룹 채팅에만 저장돼요.` },
  { re: /^“(.+)” created with (\d+) agents?$/, format: (a, b) => `“${a}” 생성됨 (에이전트 ${b}명)` },
  { re: /^This removes “(.+)” from its agents and clears the shared group chat history\. The agents and their individual chats are kept\.$/,
    format: a => `“${a}” 그룹을 에이전트들에서 떼어내고 공유 그룹 채팅 기록을 지워요. 에이전트와 각자의 개별 대화는 유지돼요.` },
  { re: /^Pick 2–(\d+) agents for “(.+)”\. The group chat, its history and its member sessions stay as they are\.$/,
    format: (a, b) => `“${b}”에 넣을 에이전트를 2–${a}개 골라 주세요. 그룹 채팅과 기록, 멤버 세션은 그대로 유지돼요.` },
  { re: /^(\d+) agents?$/, format: a => `에이전트 ${a}명` },
  { re: /^A group chat needs between 2 and (\d+) agents$/, format: a => `그룹 채팅에는 에이전트가 2명에서 ${a}명 사이로 필요해요` },
  { re: /^No agents match “(.+)”$/, format: a => `“${a}”와 일치하는 에이전트가 없어요` },
  { re: /^(.+) has no members to send to — add an agent, or reopen the group chat if members are still loading\.$/,
    format: a => `${a}에는 보낼 멤버가 없어요 — 에이전트를 추가하거나, 멤버를 아직 불러오는 중이면 그룹 채팅을 다시 열어 주세요.` },
  { re: /^No agents or group chats match these filters on (.+)$/, format: a => `${a}에서 이 필터와 일치하는 에이전트나 그룹 채팅이 없어요` },
  { re: /^No agents or group chats match “(.+)” on (.+)$/, format: (a, b) => `${b}에서 “${a}”와 일치하는 에이전트나 그룹 채팅이 없어요` },
  { re: /^No agents or group chats match “(.+)”$/, format: a => `“${a}”와 일치하는 에이전트나 그룹 채팅이 없어요` },
  { re: /^Roster unavailable: (.+?)\. If your Hermes version predates profiles\.list, update Hermes and restart it\.$/,
    format: a => `목록을 사용할 수 없어요: ${a}. 사용 중인 Hermes 버전이 profiles.list보다 오래되었으면 Hermes를 업데이트하고 다시 시작해 주세요.` },
  { re: /^Your sandbox still runs (.+?), which has no desktop\. Switching to (.+?) recreates the container the next time the agent uses its terminal: files in \/root and \/workspace stay on this machine, packages installed inside the container are reinstalled on demand\.$/,
    format: (a, b) => `샌드박스가 아직 ${a}에서 실행 중이고 데스크톱이 없어요. ${b}(으)로 전환하면 에이전트가 다음에 터미널을 사용할 때 컨테이너가 다시 만들어져요. \/root와 \/workspace의 파일은 이 컴퓨터에 남고, 컨테이너 안에 설치한 패키지는 필요할 때 다시 설치돼요.` },
  { re: /^Deleted “(.+)” — (\d+) agents? moved to Unassigned$/, format: (a, b) => `“${a}” 삭제됨 — 에이전트 ${b}명이 미할당으로 이동했어요` },
  { re: /^Deleted “(.+)”$/, format: a => `“${a}” 삭제됨` },
  // Cr #1
  { re: /^(?:1 more branch|(\d+) more branches)$/, format: a => `브랜치 ${a ?? 1}개 더` },
  { re: /^branch of (.+)$/, format: a => `${a}의 브랜치` },
  { re: /^Open parent chat: (.+)$/, format: a => `상위 대화 열기: ${a}` },
  // Cr #2
  { re: /^Dismiss notification: (.+)$/, format: a => `알림 닫기: ${a}` },
  { re: /^(\d+) notifications?$/, format: a => `알림 ${a}개` },
  { re: /^(.+) · finished (.+)$/, format: (a, b) => `${a} · ${b}에 완료` },
  { re: /^(.+), now (.+)$/, format: (a, b) => (a.length > 60 || b.length > 60 ? null : `${a} → 이제 ${b}`) },
  { re: /^Formerly (.+)$/, format: a => `이전 이름: ${a}` },
  // Cr #5
  { re: /^New chat in (.+)$/, format: a => `${a}에서 새 대화` },
  { re: /^Project actions: (.+)$/, format: a => `프로젝트 작업: ${a}` },
  { re: /^Rename (.+)$/, format: a => (GENERIC_NOUN.test(a) ? null : `${a} 이름 바꾸기`) },
  { re: /^Delete “(.+)”\?$/, format: a => `“${a}” 삭제할까요?` },
  { re: /^Attached folder to (.+)\.$/, format: a => `${a}에 폴더를 첨부했어요.` },
  { re: /^(.+) deleted\.$/, format: a => (GENERIC_NOUN.test(a) ? null : `${a} 삭제했어요.`) },
  { re: /^(.+) created\.$/, format: a => (GENERIC_NOUN.test(a) ? null : `${a} 만들었어요.`) },
  { re: /^Create a project for (.+) and move (.+)\.$/, format: (a, b) => `${a}의 프로젝트를 만들고 ${b} 옮기기` },
  { re: /^Create a project for (.+)\.$/, format: a => `${a}의 프로젝트를 만드세요.` },
  { re: /^Use (\d+) characters or fewer so the name fits in the sidebar\.$/, format: a => `사이드바에 맞게 이름은 ${a}자 이하로 지어 주세요.` },
  { re: /^A project named “(.+)” already exists for this agent\.$/, format: a => `이 에이전트에 “${a}”라는 프로젝트가 이미 있어요.` },
  { re: /^Sync (\d+) local project filings? to this Hermes\?$/, format: a => `로컬 프로젝트 분류 ${a}건을 이 Hermes에 동기화할까요?` },
  { re: /^Sync (\d+) local project filings?…$/, format: a => `로컬 프로젝트 분류 ${a}건 동기화 중…` },
  { re: /^Synced (\d+) chats?; (\d+) failed and can be retried\.$/, format: (a, b) => `대화 ${a}개를 동기화했어요. ${b}개는 실패해서 다시 시도할 수 있어요.` },
  { re: /^Synced (\d+) local project filings? to this Hermes\.$/, format: a => `로컬 프로젝트 분류 ${a}건을 이 Hermes에 동기화했어요.` }
])

// ── engine ──────────────────────────────────────────────────────────────────
// The bundle interpolates `this device` in a few templates; that is the same
// self-reference ko-app-misc maps to 이 기기.
function selfName(text) {
  return text === 'this device' ? '이 기기' : text
}

const LABELS = new Map()
// A bare object noun ("Rename agent", "Agent created.") is not a project name:
// leave those to the app's own locale instead of half-translating.
const GENERIC_NOUN = /^(?:my )?(?:agent|agents|bot|bots|chat|chats|project|projects|folder|folders|group|groups|session|sessions|conversation|conversations|file|files|item|items|note|notes|task|tasks|member|members)$/i
for (const dict of [DATA_LABELS, CONN_LABELS, MAIN_LABELS]) {
  for (const [en, ko] of Object.entries(dict)) {
    if (en && ko && en !== ko) LABELS.set(en, ko)
  }
}

// Compile a "{name} ..." pattern string into an anchored regex with capture
// groups; the Korean template re-uses the same placeholder names.
function compilePattern(source, target) {
  const names = []
  const parts = source.split(/(\{\w+\})/)
  let re = '^'
  for (const part of parts) {
    const m = /^\{(\w+)\}$/.exec(part)
    if (m) { names.push(m[1]); re += '(.+?)' }
    else re += part.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
  }
  re += '$'
  return {
    re: new RegExp(re),
    format: (...caps) => target.replace(/\{(\w+)\}/g, (_, n) => {
      const k = names.indexOf(n)
      return k >= 0 ? (caps[k] ?? '') : ''
    })
  }
}

// Cheap literal probes derived from a regex source: a prefix the subject must
// start with, or a literal fragment it must contain. Entries with neither
// (alternations, very short literals) go to ALWAYS and are tested directly.
function probeFor(re) {
  const src = re.source.replace(/^\^/, '').replace(/\$$/, '')
  const runs = []
  let cur = ''
  let i = 0
  const flush = () => { if (cur) { runs.push(cur); cur = '' } }
  while (i < src.length) {
    const c = src[i]
    if (c === '\\') {
      const n = src[i + 1] || ''
      if ('dDsSwWbB'.includes(n)) { flush(); i += 2; continue }
      if ('nrt'.includes(n)) { flush(); i += 2; continue }
      cur += n; i += 2; continue
    }
    if (c === '?' || c === '*' || c === '+' || c === '{') {
      // the previous character is quantified: it is not a guaranteed literal
      if (cur) cur = cur.slice(0, -1)
      flush(); i += 1; continue
    }
    if ('([.${|^'.includes(c) || c === ')' || c === ']' || c === '}') { flush(); i += 1; continue }
    cur += c; i += 1
  }
  flush()
  let prefix = ''
  if (src[0] && !'([.*+?${|^'.includes(src[0])) {
    // literal prefix: characters before the first meta character / escape class
    let j = 0
    while (j < src.length) {
      const c = src[j]
      if (c === '\\') {
        const n = src[j + 1] || ''
        if ('dDsSwWbBnrt'.includes(n)) break
        prefix += n; j += 2; continue
      }
      if ('([.*+?${|^'.includes(c) || c === ')' || c === ']' || c === '}') break
      prefix += c; j += 1
    }
  }
  let marker = ''
  for (const r of runs) if (r.length > marker.length) marker = r
  if (src.includes('|')) return { prefix: '', marker: '' }
  if (prefix.length >= 3) return { prefix, marker: '' }
  if (marker.length >= 4) return { prefix: '', marker }
  return { prefix: '', marker: '' }
}

const TEMPLATES = []
for (const [dict] of [[DATA_PATTERNS], [MAIN_PATTERNS]]) {
  const pairs = Object.entries(dict).sort((a, b) => b[0].length - a[0].length)
  for (const [source, target] of pairs) {
    const t = compilePattern(source, target)
    Object.assign(t, probeFor(t.re))
    TEMPLATES.push(t)
  }
}
for (const t of [...DATA_TEMPLATES, ...CONN_TEMPLATES, ...MAIN_TEMPLATES]) {
  TEMPLATES.push({ re: t.re, format: t.format, ...probeFor(t.re) })
}
const PREFIXES = TEMPLATES.filter(t => t.prefix).map(t => t.prefix)
const MARKERS = TEMPLATES.filter(t => !t.prefix && t.marker).map(t => t.marker)
const ALWAYS = TEMPLATES.filter(t => !t.prefix && !t.marker)

export const TEMPLATE_COUNT = TEMPLATES.length
export const LABEL_COUNT = LABELS.size
export const SWEEP_INTERVAL_MS = 1500

// Chat transcript (user/assistant content): never translated. Session rows in
// the sidebar hold user data (a chat can be named anything) and stay as-is.
const TRANSCRIPT = '[data-slot="thread"], [role="log"], [data-message-id], .aui-thread, .aui-message'
const SESSION_ROW = '[data-slot="sidebar-sessions"], [data-slot="session-list"], [data-slot="sidebar-session-item"], [data-session-id], a[href^="/s/"], a[href*="/session"]'
const CODE = 'code, pre, kbd, samp'
// Editable hosts and their values are never touched (only placeholder attrs).
const EDITABLE = 'textarea, input, select, option, [contenteditable=""], [contenteditable="true"], [contenteditable="plaintext-only"]'
const UNTOUCHED = `script, style, noscript, template, ${EDITABLE}, ${CODE}`
const PLACEHOLDER_ATTRS = ['placeholder', 'aria-placeholder', 'data-placeholder']
const LABEL_ATTRS = ['aria-label', 'title', 'data-tooltip']
const ALL_ATTRS = [...PLACEHOLDER_ATTRS, ...LABEL_ATTRS]
const ATTR_HOST = ALL_ATTRS.map(a => `[${a}]`).join(', ')
const SHOW_TEXT = 4 // NodeFilter.SHOW_TEXT

function mightMatchTemplates(core) {
  if (!core) return false
  for (const p of PREFIXES) if (core.startsWith(p)) return true
  for (const m of MARKERS) if (core.includes(m)) return true
  for (const t of ALWAYS) { try { if (t.re.test(core)) return true } catch (e) { /* skip */ } }
  return false
}

// Whole trimmed text -> Korean (or null). Exact dictionary first, then
// anchored templates.
function translateCore(core) {
  if (!core) return null
  const exact = LABELS.get(core)
  if (exact) return exact !== core ? exact : null
  if (!mightMatchTemplates(core)) return null
  for (const t of TEMPLATES) {
    if (t.prefix && !core.startsWith(t.prefix)) continue
    if (t.marker && !core.includes(t.marker)) continue
    let m
    try { m = t.re.exec(core) } catch (e) { continue }
    if (!m) continue
    let out
    try { out = t.format(...m.slice(1)) } catch (e) { continue }
    if (out && out !== core) return out
  }
  return null
}

// Value -> Korean with surrounding whitespace preserved.
function replaceCore(value) {
  if (typeof value !== 'string' || !value) return null
  const exact = LABELS.get(value)
  if (exact) return exact !== value ? exact : null
  const core = value.trim()
  if (!core) return null
  const korean = translateCore(core)
  if (!korean) return null
  const start = value.indexOf(core)
  return value.slice(0, start) + korean + value.slice(start + core.length)
}

// Pure helper used by the tests and coverage check: whole string (whitespace
// preserved) -> Korean, or null when it is not one of ours.
export const translateString = replaceCore

export default {
  id: 'ko-data-main',
  name: '데이터·메인 청크 문구 (한국어)',
  description: '한국어에서 봇·에이전트 로스터, 그룹 채팅, 알림함, 사용 통계 안내, 상태 표시줄, 프로젝트, 컴퓨터 업데이트 대화상자의 영어 문구(data-BEpW6tml, connections-C4V3u2j1, main-CTuwzE1U 인라인 표)를 번역합니다.',
  defaultEnabled: true,
  register(ctx) {
    const { body, documentElement } = document
    const flags = new URLSearchParams(window.location.search)
    // Mirror the app's main-window flags; never traverse other documents.
    if (!body || window.top !== window ||
        ['secondary', 'hud', 'browser', 'peer', 'watch'].includes(flags.get('win')) ||
        flags.get('peer') === '1' || flags.get('watch') === '1') return

    const isKorean = () => /^ko(?:-|$)/i.test(documentElement.lang)

    let owned = new Map()      // text node -> { english, korean }
    let ownedAttrs = new Map() // element -> Map(attr -> { english, korean })
    let active = false
    let timer = null

    // null = leave the node alone; { transcript } otherwise.
    function contextFor(parent) {
      if (!parent) return null
      if (parent.closest(UNTOUCHED)) return null
      if (parent.closest(SESSION_ROW)) return null
      if (parent.closest(TRANSCRIPT)) return null
      return { transcript: false }
    }

    function attrAllowed(el, attr) {
      try {
        if (PLACEHOLDER_ATTRS.includes(attr)) return !el.closest(CODE)
        // aria-label / title on a non-editable element only
        if (el.matches(EDITABLE)) return false
        if (el.closest(UNTOUCHED)) return false
        if (el.closest(SESSION_ROW)) return false
        if (el.closest(TRANSCRIPT)) return false
        return true
      } catch (e) { return false }
    }

    function translateTextNode(node) {
      try {
        if (!node || node.nodeType !== 3) return
        const parent = node.parentElement
        if (!parent) return
        if (!contextFor(parent)) return

        const data = node.data
        const held = owned.get(node)
        if (held) {
          if (data === held.korean) return
          if (data === held.english) { node.data = held.korean; return }
          owned.delete(node)
        }
        const core = data.trim()
        if (!core) return
        const korean = translateCore(core)
        if (!korean || korean === core) return
        const start = data.indexOf(core)
        const nextData = data.slice(0, start) + korean + data.slice(start + core.length)
        owned.set(node, { english: data, korean: nextData })
        node.data = nextData
      } catch (e) { /* skip bad node */ }
    }

    function translateAttrs(el) {
      try {
        if (!el || el.nodeType !== 1) return
        if (typeof el.matches !== 'function' || !el.matches(ATTR_HOST)) return
        for (const attr of ALL_ATTRS) {
          try {
            const value = el.getAttribute(attr)
            if (value === null) continue
            if (!attrAllowed(el, attr)) continue

            const held = ownedAttrs.get(el)?.get(attr)
            if (held) {
              if (value === held.korean) continue
              if (value === held.english) { el.setAttribute(attr, held.korean); continue }
              const map = ownedAttrs.get(el)
              map.delete(attr)
              if (map.size === 0) ownedAttrs.delete(el)
            }
            const korean = replaceCore(value)
            if (!korean || korean === value) continue
            let map = ownedAttrs.get(el)
            if (!map) ownedAttrs.set(el, map = new Map())
            map.set(attr, { english: value, korean })
            el.setAttribute(attr, korean)
          } catch (e) { /* skip bad attr */ }
        }
      } catch (e) { /* skip bad element */ }
    }

    function walkInto(root) {
      try {
        if (!root) return
        if (root.nodeType === 3) { translateTextNode(root); return }
        if (root.nodeType !== 1 && root.nodeType !== 9 && root.nodeType !== 11) return
        if (root.nodeType === 1) {
          try { translateAttrs(root) } catch (e) { /* skip */ }
        }
        try {
          const walker = document.createTreeWalker(root, SHOW_TEXT)
          for (let node = walker.nextNode(); node; node = walker.nextNode()) {
            try { translateTextNode(node) } catch (e) { /* skip bad node */ }
          }
        } catch (e) { /* skip bad subtree */ }
        try {
          const scope = root.querySelectorAll ? root : body
          for (const el of scope.querySelectorAll(ATTR_HOST)) {
            try { translateAttrs(el) } catch (e) { /* skip bad host */ }
          }
        } catch (e) { /* skip bad hosts pass */ }
      } catch (e) { /* never abort the caller */ }
    }

    function handleAddedNode(node) {
      try {
        if (!node) return
        if (node.nodeType === 3) {
          const parent = node.parentElement
          if (parent && parent.closest(UNTOUCHED)) return
          translateTextNode(node)
          return
        }
        if (node.nodeType !== 1) return
        // A placeholder/aria host may itself be UNTOUCHED (editable host), so
        // translate its attributes before the exclusion checks.
        if (node.matches?.(ATTR_HOST)) translateAttrs(node)
        if (node.closest?.(UNTOUCHED) || node.closest?.(SESSION_ROW)) return
        walkInto(node)
      } catch (e) { /* skip bad added node */ }
    }

    function pruneRemoved(node) {
      try {
        if (!node) return
        for (const [n] of owned) {
          if (n === node || (node.contains && node.contains(n))) owned.delete(n)
        }
        for (const [el] of ownedAttrs) {
          if (el === node || (node.contains && node.contains(el))) ownedAttrs.delete(el)
        }
      } catch (e) { /* ignore */ }
    }

    function restoreAll() {
      for (const [node, edit] of owned) {
        try {
          if (node.data === edit.korean) node.data = edit.english
        } catch (e) { /* skip bad node */ }
      }
      owned = new Map()
      for (const [el, map] of ownedAttrs) {
        for (const [attr, edit] of map) {
          try {
            if (el.getAttribute(attr) === edit.korean) el.setAttribute(attr, edit.english)
          } catch (e) { /* skip bad attr */ }
        }
      }
      ownedAttrs = new Map()
    }

    const changes = new MutationObserver(records => {
      try {
        if (!active || !isKorean()) return
        for (const record of records) {
          try {
            if (record.type === 'characterData') {
              const node = record.target
              if (!node || node.nodeType !== 3) continue
              if (!owned.has(node)) {
                if (!node.data) continue
                const parent = node.parentElement
                if (!parent || !contextFor(parent)) continue
                const core = node.data.trim()
                if (!core) continue
                if (!LABELS.has(core) && !mightMatchTemplates(core)) continue
              }
              translateTextNode(node)
            } else if (record.type === 'childList') {
              for (const n of record.addedNodes) handleAddedNode(n)
              for (const n of record.removedNodes) pruneRemoved(n)
            } else if (record.type === 'attributes') {
              if (ALL_ATTRS.includes(record.attributeName)) translateAttrs(record.target)
            }
          } catch (e) { /* skip bad record */ }
        }
      } catch (e) { /* ignore */ } finally {
        try { changes.takeRecords() } catch (e) { /* ignore */ }
      }
    })

    // Self-healing safety net over entries this plugin owns plus attribute
    // hosts — no full-DOM text walk beyond attribute-carrying elements.
    function sweep() {
      try {
        if (!active || !isKorean()) return
        for (const [node, edit] of owned) {
          try {
            if (!node.isConnected) { owned.delete(node); continue }
            if (node.data === edit.english) node.data = edit.korean
            else if (node.data !== edit.korean) {
              owned.delete(node)
              translateTextNode(node)
            }
          } catch (e) { /* skip bad node */ }
        }
        for (const [el, map] of ownedAttrs) {
          try {
            if (!el.isConnected) { ownedAttrs.delete(el); continue }
            for (const [attr, edit] of map) {
              try {
                const value = el.getAttribute(attr)
                if (value === edit.english) el.setAttribute(attr, edit.korean)
                else if (value !== edit.korean) {
                  map.delete(attr)
                  translateAttrs(el)
                }
              } catch (e) { /* skip bad attr */ }
            }
            if (map.size === 0) ownedAttrs.delete(el)
          } catch (e) { /* skip bad element */ }
        }
        try {
          for (const el of body.querySelectorAll(ATTR_HOST)) {
            try { translateAttrs(el) } catch (e) { /* skip bad host */ }
          }
        } catch (e) { /* ignore */ }
      } catch (e) { /* sweep never throws */ } finally {
        try { changes.takeRecords() } catch (e) { /* ignore */ }
      }
    }

    function clearSweep() {
      if (timer === null) return
      try { window.clearInterval(timer) } catch (e) { /* ignore */ }
      timer = null
    }

    function start() {
      if (active) return
      active = true
      try {
        changes.observe(body, {
          childList: true,
          subtree: true,
          characterData: true,
          attributes: true,
          attributeFilter: ALL_ATTRS
        })
      } catch (e) { /* ignore */ }
      if (timer === null) timer = window.setInterval(sweep, SWEEP_INTERVAL_MS)
      try { walkInto(body) } catch (e) { /* ignore */ } finally {
        try { changes.takeRecords() } catch (e) { /* ignore */ }
      }
    }

    function stop() {
      clearSweep()
      if (!active) return
      active = false
      try { changes.disconnect() } catch (e) { /* ignore */ }
      restoreAll()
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

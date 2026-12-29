읽다 만 페이지나 나중에 시간 날 때 보고 싶은 링크는 Read later에 저장해 두세요. 목록은 브라우저의 사이드 패널에 열리므로, 지금 보던 페이지를 떠나지 않고 읽을 수 있습니다.

## 페이지 저장하기 {#save}

- 페이지의 빈 곳을 마우스 오른쪽 버튼으로 클릭하고 Read this page later를 선택하거나, 링크를 마우스 오른쪽 버튼으로 클릭하고 Read this link later를 선택하세요.
- 툴바의 Lumno 아이콘을 클릭하고 [팝업](../install/#toolbar-popup)에서 Add to Read later를 클릭하세요.
- 웹 페이지에서 명령 바를 열고 `/later`를 입력한 뒤 `↩` 키를 누르세요. 이미 목록에 있는 페이지라면 같은 명령으로 삭제됩니다.
- 사이드 패널의 목록 위쪽에서 Add this page를 클릭하세요.

주소가 `http://` 또는 `https://`로 시작하는 페이지를 최대 500개까지 저장할 수 있으며, 목록이 가득 차면 먼저 몇 개를 삭제해야 합니다. 마우스 오른쪽 버튼 메뉴의 이 항목이 필요 없다면 Lumno 설정의 General → New Tab Settings에서 Show “Read later” in the page context menu를 끄세요.

## 목록 열기 {#open}

- 툴바의 Lumno 아이콘을 클릭하고 팝업에서 Open Read later를 클릭하세요.
- 명령 바나 새 탭 검색창에 `/list`를 입력하고 `↩` 키를 누르세요.

목록은 브라우저의 사이드 패널에 열리며, Firefox에서는 사이드바에 열립니다. 페이지를 보면서 목록을 정리할 수 있습니다.

![브라우저 사이드 패널의 Read later 목록. 페이지가 Today, Yesterday, Previous 7 days로 묶여 있고, 위쪽에 Open all과 Add this page 버튼이 있다](rl-panel "사이드 패널의 Read later 목록")

## 읽고 정리하기 {#manage}

- 페이지는 저장한 시간에 따라 Today, Yesterday, Previous 7 days, Previous 30 days, Earlier로 묶이며, 최근에 저장한 페이지가 위에 표시됩니다.
- 페이지를 클릭하면 열립니다. 이미 어떤 탭에서 열려 있으면 그 탭으로 전환하고, 지금 탭이 새 탭이거나 목록의 다른 페이지를 보여 주고 있으면 그 탭에서 엽니다. 그 밖의 경우에는 새 탭에서 엽니다.
- 연 페이지는 읽음으로 표시되지만, 직접 삭제할 때까지 목록에 남아 있습니다. 다 읽었다면 페이지 오른쪽의 Done, remove를 클릭하세요.
- 실수로 삭제했다면 `⌘ Z`로 되돌릴 수 있으며, 여러 번 연달아 되돌릴 수 있습니다. `⌘ ⇧ Z`를 누르면 다시 삭제됩니다.
- 페이지 오른쪽의 More를 클릭하면 백그라운드에서 열기, 북마크에 추가, 바로가기에 추가를 할 수 있습니다. 연 적이 있는 페이지는 읽지 않음으로 표시할 수도 있습니다.
- 위쪽의 Open all을 클릭하면 읽지 않은 페이지를 모두 백그라운드 탭에서 열고 하나의 탭 그룹으로 묶습니다. 읽지 않은 페이지가 10개를 넘으면 버튼이 Open 10으로 바뀌며 한 번에 10개씩 엽니다.

## 새 탭에서 보기 {#newtab}

목록에 페이지가 있으면 새 탭 아래쪽 사이트 카드 제목의 선택지에 Read later가 나타납니다. 이것으로 바꾸면 최근에 저장한 페이지가 카드로 표시되고, Show all을 클릭하면 사이드 패널에서 전체 목록이 열립니다.

![새 탭 아래쪽 사이트 카드를 Read later로 바꿔 최근에 저장한 페이지가 표시된 모습. 제목 옆에 Show all이 있다](rl-newtab "새 탭에서 보는 Read later")

목록이 비면 카드는 최근 방문한 사이트로 돌아가고, 페이지를 다시 저장하면 다시 표시됩니다. 바꾸는 방법은 [자주 가는 사이트와 진행 카드](../newtab-frequent-sites/#frequent)를 참고하세요.

## 삭제할 때의 애니메이션 {#removal-effect}

목록에서 페이지를 삭제하면 짧은 애니메이션이 재생됩니다. Lumno 설정의 Appearance → Read later list에서 Animation when removing a page를 기본값인 Peel에서 Burn으로 바꿀 수 있습니다. Lumno의 Motion effects를 끄면 삭제한 페이지는 서서히 사라지기만 합니다.

![Lumno 설정 Appearance의 Read later list 섹션. 페이지를 삭제할 때의 애니메이션을 Peel 또는 Burn으로 고를 수 있다](rl-settings "삭제할 때의 애니메이션 고르기")

## 다른 기기에서 사용하기 {#sync}

Read later 목록은 이 컴퓨터에 저장되며 브라우저 동기화로 동기화되지 않습니다. [WebDAV 동기화](../sync/#webdav)를 켜면 기기마다 있는 목록이 합쳐집니다. [내보낸 설정](../sync/#export)에도 목록이 포함되며, 가져오면 그 컴퓨터의 목록과 합쳐집니다.

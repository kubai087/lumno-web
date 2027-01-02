import { useState, type CSSProperties } from 'react';
import { HighlightedText } from './site-search-demo';
import { typingDelays } from './typing-rhythm';

const BROWSER_INTERNAL_URL_PATTERN = /^(?:chrome|edge|brave|vivaldi|opera):\/\/|^about:/i;

export interface BookmarkFocusResult {
  actionTagLabel?: string;
  browserPageIconClass?: string;
  commandText?: string;
  detail?: string;
  fallbackIconClass?: string;
  favicon?: string;
  historyDeletable?: boolean;
  iconClass?: string;
  sourceTag?: string;
  sourceTagKind?: string;
  theme?: BookmarkFocusResultTheme;
  title?: string;
  type?: string;
  url?: string;
  visitButtonHidden?: boolean;
  visitButtonLabel?: string;
}

export interface BookmarkFocusResultTheme {
  activeMarkBg: string;
  activeMarkText: string;
  buttonBg: string;
  buttonBorder: string;
  buttonText: string;
  highlightBg: string;
  keyBg: string;
  keyBorder: string;
  keyText: string;
  tagBg: string;
  tagBorder: string;
  tagText: string;
  /** Which of the dark palettes in hero-safari-demo.css the row takes. */
  tint?: "grey" | "sky" | "blue";
}

export interface BookmarkFocusModel {
  /** The highlighted row, or -1 for none. */
  activeIndex: number;
  closeOtherTabsLabel: string;
  openLabel: string;
  overlayAriaLabel: string;
  panelId: string;
  presentation?: 'animated' | 'complete';
  query: string;
  reducedMotion: boolean;
  removeHistoryLabel: string;
  results: BookmarkFocusResult[];
  searchAriaLabel: string;
  sceneId: string;
  settingsLabel: string;
  /** How long the query takes to type; 0 shows it at once. */
  typingMs: number;
}

function Icon({ className }: { className: string }) {
  return (
    <i
      aria-hidden="true"
      className={`ri-icon ${className || 'ri-link'}`}
    />
  );
}

function SuggestionInlineIcon({
  className,
  iconClass,
  tone
}: {
  className?: string;
  iconClass: string;
  tone?: string;
}) {
  return (
    <span
      className={className || 'x-ov-suggestion-inline-icon'}
      data-tone={tone}
    >
      <Icon className={iconClass} />
    </span>
  );
}

function ResultFavicon({
  active,
  result
}: {
  active: boolean;
  result: BookmarkFocusResult;
}) {
  const [failed, setFailed] = useState(false);
  const type = String(result.type || '');
  const favicon = String(result.favicon || '').trim();
  const browserPageIconClass = String(result.browserPageIconClass || '').trim();
  const hasBrowserPageIcon = type === 'browserPage' && Boolean(browserPageIconClass);
  const browserPageFallbackIcon = String(
    result.fallbackIconClass || (
      BROWSER_INTERNAL_URL_PATTERN.test(String(result.url || ''))
        ? 'ri-link'
        : 'ri-window-2-line'
    )
  );
  const usesInlineIcon = [
    'newtab',
    'googleSuggest',
    'commandNewTab',
    'commandSettings'
  ].includes(type);
  const hasImage = Boolean(!usesInlineIcon && !hasBrowserPageIcon && favicon && !failed);
  let content = (
    <SuggestionInlineIcon iconClass="ri-link" />
  );
  if (type === 'newtab' || type === 'googleSuggest') {
    content = (
      <SuggestionInlineIcon iconClass="ri-search-line" tone="subtext" />
    );
  } else if (type === 'commandNewTab') {
    content = (
      <SuggestionInlineIcon iconClass="ri-add-line" tone="subtext" />
    );
  } else if (type === 'commandSettings') {
    content = (
      <SuggestionInlineIcon iconClass="ri-settings-3-line" tone="subtext" />
    );
  } else if (type === 'commandDocumentPip') {
    content = (
      <SuggestionInlineIcon iconClass="ri-scissors-cut-line" tone="subtext" />
    );
  } else if (hasBrowserPageIcon) {
    content = (
      <SuggestionInlineIcon
        className="x-ov-suggestion-favicon x-ov-suggestion-favicon--browser-page-icon"
        iconClass={browserPageIconClass}
      />
    );
  } else if (result.iconClass) {
    content = (
      <SuggestionInlineIcon iconClass={String(result.iconClass)} tone="subtext" />
    );
  } else if (hasImage) {
    content = (
      <img
        alt=""
        className="x-ov-suggestion-favicon"
        data-fallback-icon-name={
          type === 'browserPage'
            ? browserPageFallbackIcon
            : undefined
        }
        data-object-fit="contain"
        decoding="async"
        loading="eager"
        onError={() => setFailed(true)}
        referrerPolicy="no-referrer"
        src={favicon}
      />
    );
  } else if (type === 'browserPage') {
    content = (
      <SuggestionInlineIcon
        iconClass={browserPageFallbackIcon}
      />
    );
  }

  return (
    <span
      className="x-ov-suggestion-icon-slot"
      data-emphasis={active ? 'true' : 'false'}
      data-favicon={hasImage || hasBrowserPageIcon ? 'true' : 'false'}
    >
      {content}
    </span>
  );
}

function SourceTag({
  active,
  result
}: {
  active: boolean;
  result: BookmarkFocusResult;
}) {
  if (!result.sourceTag) {
    return null;
  }
  // Like the extension: on the active row the open-tab tag takes the site's tag
  // palette, while history / bookmark / site tags turn into accent-coloured text.
  const themeStyle = active && result.theme
    ? result.sourceTagKind === 'open-tab'
      ? {
          '--x-ov-suggestion-source-tag-bg': result.theme.tagBg,
          '--x-ov-suggestion-source-tag-text': result.theme.tagText,
          '--x-ov-suggestion-source-tag-border': result.theme.tagBorder
        } as CSSProperties
      : {
          '--x-ov-suggestion-source-tag-bg': 'transparent',
          '--x-ov-suggestion-source-tag-text': result.theme.buttonText,
          '--x-ov-suggestion-source-tag-border': 'transparent'
        } as CSSProperties
    : undefined;
  const bookmarkStyle = !themeStyle && result.sourceTagKind === 'bookmark'
    ? {
        '--x-ov-suggestion-source-tag-bg':
          'var(--x-ov-bookmark-tag-bg, #FEF3C7)',
        '--x-ov-suggestion-source-tag-text':
          'var(--x-ov-bookmark-tag-text, #D97706)'
      } as CSSProperties
    : undefined;
  return (
    <span
      className="x-ov-suggestion-source-tag"
      data-tag-type={result.sourceTagKind || undefined}
      data-visible="true"
      style={themeStyle || bookmarkStyle}
    >
      {String(result.sourceTag)}
    </span>
  );
}

function InlineAction({
  iconClass,
  label
}: {
  iconClass: string;
  label: string;
}) {
  return (
    <>
      <span className="x-ov-inline-label">{label}</span>
      <span className="x-ov-inline-icon">
        <Icon className={iconClass} />
      </span>
    </>
  );
}

function OverlayResult({
  active,
  index,
  model,
  result
}: {
  active: boolean;
  index: number;
  model: BookmarkFocusModel;
  result: BookmarkFocusResult;
}) {
  const hasActionTags = Boolean(result.actionTagLabel);
  const showActionTag = active && hasActionTags;
  const command = Boolean(result.commandText);
  const theme = result.theme;
  const style = {
    '--result-index': String(index),
    '--x-ov-suggestion-title-weight': active ? '600' : '400',
    ...(active
      ? {
          '--x-ov-suggestion-row-bg':
            theme?.highlightBg || 'var(--x-ov-hover-bg, #f3f4f6)'
        }
      : {}),
    ...(active && theme
      ? {
          '--x-ext-mark-bg': theme.activeMarkBg,
          '--x-ext-mark-text': theme.activeMarkText,
          '--x-ext-tag-bg': theme.tagBg,
          '--x-ext-tag-text': theme.tagText,
          '--x-ext-tag-border': theme.tagBorder,
          '--x-ext-key-bg': theme.keyBg,
          '--x-ext-key-text': theme.keyText,
          '--x-ext-key-border': theme.keyBorder,
          '--x-ov-suggestion-action-button-bg': theme.buttonBg,
          '--x-ov-suggestion-action-button-text': theme.buttonText,
          '--x-ov-suggestion-action-button-border': theme.buttonBorder
        }
      : {})
  } as CSSProperties;

  return (
    <div
      className="x-ov-suggestion-item lumno-overlay-result"
      data-active={active ? 'true' : 'false'}
      data-demo-index={String(index)}
      data-has-action-tags={hasActionTags ? 'true' : 'false'}
      data-history-deletable={result.historyDeletable ? 'true' : 'false'}
      data-last={index === model.results.length - 1 ? 'true' : 'false'}
      data-row-state={active ? 'active' : undefined}
      data-command-row={command ? 'true' : undefined}
      data-type={String(result.type || '')}
      data-tint={active ? theme?.tint : undefined}
      style={style}
    >
      <div className="x-ov-suggestion-left" data-motion="true">
        <ResultFavicon active={active} result={result} />
        <div className="x-ov-suggestion-text">
          {command ? (
            <span className="x-ov-suggestion-command">
              <HighlightedText
                query={model.query}
                text={String(result.commandText || '')}
              />
            </span>
          ) : null}
          <span
            className={
              command
                ? 'x-ov-suggestion-title x-ov-suggestion-command-description'
                : 'x-ov-suggestion-title'
            }
          >
            {command ? String(result.title || '') : (
              <>
                <HighlightedText
                  query={model.query}
                  text={String(result.title || '')}
                />
                <span aria-hidden="true" className="lumno-overlay-title-room">
                  <HighlightedText
                    query={model.query}
                    text={String(result.title || '')}
                  />
                </span>
              </>
            )}
          </span>
          {result.detail ? (
            <span
              className={
                result.type === 'bookmark'
                  ? 'x-ov-suggestion-bookmark-path'
                  : 'x-ov-suggestion-url-line'
              }
            >
              {String(result.detail)}
            </span>
          ) : null}
          <SourceTag active={active} result={result} />
        </div>
      </div>
      <div
        className="x-ov-suggestion-right"
        data-action-column={
          hasActionTags || !result.visitButtonHidden ? 'true' : undefined
        }
      >
        <div
          className="x-ov-suggestion-action-tags"
          data-visible={showActionTag ? 'true' : 'false'}
        >
          {hasActionTags ? (
            <span className="x-ov-action-tag">
              <span className="x-ov-action-tag__label">
                {String(result.actionTagLabel || model.openLabel)}
              </span>
            </span>
          ) : null}
        </div>
        <button
          className="x-ov-suggestion-action-button x-ov-suggestion-visit-button"
          data-visible={
            showActionTag || result.visitButtonHidden ? 'false' : 'true'
          }
          type="button"
        >
          <InlineAction
            iconClass="ri-arrow-right-line ri-size-12"
            label={String(result.visitButtonLabel || model.openLabel)}
          />
        </button>
        {result.historyDeletable ? (
          <div className="x-ov-suggestion-utility-slot" data-visible="false">
            <button
              aria-label={model.removeHistoryLabel}
              className="x-ov-suggestion-utility-button"
              data-visible="false"
              type="button"
            >
              <Icon className="ri-delete-bin-6-line" />
            </button>
          </div>
        ) : null}
      </div>
    </div>
  );
}

function QueryText({
  query,
  typingMs
}: {
  query: string;
  typingMs: number;
}) {
  if (typingMs <= 0) {
    return <span className="lumno-overlay-query-text">{query}</span>;
  }

  const characters = Array.from(String(query || ''));
  const delays = typingDelays(characters.length, typingMs);
  return (
    <span className="lumno-overlay-query-text">
      {characters.map((character, index) => (
        <span
          className="onboarding-typing-char"
          key={`${character}-${index}`}
          style={{ '--typing-char-delay': `${delays[index]}ms` } as CSSProperties}
        >
          {character}
        </span>
      ))}
    </span>
  );
}

export function BookmarkFocusDemo({ model }: { model: BookmarkFocusModel }) {
  const complete = model.presentation === 'complete';

  return (
    <div
      aria-label={model.overlayAriaLabel}
      className="lumno-overlay-panel"
      data-demo-scene={model.sceneId}
      data-presentation={complete ? 'complete' : 'animated'}
      data-typing={model.typingMs > 0 ? 'true' : undefined}
      id={model.panelId}
    >
      <div className="x-lumno-search-input x-lumno-search-input__container">
        <span className="x-lumno-search-input__icon">
          <Icon className="ri-search-line ri-size-16" />
        </span>
        <div
          aria-label={model.searchAriaLabel}
          className="x-lumno-search-input__field lumno-overlay-query"
          role="searchbox"
        >
          <QueryText key={model.sceneId} query={model.query} typingMs={model.typingMs} />
          <span aria-hidden="true" className="lumno-overlay-query-caret" />
        </div>
        <span className="x-lumno-search-input__divider" />
        <button
          aria-label={model.settingsLabel}
          className="x-lumno-search-input__right-icon"
          type="button"
        >
          <Icon className="ri-settings-line ri-size-16" />
        </button>
        <button
          aria-label={model.closeOtherTabsLabel}
          className="x-ov-close-other-tabs"
          type="button"
        >
          <Icon className="ri-brush-2-line ri-size-16" />
        </button>
        <div
          className="x-lumno-search-input-mode__badge"
          data-surface="overlay"
          data-visible="false"
        />
      </div>
      <div className="x-ov-suggestions-container lumno-overlay-results">
        {model.results.map((result, index) => (
          <OverlayResult
            active={index === model.activeIndex}
            index={index}
            key={`${model.sceneId}-${String(result.type || '')}-${index}`}
            model={model}
            result={result}
          />
        ))}
      </div>
    </div>
  );
}

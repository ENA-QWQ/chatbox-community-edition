import { getHomeWelcomeCardMode as getCoreHomeWelcomeCardMode } from '@chatbox/core/application/settings'
import type { HomeWelcomeCardMode as BaseHomeWelcomeCardMode } from '@chatbox/core/application/settings'
// [Chatbox CE] suppress the login / purchase welcome card entirely: the card is
// a Chatbox AI login/purchase funnel and does not apply to the Community Edition.
import { CE_DISABLE_REMOTE_CONTENT } from '@shared/ce-edition'
import { isRendererCleanScreenshotMode } from './dev-launch'

export type HomeWelcomeCardMode = BaseHomeWelcomeCardMode | 'provider-setup'

/** The home welcome card mode, hidden in clean screenshot mode. */
export function getHomeWelcomeCardMode(params: Parameters<typeof getCoreHomeWelcomeCardMode>[0]): HomeWelcomeCardMode {
  if (CE_DISABLE_REMOTE_CONTENT) {
    return 'none'
  }
  if (isRendererCleanScreenshotMode()) return 'none'
  return getCoreHomeWelcomeCardMode(params)
}

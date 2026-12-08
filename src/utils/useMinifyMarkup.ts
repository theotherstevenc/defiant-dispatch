import { useEffect } from 'react'

import { useEditorConfigContext } from '../context/EditorConfigContext'
import { useEditorContext } from '../context/EditorContext'

import { customMinifier } from './customMinifier'

/** Applies or reverts minification whenever the minify setting changes. Call from exactly one always-mounted component. */
export const useMinifyMarkup = (): void => {
  const { setHtml, html, setOriginalHtml, originalHtml } = useEditorContext()
  const { isMinifyEnabled } = useEditorConfigContext()

  useEffect(() => {
    if (isMinifyEnabled) {
      setOriginalHtml(html)
      setHtml(customMinifier(html))
    } else {
      setHtml(originalHtml)
    }

    // html and originalHtml are guaranteed current because the editor is readOnly while minified, so we can safely ignore the exhaustive-deps rule here
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isMinifyEnabled])
}

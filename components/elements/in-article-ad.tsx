"use client"

import { useEffect } from "react"

export const InArticleAd = () => {
  useEffect(() => {
    try {
      ;(window.adsbygoogle = window.adsbygoogle || []).push({})
    } catch {
      // adsbygoogle 未ロード時は無視
    }
  }, [])

  return (
    <div style={{ marginTop: "2rem" }}>
      {/* 記事内広告 */}
      <ins
        className="adsbygoogle"
        style={{ display: "block", textAlign: "center" }}
        data-ad-layout="in-article"
        data-ad-format="fluid"
        data-ad-client="ca-pub-6542845006087970"
        data-ad-slot="4625326006"
      />
    </div>
  )
}

import { ArrowUpRight } from "lucide-react"
import { Link } from "@tanstack/react-router"

import { primitives } from "@/data/platform"

export function PrimitiveDirectory() {
  return (
    <section className="primitive-section" aria-labelledby="primitive-title">
      <div className="section-heading primitive-heading">
        <div><h2 id="primitive-title">Platform primitives</h2><p>Move from platform posture into the systems that own it.</p></div>
      </div>
      <div className="primitive-directory">
        {primitives.map((item) => {
          const Icon = item.icon
          return (
            <Link key={item.label} to={item.href} className="primitive-link">
              <span className="primitive-icon"><Icon aria-hidden="true" /></span>
              <span className="primitive-copy"><strong>{item.label}</strong><small>{item.description}</small></span>
              <span className="primitive-meta">{item.meta}</span>
              <ArrowUpRight aria-hidden="true" />
            </Link>
          )
        })}
      </div>
    </section>
  )
}

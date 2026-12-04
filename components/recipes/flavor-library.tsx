'use client'

import { useState } from 'react'
import { ChevronDown, UtensilsCrossed } from 'lucide-react'
import { Dialog, DialogContent } from '@/components/ui/dialog'
import { SearchInput } from '@/components/ui/search-input'
import { useT } from '@/components/i18n-provider'
import {
  CUISINES,
  flavorsByGroup,
  flavorsOf,
  searchFlavors,
  type CuisineId,
  type Flavor,
} from '@/lib/flavors'
import { cn } from '@/lib/utils'

/**
 * 味型图鉴：川菜 24 味型 + 鲁菜 13 味型。
 * 默认收起（只占一行），点开可选菜系、搜索、点味型看详情。
 */
export function FlavorLibrary() {
  const t = useT()
  const [open, setOpen] = useState(false)
  const [cuisine, setCuisine] = useState<CuisineId>('sichuan')
  const [q, setQ] = useState('')
  const [detail, setDetail] = useState<Flavor | null>(null)

  const groups = flavorsByGroup(cuisine)
  const matched = searchFlavors(q, cuisine)
  const total = flavorsOf(cuisine).length

  return (
    <section className="mf-raised mb-4">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="flex w-full items-center gap-2.5 p-3.5 text-left"
        aria-expanded={open}
      >
        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-accent/12 text-accent">
          <UtensilsCrossed className="h-4 w-4" />
        </span>
        <span className="min-w-0 flex-1">
          <span className="block truncate text-sm font-semibold text-ink">
            {t('flavor.title')}
          </span>
          <span className="block truncate text-[11px] text-secondary">
            {t('flavor.subtitle')}
          </span>
        </span>
        <ChevronDown
          className={cn(
            'h-4 w-4 shrink-0 text-secondary transition-transform',
            open && 'rotate-180',
          )}
        />
      </button>

      {open && (
        <div className="px-3.5 pb-3.5">
          {/* 菜系切换 */}
          <div className="mb-2.5 flex gap-1">
            {CUISINES.map((c) => (
              <button
                key={c.id}
                type="button"
                onClick={() => {
                  setCuisine(c.id)
                  setQ('')
                }}
                className={cn(
                  'h-8 rounded-full border px-3 text-[13px] transition-colors',
                  cuisine === c.id
                    ? 'border-accent/40 bg-accent/15 font-semibold text-accent'
                    : 'border-[var(--mf-glass-border)] text-secondary',
                )}
              >
                {t(`flavor.cuisine.${c.id}`)}
                {c.draft && (
                  <span className="ml-1 text-[10px] font-normal opacity-70">
                    {t('flavor.draft')}
                  </span>
                )}
              </button>
            ))}
            <span className="ml-auto self-center text-[11px] text-secondary">
              {t('flavor.count', { n: total })}
            </span>
          </div>

          <SearchInput
            value={q}
            onChange={setQ}
            placeholder={t('flavor.search')}
            inputClassName="h-10 text-[14px]"
          />

          <div className="mt-3 space-y-3">
            {groups.map(({ group, items }) => {
              const shown = items.filter((f) => matched.includes(f))
              if (shown.length === 0) return null
              return (
                <div key={group.id}>
                  <p className="mb-1.5 text-[11px] font-semibold tracking-wide text-secondary">
                    {group.name}
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {shown.map((f) => (
                      <button
                        key={f.id}
                        type="button"
                        onClick={() => setDetail(f)}
                        className="rounded-full border border-[var(--mf-glass-border)] bg-[var(--mf-surface)] px-2.5 py-1 text-[12.5px] text-ink transition-colors hover:border-accent/40 hover:text-accent"
                      >
                        {f.name}
                      </button>
                    ))}
                  </div>
                </div>
              )
            })}
            {matched.length === 0 && (
              <p className="py-4 text-center text-[13px] text-secondary">
                {t('flavor.empty')}
              </p>
            )}
          </div>
        </div>
      )}

      <Dialog open={!!detail} onOpenChange={(v) => !v && setDetail(null)}>
        <DialogContent title={detail?.name ?? ''}>
          {detail && (
            <div className="space-y-3.5">
              <div>
                <p className="mb-1 text-[11px] font-semibold tracking-wide text-secondary">
                  {t('flavor.taste')}
                </p>
                <p className="text-[15px] leading-relaxed text-ink">
                  {detail.taste}
                </p>
              </div>
              <div>
                <p className="mb-1 text-[11px] font-semibold tracking-wide text-secondary">
                  {t('flavor.seasonings')}
                </p>
                <p className="text-[15px] leading-relaxed text-ink">
                  {detail.seasonings}
                </p>
              </div>
              <div>
                <p className="mb-1 text-[11px] font-semibold tracking-wide text-secondary">
                  {t('flavor.dishes')}
                </p>
                <p className="text-[15px] leading-relaxed text-ink">
                  {detail.dishes}
                </p>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </section>
  )
}

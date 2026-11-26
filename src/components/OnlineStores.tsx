import { useId, useState } from 'react'
import { inr2 } from '../lib/format'
import { Icon } from './Icon'
import { ZynnSpark } from './ProductDetails'
import { StoreLogo } from './StoreLogo'
import { Price, StoreOptionRow } from './StoreOptionRow'

export interface OnlineStore {
  store: string
  price: number
  logo?: string
}

/**
 * E-commerce panel of the product sheet: the cheapest online store leads with a
 * large price and a Visit action; the other stores fold out underneath.
 */
export function OnlineStores({
  stores,
  onVisit,
  onInfo,
  className = '',
}: {
  stores: OnlineStore[]
  onVisit: (store: string) => void
  onInfo: () => void
  className?: string
}) {
  const [open, setOpen] = useState(false)
  const listId = useId()
  if (!stores.length) return null

  // The brand's own Shopify storefront always leads as "Buy now"; the
  // cheapest of the remaining stores (already shown first before this
  // change) stays visible right under it, and everything else folds away.
  const shopifyIndex = stores.findIndex((s) => s.store === 'Brand website')
  const shopify = shopifyIndex >= 0 ? stores[shopifyIndex] : null
  const nonShopify = shopify ? stores.filter((_, i) => i !== shopifyIndex) : stores

  const lead = shopify ?? nonShopify[0]
  const second = shopify ? nonShopify[0] : nonShopify[1]
  const shown = new Set([lead, second].filter((s): s is OnlineStore => !!s))
  const rest = stores.filter((s) => !shown.has(s))
  const count = stores.length

  return (
    <section className={`pr-panel ${className}`} aria-label="E-commerce">
      <header className="pr-head">
        <span className="pr-label pr-label-zynn">
          <ZynnSpark className="pr-spark" />
          <span className="pr-zynn-text">{`Zynn compared ${count} store${count === 1 ? '' : 's'}`}</span>
        </span>
        <button className="pr-info" aria-label="About online prices" onClick={onInfo}>
          <Icon name="info" size={20} strokeWidth={2} />
        </button>
      </header>
      <p className="pr-fresh">Checked just now</p>

      <div className="pr-lead">
        <div className="pr-lead-copy">
          <Price value={inr2(lead.price)} className="pr-lead-amt" />
          <span className="pr-lead-store">
            <span className="pr-logo">
              <StoreLogo store={lead.store} fallback={lead.logo} />
            </span>
            <span className="truncate">at {lead.store}</span>
          </span>
        </div>
        <button className="pr-visit pr-visit-out" onClick={() => onVisit(lead.store)}>
          {lead === shopify ? 'Buy now' : 'Visit store'}
          <Icon name="arrowUpRight" size={16} strokeWidth={2.4} />
        </button>
      </div>

      {second && (
        <div className="pr-lead">
          <div className="pr-lead-copy">
            <Price value={inr2(second.price)} className="pr-lead-amt" />
            <span className="pr-lead-store">
              <span className="pr-logo">
                <StoreLogo store={second.store} fallback={second.logo} />
              </span>
              <span className="truncate">at {second.store}</span>
            </span>
          </div>
          <button className="pr-visit pr-visit-out" onClick={() => onVisit(second.store)}>
            Visit store
            <Icon name="arrowUpRight" size={16} strokeWidth={2.4} />
          </button>
        </div>
      )}

      {rest.length > 0 && (
        <>
          <button
            className="pr-more"
            aria-expanded={open}
            aria-controls={listId}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? 'Hide other stores' : `Compare ${rest.length} more store${rest.length === 1 ? '' : 's'}`}
            <Icon name="chevDown" size={18} strokeWidth={2.2} />
          </button>
          <div id={listId} className="pr-fold" data-open={open} inert={!open}>
            <div className="pr-fold-in">
              {rest.map((s) => (
                <StoreOptionRow
                  key={s.store}
                  store={s.store}
                  price={inr2(s.price)}
                  logo={s.logo}
                  kind="fb"
                  onVisit={() => onVisit(s.store)}
                />
              ))}
            </div>
          </div>
        </>
      )}
    </section>
  )
}

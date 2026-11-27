type BrandProps = {
  variant?: 'header' | 'footer' | 'preview'
}

export function Brand({ variant = 'header' }: BrandProps) {
  const className = `brand brand--${variant}`
  const wordmark = (
    <>
      <span className="brand__mark" aria-hidden="true"><i /><i /><i /><i /></span>
      <span>northstar.</span>
    </>
  )

  if (variant === 'preview') return <span className={className}>{wordmark}</span>

  return <a className={className} href="#top" aria-label="Northstar home">{wordmark}</a>
}

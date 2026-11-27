import { CircleCheck, X } from 'lucide-react'
import { type FormEvent, useEffect, useRef, useState } from 'react'

export type Inquiry = { kind: 'demo' | 'contact' } | { kind: 'plan'; plan: string }

export function InquiryDialog({ inquiry, onClose }: { inquiry: Inquiry; onClose: () => void }) {
  const dialogRef = useRef<HTMLDialogElement>(null)
  const nameRef = useRef<HTMLInputElement>(null)
  const successRef = useRef<HTMLHeadingElement>(null)
  const [saved, setSaved] = useState(false)
  const [error, setError] = useState('')
  const isContact = inquiry.kind === 'contact'
  const title = inquiry.kind === 'plan' ? `Ask about ${inquiry.plan}` : isContact ? 'Talk to us' : 'Request a demo'
  const submitLabel = inquiry.kind === 'plan' ? 'Save plan inquiry' : isContact ? 'Save message' : 'Save demo request'

  useEffect(() => {
    const dialog = dialogRef.current
    if (dialog && !dialog.open) dialog.showModal()
    nameRef.current?.focus()
  }, [])

  useEffect(() => {
    if (saved) successRef.current?.focus()
  }, [saved])

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const fields = new FormData(event.currentTarget)
    const name = String(fields.get('name') ?? '').trim()
    const email = String(fields.get('email') ?? '').trim()
    const message = String(fields.get('message') ?? '').trim()

    if (!name || (isContact && !message)) {
      setError(!name ? 'Enter your name.' : 'Enter a message.')
      return
    }

    try {
      const id = crypto.randomUUID()
      const submission = { ...inquiry, name, email, message, createdAt: new Date().toISOString() }
      localStorage.setItem(`northstar:inquiry:${id}`, JSON.stringify(submission))
    } catch {
      setError('This browser could not save your submission. Check your site storage settings and try again.')
      return
    }

    setSaved(true)
  }

  const close = () => dialogRef.current?.close()

  return (
    <dialog
      className="inquiry-dialog"
      ref={dialogRef}
      aria-labelledby="inquiry-title"
      aria-describedby="inquiry-description"
      onClose={onClose}
      onClick={(event) => {
        if (event.target === event.currentTarget) close()
      }}
    >
      <div className="inquiry-panel">
        <button className="inquiry-close" type="button" aria-label="Close dialog" onClick={close}>
          <X size={19} aria-hidden="true" />
        </button>
        {saved ? (
          <div className="inquiry-success">
            <CircleCheck size={29} aria-hidden="true" />
            <h2 id="inquiry-title" ref={successRef} tabIndex={-1}>{isContact ? 'Message saved' : 'Request saved'}</h2>
            <p id="inquiry-description">Your sample submission was saved in this browser.</p>
            <button className="button button--dark" type="button" onClick={close}>Done</button>
          </div>
        ) : (
          <>
            <h2 id="inquiry-title">{title}</h2>
            <p id="inquiry-description">Use sample details. Submissions stay in this browser.</p>
            <form className="inquiry-form" onSubmit={handleSubmit} onChange={() => error && setError('')}>
              <label>
                Name
                <input ref={nameRef} name="name" autoComplete="name" required maxLength={100} />
              </label>
              <label>
                Email
                <input type="email" name="email" autoComplete="email" required maxLength={254} />
              </label>
              <label>
                {isContact ? 'Message' : 'Notes (optional)'}
                <textarea name="message" rows={3} maxLength={1000} required={isContact} />
              </label>
              {error && <p className="inquiry-error" role="alert">{error}</p>}
              <button className="button button--accent" type="submit">{submitLabel}</button>
            </form>
          </>
        )}
      </div>
    </dialog>
  )
}

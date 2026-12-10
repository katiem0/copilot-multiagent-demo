import { cleanup, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, expect, it, vi } from 'vitest'
import { events } from '../data/events'
import type { Registration } from '../types'
import { RegistrationForm } from './RegistrationForm'

afterEach(() => {
  cleanup()
  vi.restoreAllMocks()
})

it('does not opt in to marketing when the consent checkbox is untouched', async () => {
  const user = userEvent.setup()
  const onSubmit = vi.fn<(registration: Registration) => void>()
  vi.spyOn(console, 'info').mockImplementation(() => {})

  render(<RegistrationForm event={events[0]} onSubmit={onSubmit} />)

  await user.type(screen.getByPlaceholderText('Jordan Lee'), 'Demo Attendee')
  await user.type(screen.getByPlaceholderText('jordan@example.com'), 'attendee@example.test')
  await user.click(screen.getByRole('button', { name: 'Confirm registration' }))

  expect(onSubmit).toHaveBeenCalledOnce()
  expect(onSubmit.mock.calls[0]?.[0].updatesOptIn).toBe(false)
})

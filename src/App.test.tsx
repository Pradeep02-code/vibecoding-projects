import { render, screen, fireEvent } from '@testing-library/react'
import { vi, describe, it, expect, beforeEach } from 'vitest'
import App from './App'
import confetti from 'canvas-confetti'

// Mock canvas-confetti
vi.mock('canvas-confetti', () => {
    const mockConfetti = vi.fn()
    // @ts-ignore
    mockConfetti.reset = vi.fn()
    return { default: mockConfetti }
})

describe('Greeting Application', () => {
    beforeEach(() => {
        vi.clearAllMocks()
        vi.useFakeTimers() // needed for testing timeouts inside component
    })

    it('renders the initial UI elements correctly', () => {
        render(<App />)

        // Check for label
        expect(screen.getByText('Enter Your Name')).toBeInTheDocument()

        // Check for input
        expect(screen.getByPlaceholderText('Type your name here')).toBeInTheDocument()

        // Check for button
        expect(screen.getByRole('button', { name: 'Greet' })).toBeInTheDocument()
    })

    it('displays the greeting correctly when name is entered and button is clicked', () => {
        render(<App />)

        const input = screen.getByPlaceholderText('Type your name here')
        const button = screen.getByRole('button', { name: 'Greet' })

        // Input name using fireEvent
        fireEvent.change(input, { target: { value: 'Alice' } })
        expect(input).toHaveValue('Alice')

        // Click greet
        fireEvent.click(button)

        // Check greeting message
        expect(screen.getByText('Hello Alice!')).toBeInTheDocument()
    })

    it('does not display greeting if input is empty', () => {
        render(<App />)

        const button = screen.getByRole('button', { name: 'Greet' })
        fireEvent.click(button)

        const queryMessage = screen.queryByText(/Hello/)
        expect(queryMessage).not.toBeInTheDocument()
    })

    it('triggers canvas-confetti and random animations on click', () => {
        render(<App />)

        const input = screen.getByPlaceholderText('Type your name here')
        const button = screen.getByRole('button', { name: 'Greet' })

        fireEvent.change(input, { target: { value: 'Bob' } })
        fireEvent.click(button)

        // Ensure reset is called
        expect(confetti.reset).toHaveBeenCalledTimes(1)
    })
})

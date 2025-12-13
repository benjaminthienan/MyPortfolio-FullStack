import { render, screen } from "@testing-library/react"
import Contact from "../Contact"

test("renders Contact page heading", () => {
  render(<Contact />)
  const heading = screen.getByText(/contact me/i)
  expect(heading).toBeInTheDocument()
})

import { Button } from "@/components/ui/button"
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  Field,
  FieldDescription,
  FieldGroup,
  FieldSeparator,
} from "@/components/ui/field"
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
} from "@/components/ui/input-group"
import { Link } from "@tanstack/react-router"
import { EyeIcon, EyeOffIcon, KeyRound, MailIcon, UserRound, CheckIcon, XIcon } from "lucide-react"
import { Progress } from "@/components/ui/progress"
import { usePasswordStrength } from "../hooks/usePasswordStrength"

export function SignupForm({ ...props }: React.ComponentProps<typeof Card>) {
  const {
    password,
    setPassword,
    isVisible,
    strength,
    strengthScore,
    getColor, 
    toggleVisibility
  } = usePasswordStrength()

  return (
    <Card {...props}>
      <CardHeader>
        <CardTitle  className="text-lg">Create an account</CardTitle>
        <CardDescription>
          Enter your information below to create your account
        </CardDescription>
        <CardAction>
          <Link to="/login">
            <Button variant="link">Sign In</Button>
          </Link>
        </CardAction>
      </CardHeader>
      <CardContent>
        <form>
          <FieldGroup>
    
            <Field className="grid grid-cols-2 gap-2">
              <Field>
            <InputGroup className="h-auto">
          <InputGroupInput
            id="first-name"
            placeholder="First name"
                  />
                  <InputGroupAddon>
          <UserRound />
                </InputGroupAddon>
              </InputGroup>
              </Field>
              <Field>
            <InputGroup className="h-auto">
          <InputGroupInput
            id="last-name"
            placeholder="Last name"
                  />
                   <InputGroupAddon>
          <UserRound />
                </InputGroupAddon>
              </InputGroup>
              </Field>
              </Field>
            <Field>
              <InputGroup>
                <InputGroupInput id="email" type="email" placeholder="Email" />
                <InputGroupAddon>
                  <MailIcon />
                </InputGroupAddon>
              </InputGroup>
            </Field>
            <Field>
              <InputGroup>
                <InputGroupInput
                  id="password"
                  type={isVisible ? "text" : "password"}
                  placeholder="Password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
                <InputGroupAddon>
                  <KeyRound />
                </InputGroupAddon>
                <InputGroupAddon align="inline-end">
                  <InputGroupButton
                    type="button"
                    size="icon-xs"
                    aria-label={isVisible ? "Hide password" : "Show password"}
                    aria-pressed={isVisible}
                    onClick={toggleVisibility}
                  >
                    {isVisible ? <EyeIcon /> : <EyeOffIcon />}
                  </InputGroupButton>
                </InputGroupAddon>
              </InputGroup>
              {password.length > 0 && strengthScore < 5 && (
                <>
                  <div className="mb-4">
                    <Progress value={strengthScore * 20} className="h-1" indicatorClassName={getColor(strengthScore)} />
                  </div>
                  <ul className="space-y-1.5">
                    {strength.map((req, index) => (
                      <li key={index} className="flex items-center gap-2">
                        {req.met ? (
                          <CheckIcon className="size-4 text-green-600 dark:text-green-400" />
                        ) : (
                          <XIcon className="text-muted-foreground size-4" />
                        )}
                        <span
                          className={
                            req.met
                              ? 'text-green-600 dark:text-green-400'
                              : 'text-muted-foreground'
                          }
                        >
                          {req.text}
                        </span>
                      </li>
                    ))}
                  </ul>
                </>
              )}
            </Field>
            <Field>
              <InputGroup>
                <InputGroupInput
                  id="confirm-password"
                  type={isVisible ? "text" : "password"}
                  placeholder="Confirm password"
                />
                <InputGroupAddon>
                  <KeyRound />
                </InputGroupAddon>
                <InputGroupAddon align="inline-end">
                  <InputGroupButton
                    type="button"
                    size="icon-xs"
                    aria-label={
                      isVisible ? "Hide confirm password" : "Show confirm password"
                    }
                    aria-pressed={isVisible}
                    onClick={toggleVisibility}
                  >
                    {isVisible ? <EyeIcon /> : <EyeOffIcon />}
                  </InputGroupButton>
                </InputGroupAddon>
              </InputGroup>
              <FieldDescription>
                Please confirm your password by entering it again.
              </FieldDescription>
            </Field>
            <Field>
              <Button type="submit" className="w-full">Create Account</Button>
            </Field>
            <FieldSeparator className="*:data-[slot=field-separator-content]:bg-card">
              Or continue with
            </FieldSeparator>
            <Field>
              <Button variant="outline" type="button" className="w-full">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
                  <path
                    d="M12.48 10.92v3.28h7.84c-.24 1.84-.853 3.187-1.787 4.133-1.147 1.147-2.933 2.4-6.053 2.4-4.827 0-8.6-3.893-8.6-8.72s3.773-8.72 8.6-8.72c2.6 0 4.507 1.027 5.907 2.347l2.307-2.307C18.747 1.44 16.133 0 12.48 0 5.867 0 .307 5.387.307 12s5.56 12 12.173 12c3.573 0 6.267-1.173 8.373-3.36 2.16-2.16 2.84-5.213 2.84-7.667 0-.76-.053-1.467-.173-2.053H12.48z"
                    fill="currentColor"
                  />
                </svg>
                Continue with Google
              </Button>
            </Field>
          </FieldGroup>
        </form>
      </CardContent>
    </Card>
  )
}
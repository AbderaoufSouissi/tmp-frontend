import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  Field,
  FieldDescription,
  FieldGroup,
} from "@/components/ui/field"
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
} from "@/components/ui/input-group"
import { EyeIcon, EyeOffIcon, KeyRound, CheckIcon, XIcon } from "lucide-react"
import { Progress } from "@/components/ui/progress"
import { usePasswordStrength } from "../hooks/usePasswordStrength"

export function ResetPasswordForm({ ...props }: React.ComponentProps<typeof Card>) {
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
        <CardTitle className="text-lg">Reset Password</CardTitle>
        <CardDescription>
          Enter your new password below
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form>
          <FieldGroup>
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
              <Button type="submit" className="w-full">Reset Password</Button>
            </Field>
          </FieldGroup>
        </form>
      </CardContent>
    </Card>
  )
}
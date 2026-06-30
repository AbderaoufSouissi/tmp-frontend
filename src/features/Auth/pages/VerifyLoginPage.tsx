import { InputOTPForm } from '../components/InputOtpForm'

const VerifyLoginPage = () => {
  return (
     <div className="flex min-h-svh flex-col items-center justify-center gap-6 bg-muted p-6 md:p-10">
        <div className="w-full max-w-sm">
          <InputOTPForm />
        </div>
      </div>
    )
}

export default VerifyLoginPage
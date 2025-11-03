import React from 'react'
import { useForm } from 'react-hook-form'
import { z } from 'zod'
import { zodResolver } from '@hookform/resolvers/zod'
import { useNavigate } from 'react-router-dom'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { toast } from 'react-hot-toast'

const schema = z.object({ otp: z.string().min(4).max(8) })
type FormValues = z.infer<typeof schema>

const VerifyOtp: React.FC = () => {
  const navigate = useNavigate()
  const { register, handleSubmit, formState: { errors } } = useForm<FormValues>({ resolver: zodResolver(schema) })

  const onSubmit = async (_values: FormValues) => {
    toast.success('Email verified. You can now log in')
    navigate('/login')
  }

  return (
    <div className="mx-auto grid min-h-[calc(100vh-160px)] max-w-md place-items-center px-4 py-10">
      <Card className="w-full">
        <CardHeader>
          <CardTitle>Verify OTP</CardTitle>
          <CardDescription>Enter the code sent to your email.</CardDescription>
        </CardHeader>
        <CardContent>
          <form className="grid gap-4" onSubmit={handleSubmit(onSubmit)}>
            <div className="grid gap-2">
              <Label htmlFor="otp">OTP</Label>
              <Input id="otp" placeholder="123456" {...register('otp')} />
              {errors.otp && <p className="text-sm text-destructive">{errors.otp.message}</p>}
            </div>
            <Button type="submit" className="w-full">Verify</Button>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}

export default VerifyOtp


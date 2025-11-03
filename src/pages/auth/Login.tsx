import React from 'react'
import { useForm } from 'react-hook-form'
import { z } from 'zod'
import { zodResolver } from '@hookform/resolvers/zod'
import { useNavigate } from 'react-router-dom'
import { mockLogin } from '@/lib/auth'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { toast } from 'react-hot-toast'
import { Checkbox } from '@/components/ui/checkbox'
import { Link } from 'react-router-dom'

const schema = z.object({
  email: z.string().email(),
  password: z.string().min(6, 'Password must be at least 6 characters'),
  admin: z.boolean().optional()
})

type FormValues = z.infer<typeof schema>

const Login: React.FC = () => {
  const navigate = useNavigate()
  const { register, handleSubmit, formState: { errors }, setValue } = useForm<FormValues>({ resolver: zodResolver(schema) })

  const onSubmit = async (values: FormValues) => {
    try {
      // mock login
      mockLogin(values.admin ? 'admin' : 'user')
      toast.success('Logged in')
      navigate('/dashboard')
    } catch (e) {
      toast.error('Login failed. Please try again')
    }
  }

  return (
    <div className="mx-auto grid min-h-[calc(100vh-160px)] max-w-md place-items-center px-4 py-10">
      <Card className="w-full">
        <CardHeader>
          <CardTitle>Login</CardTitle>
          <CardDescription>Welcome back. Enter your credentials to continue.</CardDescription>
        </CardHeader>
        <CardContent>
          <form className="grid gap-4" onSubmit={handleSubmit(onSubmit)}>
            <div className="grid gap-2">
              <Label htmlFor="email">Email</Label>
              <Input id="email" type="email" placeholder="you@example.com" {...register('email')} />
              {errors.email && <p className="text-sm text-destructive">{errors.email.message}</p>}
            </div>
            <div className="grid gap-2">
              <Label htmlFor="password">Password</Label>
              <Input id="password" type="password" placeholder="••••••••" {...register('password')} />
              {errors.password && <p className="text-sm text-destructive">{errors.password.message}</p>}
            </div>
            <div className="flex items-center gap-2">
              <Checkbox id="admin" onCheckedChange={(v) => setValue('admin', Boolean(v))} />
              <Label htmlFor="admin">Login as admin</Label>
            </div>
            <Button type="submit" className="w-full">Login</Button>
            <div className="flex justify-between text-sm">
              <Link to="/forgot-password" className="text-muted-foreground hover:underline">Forgot password?</Link>
              <Link to="/signup" className="text-muted-foreground hover:underline">Create account</Link>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}

export default Login


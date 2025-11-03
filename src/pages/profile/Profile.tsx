import React from 'react'
import { toast } from 'react-hot-toast'
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'

type ProfileForm = {
  name: string
  email: string
  bio: string
  avatarUrl?: string
}

const Profile: React.FC = () => {
  const [profile, setProfile] = React.useState<ProfileForm>({
    name: 'John Doe',
    email: 'john@example.com',
    bio: 'Product enthusiast. Building delightful experiences.',
    avatarUrl: ''
  })

  const onChange = (key: keyof ProfileForm) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setProfile((p) => ({ ...p, [key]: e.target.value }))
  }

  const onAvatarChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return
    const url = URL.createObjectURL(file)
    setProfile((p) => ({ ...p, avatarUrl: url }))
  }

  const onSave = () => {
    toast.success('Profile updated')
  }

  const onDelete = () => {
    toast.error('Profile deleted')
  }

  return (
    <div className="mx-auto max-w-5xl px-4 py-8 md:px-6">
      <div className="mb-6">
        <h1 className="text-2xl font-semibold">Profile</h1>
        <p className="text-muted-foreground">Manage your personal information and avatar.</p>
      </div>
      <div className="grid gap-6 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader><CardTitle>Personal Info</CardTitle></CardHeader>
          <CardContent className="grid gap-6">
            <div className="flex items-center gap-4">
              <Avatar className="h-16 w-16">
                {profile.avatarUrl ? <AvatarImage src={profile.avatarUrl} /> : <AvatarFallback>JD</AvatarFallback>}
              </Avatar>
              <div className="grid w-full max-w-xs gap-2">
                <Input type="file" accept="image/*" onChange={onAvatarChange} />
              </div>
            </div>
            <div className="grid gap-4 md:grid-cols-2">
              <div className="grid gap-2">
                <Label htmlFor="name">Name</Label>
                <Input id="name" value={profile.name} onChange={onChange('name')} />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="email">Email</Label>
                <Input id="email" type="email" value={profile.email} onChange={onChange('email')} />
              </div>
            </div>
            <div className="grid gap-2">
              <Label htmlFor="bio">Bio</Label>
              <Textarea id="bio" rows={5} value={profile.bio} onChange={onChange('bio')} />
            </div>
          </CardContent>
          <CardFooter className="flex justify-between">
            <Button variant="destructive" onClick={onDelete}>Delete</Button>
            <Button onClick={onSave}>Save</Button>
          </CardFooter>
        </Card>
        <Card>
          <CardHeader><CardTitle>Tips</CardTitle></CardHeader>
          <CardContent>
            <ul className="list-disc pl-5 text-sm text-muted-foreground">
              <li>Use a clear profile photo.</li>
              <li>Keep your info up to date.</li>
              <li>Describe your role in your bio.</li>
            </ul>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

export default Profile


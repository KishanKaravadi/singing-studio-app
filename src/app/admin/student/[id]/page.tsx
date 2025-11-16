// app/admin/student/[id]/page.tsx
import { createClient } from '@/utils/supabase/server'
import { redirect } from 'next/navigation'
import StudentActionButtons from './StudentActionButtons'
import {
  Card,
  CardHeader,
  CardTitle,
  CardContent,
  CardDescription,
} from '@/components/ui/card'

export default async function StudentDetailPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const resolvedParams = await params
  const supabase = await createClient()

  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return redirect('/login')

  const { data: profile } = await supabase
    .from('profiles')
    .select('role')
    .eq('id', user.id)
    .single()

  if (profile?.role !== 'admin') return redirect('/')

  const { data: student } = await supabase
    .from('profiles')
    .select('*')
    .eq('id', resolvedParams.id)
    .single()

  if (!student) {
    return <p>Student not found.</p>
  }

  return (
    <div className="container mx-auto p-4 max-w-2xl">
      <Card>
        <CardHeader>
          <CardTitle className="text-3xl">{student.full_name}</CardTitle>
          <CardDescription>{student.email}</CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-lg mb-2">Current Credits:</p>
          <p className="text-5xl font-bold mb-6">{student.current_credits}</p>

          <StudentActionButtons studentId={resolvedParams.id} />
        </CardContent>
      </Card>
    </div>
  )
}
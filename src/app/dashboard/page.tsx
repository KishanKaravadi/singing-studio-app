// app/dashboard/page.tsx
import { createClient } from '@/utils/supabase/server'
import { redirect } from 'next/navigation'
import {
  Card,
  CardHeader,
  CardTitle,
  CardContent,
} from '@/components/ui/card'
import {
  Table,
  TableHeader,
  TableRow,
  TableHead,
  TableBody,
  TableCell,
} from '@/components/ui/table'
import { Separator } from '@/components/ui/separator'

export default async function StudentDashboard() {
  const supabase = await createClient()

  const { data: { user } } = await supabase.auth.getUser()
  if (!user) {
    return redirect('/login')
  }

  const { data: profile } = await supabase
    .from('profiles')
    .select('full_name, current_credits')
    .eq('id', user.id)
    .single()

  if (!profile) {
    return redirect('/login')
  }

  const { data: attendance } = await supabase
    .from('attendance_logs')
    .select('date_attended')
    .eq('student_id', user.id)
    .order('date_attended', { ascending: false })

  return (
    <div className="container mx-auto p-4 max-w-2xl">
      <h1 className="text-3xl font-bold mb-4">
        Hi, {profile.full_name}! 👋
      </h1>

      <Card className="mb-6 bg-blue-50 border-blue-200">
        <CardHeader>
          <CardTitle className="text-lg text-blue-800">
            You Have:
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-6xl font-bold text-blue-900">
            {profile.current_credits}
          </p>
          <p className="text-2xl text-blue-700">Class Credits</p>
        </CardContent>
      </Card>

      <Separator />

      <h2 className="text-2xl font-bold mt-6 mb-4">Your Class History</h2>
      <Card>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Class Attended On</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {attendance?.length === 0 ? (
              <TableRow>
                <TableCell>You haven't attended any classes yet!</TableCell>
              </TableRow>
            ) : (
              attendance?.map((log) => (
                <TableRow key={log.date_attended}>
                  <TableCell>
                    {new Date(log.date_attended).toLocaleDateString()}
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </Card>
    </div>
  )
}
// app/admin/student/[id]/StudentActionButtons.tsx
'use client'

import { createClient } from '@/utils/supabase/client'
import { useRouter } from 'next/navigation'
import { useState } from 'react'
import { Button } from '@/components/ui/button' // <-- 1. Import the new Button

export default function StudentActionButtons({ studentId }: { studentId: string }) {
  const router = useRouter()
  const supabase = createClient()
  const [isLoading, setIsLoading] = useState(false)

  const handleLogAttendance = async () => {
    setIsLoading(true)
    const { error } = await supabase.rpc('log_attendance', {
      student_uuid: studentId
    })

    if (error) {
      alert('Error logging attendance: ' + error.message)
    } else {
      router.refresh()
    }
    setIsLoading(false)
  }

  const handleLogPayment = async () => {
    setIsLoading(true)
    const { error } = await supabase.rpc('log_payment', {
      student_uuid: studentId,
      num_classes: 12
    })

    if (error) {
      alert('Error logging payment: ' + error.message)
    } else {
      router.refresh()
    }
    setIsLoading(false)
  }

  return (
    // 2. Use the new Button components
    <div className='flex space-x-4 mt-4'> 
      <Button onClick={handleLogAttendance} disabled={isLoading}>
        {isLoading ? 'Logging...' : 'Log 1 Class Attended (-1 credit)'}
      </Button>

      <Button onClick={handleLogPayment} disabled={isLoading} variant="secondary">
        {isLoading ? 'Logging...' : 'Log Payment (+12 credits)'}
      </Button>
    </div>
  )
}
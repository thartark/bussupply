import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

interface Participant {
  id: number
  business_name: string
  quantity: number
  total_price: string
  joined_at: Date
}

interface GroupBuyParticipantsListProps {
  participants: Participant[]
}

export function GroupBuyParticipantsList({ participants }: GroupBuyParticipantsListProps) {
  if (participants.length === 0) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Participants</CardTitle>
        </CardHeader>
        <CardContent className="text-center py-8">
          <p className="text-slate-600">No participants yet. Be the first to join!</p>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Participants ({participants.length})</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          {participants.map((participant) => (
            <div key={participant.id} className="flex items-center justify-between p-3 bg-slate-50 rounded-lg">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-emerald-500 flex items-center justify-center text-white font-semibold">
                  {participant.business_name.charAt(0)}
                </div>
                <div>
                  <p className="font-medium text-slate-900">{participant.business_name}</p>
                  <p className="text-xs text-slate-500">{new Date(participant.joined_at).toLocaleDateString()}</p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-sm font-medium text-slate-900">{participant.quantity} units</p>
                <p className="text-xs text-slate-600">${Number.parseFloat(participant.total_price).toFixed(2)}</p>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}

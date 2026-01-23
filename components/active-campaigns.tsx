import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import Link from "next/link"
import { Button } from "@/components/ui/button"

interface Campaign {
  id: number
  title: string
  product_name: string
  sku_code: string
  base_price: string
  discounted_price: string
  current_participants: number
  min_participants: number
  max_participants?: number
  end_date: Date
}

interface ActiveCampaignsProps {
  campaigns: Campaign[]
}

export function ActiveCampaigns({ campaigns }: ActiveCampaignsProps) {
  if (campaigns.length === 0) {
    return (
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>Active Group Buy Campaigns</CardTitle>
            <Link href="/admin/group-buys/create">
              <Button variant="outline" size="sm">
                Create Campaign
              </Button>
            </Link>
          </div>
        </CardHeader>
        <CardContent className="text-center py-8">
          <p className="text-slate-600">No active campaigns. Create your first group buy!</p>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle>Active Group Buy Campaigns</CardTitle>
          <Link href="/admin/group-buys/create">
            <Button variant="outline" size="sm">
              Create New
            </Button>
          </Link>
        </div>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {campaigns.map((campaign) => {
            const daysLeft = Math.ceil(
              (new Date(campaign.end_date).getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24),
            )
            const progress = campaign.max_participants
              ? (campaign.current_participants / campaign.max_participants) * 100
              : (campaign.current_participants / campaign.min_participants) * 100

            return (
              <div key={campaign.id} className="border rounded-lg p-4">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex-1">
                    <h4 className="font-semibold text-slate-900 mb-1">{campaign.title}</h4>
                    <p className="text-sm text-slate-600 mb-1">{campaign.product_name}</p>
                    <p className="text-xs text-slate-500">SKU: {campaign.sku_code}</p>
                  </div>
                  <Badge variant="outline">
                    {daysLeft} {daysLeft === 1 ? "day" : "days"} left
                  </Badge>
                </div>

                <div className="space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-slate-600">Participants</span>
                    <span className="font-medium">
                      {campaign.current_participants} / {campaign.max_participants || campaign.min_participants}
                    </span>
                  </div>

                  <div className="w-full bg-slate-200 rounded-full h-2">
                    <div
                      className="bg-emerald-500 h-2 rounded-full transition-all"
                      style={{ width: `${Math.min(progress, 100)}%` }}
                    />
                  </div>

                  <div className="flex items-center justify-between text-sm pt-2 border-t">
                    <div>
                      <span className="text-slate-500">Price: </span>
                      <span className="font-semibold text-emerald-600">
                        ${Number.parseFloat(campaign.discounted_price).toFixed(2)}
                      </span>
                    </div>
                    <Link href={`/admin/group-buys/${campaign.id}`}>
                      <Button variant="ghost" size="sm">
                        Manage
                      </Button>
                    </Link>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </CardContent>
    </Card>
  )
}

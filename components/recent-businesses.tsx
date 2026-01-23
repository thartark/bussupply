import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import Link from "next/link"
import { Button } from "@/components/ui/button"

interface Business {
  id: number
  business_name: string
  contact_name: string
  email: string
  business_size?: string
  industry?: string
  status: string
  created_at: Date
}

interface RecentBusinessesProps {
  businesses: Business[]
}

export function RecentBusinesses({ businesses }: RecentBusinessesProps) {
  const statusColors = {
    active: "bg-emerald-100 text-emerald-800",
    inactive: "bg-slate-100 text-slate-800",
    pending: "bg-yellow-100 text-yellow-800",
  }

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle>Recent Businesses</CardTitle>
          <Link href="/admin/businesses">
            <Button variant="ghost" size="sm">
              View All
            </Button>
          </Link>
        </div>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {businesses.map((business) => (
            <div key={business.id} className="flex items-start justify-between p-3 border rounded-lg hover:bg-slate-50">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <h4 className="font-semibold text-slate-900">{business.business_name}</h4>
                  <Badge className={statusColors[business.status as keyof typeof statusColors]}>
                    {business.status}
                  </Badge>
                </div>
                <p className="text-sm text-slate-600">{business.contact_name}</p>
                <p className="text-xs text-slate-500">{business.email}</p>
                <div className="flex gap-2 mt-2">
                  {business.business_size && (
                    <Badge variant="outline" className="text-xs">
                      {business.business_size}
                    </Badge>
                  )}
                  {business.industry && (
                    <Badge variant="outline" className="text-xs">
                      {business.industry}
                    </Badge>
                  )}
                </div>
              </div>
              <div className="text-right text-xs text-slate-500">
                <p>{new Date(business.created_at).toLocaleDateString()}</p>
                <Link href={`/dashboard?businessId=${business.id}`}>
                  <Button variant="ghost" size="sm" className="mt-2">
                    View
                  </Button>
                </Link>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}

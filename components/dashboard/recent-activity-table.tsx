"use client"

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'

const activities = [
  {
    id: 1,
    action: 'AI replied to review',
    location: 'Main St Location',
    details: '5-star review from John D.',
    time: '2 min ago',
    status: 'completed',
  },
  {
    id: 2,
    action: 'GBP post published',
    location: 'Downtown Branch',
    details: 'Weekly special promotion',
    time: '15 min ago',
    status: 'completed',
  },
  {
    id: 3,
    action: 'Ranking improved',
    location: 'Main St Location',
    details: '"plumber near me" #3 → #1',
    time: '1 hour ago',
    status: 'completed',
  },
  {
    id: 4,
    action: 'Citation found',
    location: 'All Locations',
    details: 'NAP inconsistency on Yelp',
    time: '2 hours ago',
    status: 'pending',
  },
  {
    id: 5,
    action: 'New review received',
    location: 'Downtown Branch',
    details: '4-star review awaiting reply',
    time: '3 hours ago',
    status: 'pending',
  },
  {
    id: 6,
    action: 'SEO audit completed',
    location: 'Main St Location',
    details: 'Score: 94% (+5%)',
    time: '5 hours ago',
    status: 'completed',
  },
]

export function RecentActivityTable() {
  return (
    <Card className="bg-card/50 border-border/50">
      <CardHeader>
        <CardTitle className="text-foreground">Recent Activity</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border">
                <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Action</th>
                <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Location</th>
                <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Details</th>
                <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Time</th>
                <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Status</th>
              </tr>
            </thead>
            <tbody>
              {activities.map((activity) => (
                <tr key={activity.id} className="border-b border-border/50 hover:bg-secondary/30 transition-colors">
                  <td className="py-3 px-4 text-sm text-foreground">{activity.action}</td>
                  <td className="py-3 px-4 text-sm text-muted-foreground">{activity.location}</td>
                  <td className="py-3 px-4 text-sm text-muted-foreground">{activity.details}</td>
                  <td className="py-3 px-4 text-sm text-muted-foreground">{activity.time}</td>
                  <td className="py-3 px-4">
                    <Badge
                      variant={activity.status === 'completed' ? 'default' : 'secondary'}
                      className={
                        activity.status === 'completed'
                          ? 'bg-green-500/10 text-green-400 hover:bg-green-500/20'
                          : 'bg-yellow-500/10 text-yellow-400 hover:bg-yellow-500/20'
                      }
                    >
                      {activity.status}
                    </Badge>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </CardContent>
    </Card>
  )
}

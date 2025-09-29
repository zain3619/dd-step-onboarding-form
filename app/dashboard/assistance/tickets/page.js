"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

export default function TicketsPage() {
  // Mock data for tickets
  const tickets = [
    { id: 1, title: "Login Issue", status: "open", date: "2023-05-15", description: "Unable to login with correct credentials" },
    { id: 2, title: "Profile Update Failed", status: "in-progress", date: "2023-05-10", description: "Profile changes not saving correctly" },
    { id: 3, title: "Payment Question", status: "closed", date: "2023-04-28", description: "Question about payment methods" },
  ]

  const getStatusColor = (status) => {
    switch (status) {
      case "open":
        return "bg-blue-100 text-blue-800"
      case "in-progress":
        return "bg-yellow-100 text-yellow-800"
      case "closed":
        return "bg-green-100 text-green-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  return (
    <>
      <div className="mb-8">
        <h2 className="text-3xl font-bold text-gray-900">Support Tickets</h2>
        <p className="mt-2 text-gray-600">View and manage your support tickets.</p>
      </div>

      <div className="space-y-6">
        {tickets.map((ticket) => (
          <Card key={ticket.id}>
            <CardHeader className="pb-2">
              <div className="flex justify-between items-start">
                <div>
                  <CardTitle>{ticket.title}</CardTitle>
                  <CardDescription>Ticket #{ticket.id} • Created on {ticket.date}</CardDescription>
                </div>
                <Badge className={getStatusColor(ticket.status)}>
                  {ticket.status.charAt(0).toUpperCase() + ticket.status.slice(1)}
                </Badge>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-gray-600">{ticket.description}</p>
            </CardContent>
          </Card>
        ))}

        {tickets.length === 0 && (
          <div className="text-center py-12 border rounded-lg">
            <p className="text-gray-500">You don't have any support tickets yet.</p>
          </div>
        )}
      </div>
    </>
  )
}